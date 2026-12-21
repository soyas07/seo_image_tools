"use client";

/**
 * In-browser image conversion. Nothing is uploaded: this is what lets RAW files
 * (often 20–100 MB) work on Vercel, whose functions reject request and response
 * bodies over 4.5 MB.
 */
import type LibRawType from "libraw-wasm";
import { findEmbeddedJpegs } from "@/lib/rawPreview";

export type ClientOutputFormat = "jpg" | "png" | "webp" | "tiff";

export interface ClientResult {
  blob: Blob;
  width?: number;
  height?: number;
}

const MIME: Record<ClientOutputFormat, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  tiff: "image/tiff",
};

const TOO_LARGE =
  "This image is too large for your browser to re-encode. Try JPG output, or use a desktop browser.";

/* ---------------------------------------------------------------- pixels */

interface Pixels {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
}

/** Decodes an encoded image (JPEG etc.) to a canvas, honouring EXIF orientation. */
async function decodeToCanvas(bytes: Blob): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(bytes, { imageOrientation: "from-image" });
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  return canvas;
}

function canvasPixels(canvas: HTMLCanvasElement): Pixels {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return { width: canvas.width, height: canvas.height, rgba: data };
}

function pixelsToCanvas(px: Pixels): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = px.width;
  canvas.height = px.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  ctx.putImageData(new ImageData(px.rgba as Uint8ClampedArray<ArrayBuffer>, px.width, px.height), 0, 0);
  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement, format: ClientOutputFormat, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    // Browsers return null (rather than throwing) when a canvas exceeds their size limit,
    // e.g. about 16.7 megapixels in iOS Safari.
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error(TOO_LARGE))), MIME[format], quality / 100);
  });
}

/* ------------------------------------------------------------------ TIFF */

/**
 * Minimal baseline TIFF writer: uncompressed 8-bit RGB, one strip, little-endian.
 * Readable by Photoshop, Lightroom, GIMP, Affinity, macOS Preview and Windows Photos.
 */
export function encodeTiff(px: Pixels): Blob {
  const { width, height, rgba } = px;
  const pixelBytes = width * height * 3;
  const entries = 12;
  const ifdOffset = 8;
  const ifdSize = 2 + entries * 12 + 4;
  const bpsOffset = ifdOffset + ifdSize; // 3 × SHORT
  const resOffset = bpsOffset + 6; // 2 × RATIONAL (x, y)
  const dataOffset = resOffset + 16;

  const header = new ArrayBuffer(dataOffset);
  const v = new DataView(header);
  v.setUint16(0, 0x4949, true); // "II"
  v.setUint16(2, 42, true);
  v.setUint32(4, ifdOffset, true);
  v.setUint16(ifdOffset, entries, true);

  let p = ifdOffset + 2;
  const tag = (id: number, type: number, count: number, value: number) => {
    v.setUint16(p, id, true);
    v.setUint16(p + 2, type, true);
    v.setUint32(p + 4, count, true);
    if (type === 3 && count === 1) v.setUint16(p + 8, value, true);
    else v.setUint32(p + 8, value, true);
    p += 12;
  };
  const SHORT = 3, LONG = 4, RATIONAL = 5;
  tag(256, LONG, 1, width); // ImageWidth
  tag(257, LONG, 1, height); // ImageLength
  tag(258, SHORT, 3, bpsOffset); // BitsPerSample → 8,8,8
  tag(259, SHORT, 1, 1); // Compression: none
  tag(262, SHORT, 1, 2); // Photometric: RGB
  tag(273, LONG, 1, dataOffset); // StripOffsets
  tag(277, SHORT, 1, 3); // SamplesPerPixel
  tag(278, LONG, 1, height); // RowsPerStrip
  tag(279, LONG, 1, pixelBytes); // StripByteCounts
  tag(282, RATIONAL, 1, resOffset); // XResolution
  tag(283, RATIONAL, 1, resOffset + 8); // YResolution
  tag(296, SHORT, 1, 2); // ResolutionUnit: inch
  v.setUint32(p, 0, true); // no next IFD

  for (let i = 0; i < 3; i++) v.setUint16(bpsOffset + i * 2, 8, true);
  for (const o of [resOffset, resOffset + 8]) {
    v.setUint32(o, 72, true);
    v.setUint32(o + 4, 1, true);
  }

  const rgb = new Uint8Array(pixelBytes);
  for (let s = 0, d = 0; d < pixelBytes; s += 4, d += 3) {
    rgb[d] = rgba[s];
    rgb[d + 1] = rgba[s + 1];
    rgb[d + 2] = rgba[s + 2];
  }
  return new Blob([header, rgb], { type: MIME.tiff });
}

async function encodePixels(px: Pixels, format: ClientOutputFormat, quality: number): Promise<ClientResult> {
  const blob = format === "tiff" ? encodeTiff(px) : await canvasToBlob(pixelsToCanvas(px), format, quality);
  return { blob, width: px.width, height: px.height };
}

/* ------------------------------------------------------- RAW: preview mode */

async function imageSize(blob: Blob): Promise<{ width: number; height: number }> {
  const bitmap = await createImageBitmap(blob, { imageOrientation: "from-image" });
  const size = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return size;
}

/**
 * Converts a RAW file using the preview JPEG the camera embedded in it. For JPG
 * output the camera's own JPEG is returned byte-for-byte: no re-encoding, no
 * quality loss, and it takes milliseconds.
 */
export async function convertRawPreview(file: File, format: ClientOutputFormat, quality: number): Promise<ClientResult> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const candidates = findEmbeddedJpegs(bytes);
  if (!candidates.length) {
    throw new Error("No preview image found in this file. Try Full resolution mode.");
  }

  for (const jpeg of candidates) {
    const blob = new Blob([jpeg as Uint8Array<ArrayBuffer>], { type: MIME.jpg });
    try {
      if (format === "jpg") return { blob, ...(await imageSize(blob)) }; // also proves it decodes
      const canvas = await decodeToCanvas(blob);
      return format === "tiff"
        ? { blob: encodeTiff(canvasPixels(canvas)), width: canvas.width, height: canvas.height }
        : { blob: await canvasToBlob(canvas, format, quality), width: canvas.width, height: canvas.height };
    } catch (err) {
      if ((err as Error).message === TOO_LARGE) throw err;
      // Not a real JPEG after all (sensor data that looked like one): try the next candidate.
    }
  }
  throw new Error("Couldn't read the preview in this file. Try Full resolution mode.");
}

/** Pixel size of the biggest decodable preview embedded in a RAW file, if any. */
async function largestPreviewSize(file: File): Promise<{ width: number; height: number } | null> {
  for (const jpeg of findEmbeddedJpegs(new Uint8Array(await file.arrayBuffer()))) {
    try {
      return await imageSize(new Blob([jpeg as Uint8Array<ArrayBuffer>], { type: MIME.jpg }));
    } catch {
      // not decodable: try the next one
    }
  }
  return null;
}

/* --------------------------------------------------- RAW: full resolution */

/**
 * libraw-wasm is served from /libraw/ (copied there by scripts/copy-libraw.mjs)
 * and imported at runtime, so its Web Worker and .wasm load from plain URLs and
 * the ~1.4 MB decoder is only downloaded when someone asks for full resolution.
 */
async function loadLibRaw(): Promise<typeof LibRawType> {
  const url = "/libraw/index.js";
  const mod = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url);
  return mod.default as typeof LibRawType;
}

/** Fully decodes the sensor data with LibRaw (demosaic, camera white balance, sRGB). */
export async function convertRawFull(file: File, format: ClientOutputFormat, quality: number): Promise<ClientResult> {
  const LibRaw = await loadLibRaw();
  const raw = new LibRaw();
  try {
    await raw.open(new Uint8Array(await file.arrayBuffer()), {
      useCameraWb: true,
      outputBps: 8,
      outputColor: 1, // sRGB
      // 3 = AHD, LibRaw's default for normal (Bayer) sensors. Fujifilm X-Trans sensors
      // decode in 3 passes at quality 3 but 1 pass below it: several times faster.
      userQual: /\.raf$/i.test(file.name) ? 2 : 3,
    });
    let img;
    try {
      img = await raw.imageData();
    } catch {
      img = undefined;
    }
    if (!img || img.bits !== 8 || (img.colors !== 3 && img.colors !== 1)) {
      throw new Error("This RAW variant can't be fully decoded yet. Switch off Full resolution to use the camera's preview.");
    }

    const { width, height, colors } = img;

    // Some files hold less sensor data than their preview (e.g. Canon sRAW/mRAW
    // keep a full-size preview but a 1/4-size sensor image). Use whichever is bigger.
    const preview = await largestPreviewSize(file);
    if (preview && preview.width * preview.height > width * height) {
      return convertRawPreview(file, format, quality);
    }

    const src = img.data as Uint8Array;
    const rgba = new Uint8ClampedArray(width * height * 4);
    for (let s = 0, d = 0; d < rgba.length; s += colors, d += 4) {
      rgba[d] = src[s];
      rgba[d + 1] = src[s + (colors === 3 ? 1 : 0)];
      rgba[d + 2] = src[s + (colors === 3 ? 2 : 0)];
      rgba[d + 3] = 255;
    }
    return await encodePixels({ width, height, rgba }, format, quality);
  } finally {
    raw.dispose();
  }
}

/* ------------------------------------------------------- JPG → lossless */

/** Re-saves a JPEG (or any browser-readable image) as lossless PNG or TIFF. */
export async function convertToLossless(file: File, format: "png" | "tiff"): Promise<ClientResult> {
  const canvas = await decodeToCanvas(file);
  const blob = format === "tiff" ? encodeTiff(canvasPixels(canvas)) : await canvasToBlob(canvas, "png", 100);
  return { blob, width: canvas.width, height: canvas.height };
}
