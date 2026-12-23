"use client";

/**
 * In-browser image conversion. Nothing is uploaded: every tool on the site
 * converts on the user's device. (Vercel functions also reject request and
 * response bodies over 4.5 MB, so large files could not go through a server.)
 *
 * Decoding: the browser's own decoder first (JPEG, PNG, WebP, AVIF, GIF, BMP,
 * plus HEIC and TIFF in Safari), then libheif for HEIC/HEIF and UTIF for TIFF.
 * Encoding: canvas for JPG/PNG/WebP (libwebp where the browser can't write WebP),
 * and a small built-in writer for TIFF.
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

async function canvasToBlob(canvas: HTMLCanvasElement, format: ClientOutputFormat, quality: number): Promise<Blob> {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, MIME[format], quality / 100));
  // Browsers return null (rather than throwing) when a canvas exceeds their size limit,
  // e.g. about 16.7 megapixels in iOS Safari.
  if (!blob) throw new Error(TOO_LARGE);
  // Safari can't write WebP and silently returns a PNG instead.
  if (format === "webp" && blob.type !== MIME.webp) return encodeWebpWasm(canvas, quality);
  return blob;
}

let webpEncoder: Promise<typeof import("@jsquash/webp/encode")> | undefined;

/** Encodes WebP with libwebp compiled to WebAssembly (served from /webp/, see scripts/copy-wasm.mjs). */
async function encodeWebpWasm(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  webpEncoder ??= import("@jsquash/webp/encode")
    .then(async (m) => {
      await m.init({ locateFile: (file: string) => `/webp/${file}` });
      return m;
    })
    .catch((err) => {
      webpEncoder = undefined; // allow a retry, e.g. after a network error
      throw err;
    });
  const encoder = await webpEncoder;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  const buffer = await encoder.default(ctx.getImageData(0, 0, canvas.width, canvas.height), { quality });
  return new Blob([buffer], { type: MIME.webp });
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
 * libraw-wasm is served from /libraw/ (copied there by scripts/copy-wasm.mjs)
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

/* --------------------------------------------------- any image: decoding */

const ascii = (b: Uint8Array, start: number, end: number) => String.fromCharCode(...b.subarray(start, end));

/** Identifies the formats the browser may not decode natively, from the file's first bytes. */
function sniff(bytes: Uint8Array): "heic" | "avif" | "tiff" | null {
  if (bytes.length >= 16 && ascii(bytes, 4, 8) === "ftyp") {
    // Major brand plus compatible brands, e.g. "heic" + "mif1", or "avif" + "mif1".
    const boxSize = Math.min(new DataView(bytes.buffer, bytes.byteOffset).getUint32(0), 64, bytes.length);
    const brands = ascii(bytes, 8, boxSize);
    if (/avi[fs]/.test(brands)) return "avif";
    if (/hei[cxms]|hev[cxms]|mif1|msf1/.test(brands)) return "heic";
  }
  if (bytes.length >= 4) {
    const magic = ascii(bytes, 0, 4);
    if (magic === "II*\0" || magic === "MM\0*") return "tiff";
  }
  return null;
}

interface HeifImage {
  handle: unknown;
  get_width(): number;
  get_height(): number;
  display(
    target: { data: Uint8ClampedArray; width: number; height: number },
    done: (result: { data: Uint8ClampedArray } | null) => void,
  ): void;
  free(): void;
}

interface LibHeif {
  ready?: Promise<void>;
  HeifDecoder: new () => { decode(bytes: Uint8Array): HeifImage[]; decoder: { delete(): void } };
  heif_image_handle_is_primary_image(handle: unknown): number;
}

let libheif: Promise<LibHeif> | undefined;

/**
 * libheif-js (served from /libheif/, see scripts/copy-wasm.mjs) is imported at
 * runtime so its ~1.5 MB decoder only downloads when someone opens a HEIC file
 * in a browser that can't read HEIC itself.
 */
function loadLibHeif(): Promise<LibHeif> {
  libheif ??= (async () => {
    const url = "/libheif/libheif-bundle.mjs";
    const mod = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url);
    const lib = mod.default() as LibHeif;
    await lib.ready;
    return lib;
  })().catch((err) => {
    libheif = undefined; // allow a retry, e.g. after a network error
    throw err;
  });
  return libheif;
}

async function decodeHeic(bytes: Uint8Array): Promise<Pixels> {
  const lib = await loadLibHeif();
  const decoder = new lib.HeifDecoder();
  const images = decoder.decode(bytes);
  try {
    if (!images.length) throw new Error("No image found in this HEIC file.");
    // iPhone files can hold more than one image (e.g. depth maps); use the main photo.
    const image = images.find((i) => lib.heif_image_handle_is_primary_image(i.handle)) ?? images[0];
    const width = image.get_width();
    const height = image.get_height();
    const rgba = await new Promise<Uint8ClampedArray>((resolve, reject) => {
      // display() applies the file's rotation and mirroring.
      image.display({ data: new Uint8ClampedArray(width * height * 4), width, height }, (result) =>
        result ? resolve(result.data) : reject(new Error("Couldn't decode this HEIC photo.")),
      );
    });
    return { width, height, rgba };
  } finally {
    for (const image of images) image.free();
    decoder.decoder.delete();
  }
}

async function decodeTiff(bytes: Uint8Array): Promise<HTMLCanvasElement> {
  const mod = await import("utif2");
  const UTIF = (mod as unknown as { default?: typeof mod }).default ?? mod;
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const ifds = UTIF.decode(buffer);
  // The first page, skipping reduced-resolution thumbnails (NewSubfileType bit 0).
  const page = ifds.find((ifd) => ifd.t256 && !(Number((ifd.t254 as number[] | undefined)?.[0] ?? 0) & 1)) ?? ifds[0];
  if (!page) throw new Error("No image found in this TIFF file.");
  UTIF.decodeImage(buffer, page);
  const rgba = new Uint8ClampedArray(UTIF.toRGBA8(page).buffer as ArrayBuffer);
  const canvas = pixelsToCanvas({ width: page.width, height: page.height, rgba });
  return orient(canvas, Number((page.t274 as number[] | undefined)?.[0] ?? 1));
}

/** Applies an EXIF/TIFF orientation value (1–8) to a canvas. */
function orient(src: HTMLCanvasElement, orientation: number): HTMLCanvasElement {
  if (orientation < 2 || orientation > 8) return src;
  const { width: w, height: h } = src;
  const swap = orientation >= 5;
  const canvas = document.createElement("canvas");
  canvas.width = swap ? h : w;
  canvas.height = swap ? w : h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  const transforms: Record<number, [number, number, number, number, number, number]> = {
    2: [-1, 0, 0, 1, w, 0],
    3: [-1, 0, 0, -1, w, h],
    4: [1, 0, 0, -1, 0, h],
    5: [0, 1, 1, 0, 0, 0],
    6: [0, 1, -1, 0, h, 0],
    7: [0, -1, -1, 0, h, w],
    8: [0, -1, 1, 0, 0, w],
  };
  ctx.setTransform(...transforms[orientation]);
  ctx.drawImage(src, 0, 0);
  return canvas;
}

/**
 * Decodes any supported image to a canvas, rotated upright. Tries the browser's
 * own decoder first, then libheif (HEIC/HEIF) or UTIF (TIFF).
 */
export async function decodeImage(file: Blob): Promise<HTMLCanvasElement> {
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    // not a format this browser decodes: fall through to the WebAssembly decoders
  }
  if (bitmap) {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error(TOO_LARGE);
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    return canvas;
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  switch (sniff(bytes)) {
    case "heic":
      return pixelsToCanvas(await decodeHeic(bytes));
    case "tiff":
      return decodeTiff(bytes);
    case "avif":
      throw new Error("Your browser can't read AVIF images. Update it, or use a current version of Chrome, Edge, Firefox or Safari.");
  }
  throw new Error("Couldn't read this image. The file may be damaged, or not the format its name suggests.");
}

/* ------------------------------------------------- any image: encoding */

/** JPG and the TIFF writer have no transparency: put transparent images on white, not black. */
function onWhite(src: HTMLCanvasElement): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = src.width;
  canvas.height = src.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(src, 0, 0);
  return canvas;
}

/** Encodes a canvas to the chosen format. */
export async function encodeCanvas(canvas: HTMLCanvasElement, format: ClientOutputFormat, quality: number): Promise<ClientResult> {
  const blob =
    format === "tiff"
      ? encodeTiff(canvasPixels(onWhite(canvas)))
      : await canvasToBlob(format === "jpg" ? onWhite(canvas) : canvas, format, quality);
  return { blob, width: canvas.width, height: canvas.height };
}

/** Converts any supported image (HEIC, AVIF, WebP, PNG, TIFF, BMP, JPG, GIF…) in the browser. */
export async function convertImage(file: File, format: ClientOutputFormat, quality: number): Promise<ClientResult> {
  return encodeCanvas(await decodeImage(file), format, quality);
}

/* ------------------------------------------------------------- resizing */

export type FitMode = "inside" | "cover" | "contain" | "fill";

/**
 * Draws a region of `src` scaled into `ctx`. Large reductions are done in halving
 * steps: a single big downscale skips pixels in most browsers and looks jagged.
 */
function drawScaled(
  ctx: CanvasRenderingContext2D,
  src: HTMLCanvasElement,
  [sx, sy, sw, sh]: [number, number, number, number],
  [dx, dy, dw, dh]: [number, number, number, number],
) {
  let cur = src;
  while (sw / 2 >= dw && sh / 2 >= dh) {
    const step = document.createElement("canvas");
    step.width = Math.max(1, Math.round(sw / 2));
    step.height = Math.max(1, Math.round(sh / 2));
    const sctx = step.getContext("2d");
    if (!sctx) throw new Error(TOO_LARGE);
    sctx.imageSmoothingQuality = "high";
    sctx.drawImage(cur, sx, sy, sw, sh, 0, 0, step.width, step.height);
    [cur, sx, sy, sw, sh] = [step, 0, 0, step.width, step.height];
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(cur, sx, sy, sw, sh, dx, dy, dw, dh);
}

/**
 * Resizes to the requested box. With only one dimension given, the other follows
 * the aspect ratio. inside: fit within the box; cover: fill the box and crop the
 * overflow from the centre; contain: fit within the box and pad the rest (white
 * for JPG, transparent otherwise); fill: stretch to the box.
 */
export function resizeCanvas(
  src: HTMLCanvasElement,
  width: number | undefined,
  height: number | undefined,
  fit: FitMode,
  format: ClientOutputFormat,
): HTMLCanvasElement {
  const { width: sw, height: sh } = src;
  const W = Math.max(1, Math.round(width ?? (sw * (height as number)) / sh));
  const H = Math.max(1, Math.round(height ?? (sh * (width as number)) / sw));

  let outW = W, outH = H;
  let from: [number, number, number, number] = [0, 0, sw, sh];
  let to: [number, number, number, number] = [0, 0, W, H];

  if (fit === "inside") {
    const scale = Math.min(W / sw, H / sh);
    outW = Math.max(1, Math.round(sw * scale));
    outH = Math.max(1, Math.round(sh * scale));
    to = [0, 0, outW, outH];
  } else if (fit === "cover") {
    const scale = Math.max(W / sw, H / sh);
    const cw = W / scale, ch = H / scale;
    from = [(sw - cw) / 2, (sh - ch) / 2, cw, ch];
  } else if (fit === "contain") {
    const scale = Math.min(W / sw, H / sh);
    const dw = sw * scale, dh = sh * scale;
    to = [(W - dw) / 2, (H - dh) / 2, dw, dh];
  }

  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error(TOO_LARGE);
  if (fit === "contain" && format !== "png" && format !== "webp") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, outW, outH);
  }
  drawScaled(ctx, src, from, to);
  return canvas;
}
