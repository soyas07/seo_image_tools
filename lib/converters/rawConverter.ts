import sharp from "sharp";

type OutputFormat = "jpeg" | "png" | "webp";

export interface RawConvertOptions {
  quality?: number;
  format?: OutputFormat;
}

/**
 * Scans a buffer for JPEG data by finding SOI (0xFF 0xD8 0xFF) and EOI
 * (0xFF 0xD9) markers. Returns the largest JPEG found that is over 50 KB,
 * which reliably skips thumbnails and returns the full-resolution embedded
 * preview that Nikon, Canon, Sony, Fuji and most other cameras embed in
 * their RAW files.
 *
 * This is a pure-Buffer operation — no external binaries, no child processes,
 * no system dependencies. Works identically on Windows, macOS and Linux.
 */
function extractLargestJpeg(buffer: Buffer): Buffer | null {
  const SOI = Buffer.from([0xff, 0xd8, 0xff]);
  const EOI_0 = 0xff;
  const EOI_1 = 0xd9;

  let best: { start: number; end: number; size: number } | null = null;
  let pos = 0;

  while (true) {
    const start = buffer.indexOf(SOI, pos);
    if (start === -1) break;

    // Walk forward byte-by-byte looking for EOI marker
    let end = -1;
    for (let i = start + 3; i < buffer.length - 1; i++) {
      if (buffer[i] === EOI_0 && buffer[i + 1] === EOI_1) {
        end = i + 2;
        break;
      }
    }

    if (end === -1) {
      pos = start + 1;
      continue;
    }

    const size = end - start;

    // Skip anything under 50 KB — those are always thumbnails
    if (size > 50_000 && (!best || size > best.size)) {
      best = { start, end, size };
    }

    pos = end;
  }

  if (!best) return null;
  return buffer.slice(best.start, best.end);
}

/**
 * Converts RAW camera formats (NEF, CR2, ARW, DNG, RAF, ORF, etc.) to web
 * formats at the original full resolution.
 *
 * Root cause of the original bug: Sharp/libvips is compiled without LibRaw in
 * most builds, so calling sharp(nefBuffer) returns only the tiny embedded
 * thumbnail (212×320 instead of 2832×4256). This function instead scans the
 * RAW container directly for the full-resolution JPEG that the camera always
 * embeds, extracts it, then re-encodes it with Sharp for quality control.
 */
export async function convertRawToJpg(
  inputBuffer: Buffer,
  options: RawConvertOptions = {}
): Promise<{ buffer: Buffer; format: string; size: number; width: number; height: number }> {
  const { quality = 90, format = "jpeg" } = options;

  // Extract the largest embedded JPEG from the RAW container
  const jpegBuffer = extractLargestJpeg(inputBuffer);

  // Use the extracted JPEG if valid; otherwise fall back to Sharp direct
  // (covers DNG/TIFF-based formats that Sharp can read natively)
  const sourceBuffer = jpegBuffer ?? inputBuffer;

  const meta = await sharp(sourceBuffer).metadata();

  const pipeline = sharp(sourceBuffer)
    .rotate()       // honour EXIF orientation
    .withMetadata(); // preserve EXIF in output

  let outputBuffer: Buffer;

  if (format === "jpeg") {
    outputBuffer = await pipeline
      .jpeg({ quality, mozjpeg: true, progressive: true })
      .toBuffer();
  } else if (format === "png") {
    outputBuffer = await pipeline
      .png({ quality, compressionLevel: 7 })
      .toBuffer();
  } else {
    outputBuffer = await pipeline.webp({ quality }).toBuffer();
  }

  return {
    buffer: outputBuffer,
    format,
    size: outputBuffer.byteLength,
    width: meta.width ?? 0,
    height: meta.height ?? 0,
  };
}

/**
 * Generic converter for standard image formats (TIFF, BMP, ICO, AVIF, etc.)
 * that Sharp can decode natively — no RAW extraction needed.
 */
export async function convertGeneric(
  inputBuffer: Buffer,
  options: RawConvertOptions = {}
): Promise<{ buffer: Buffer; format: string; size: number }> {
  const { quality = 90, format = "jpeg" } = options;

  const pipeline = sharp(inputBuffer).rotate().withMetadata();

  let outputBuffer: Buffer;

  if (format === "jpeg") {
    outputBuffer = await pipeline.jpeg({ quality, mozjpeg: true }).toBuffer();
  } else if (format === "png") {
    outputBuffer = await pipeline.png({ quality }).toBuffer();
  } else {
    outputBuffer = await pipeline.webp({ quality }).toBuffer();
  }

  return { buffer: outputBuffer, format, size: outputBuffer.byteLength };
}
