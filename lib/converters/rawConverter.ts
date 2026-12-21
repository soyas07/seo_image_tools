import sharp from "sharp";
import { findEmbeddedJpegs } from "@/lib/rawPreview";

type OutputFormat = "jpeg" | "png" | "webp" | "tiff";

export interface RawConvertOptions {
  quality?: number;
  format?: OutputFormat;
}

function encode(source: Buffer, format: OutputFormat, quality: number): Promise<Buffer> {
  const pipeline = sharp(source)
    .rotate()        // honour EXIF orientation
    .withMetadata(); // preserve EXIF in output

  if (format === "jpeg") return pipeline.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
  if (format === "png") return pipeline.png({ compressionLevel: 7 }).toBuffer(); // no `quality`: it forces lossy palette mode
  if (format === "tiff") return pipeline.tiff({ compression: "lzw" }).toBuffer();
  return pipeline.webp({ quality }).toBuffer();
}

/**
 * Converts RAW camera formats (NEF, CR2, ARW, DNG, RAF, ORF, etc.) to web
 * formats using the preview JPEG the camera embeds in the file.
 *
 * Root cause of the original bug: Sharp/libvips is compiled without LibRaw in
 * most builds, so calling sharp(nefBuffer) returns only the tiny embedded
 * thumbnail (212×320 instead of 2832×4256). This function instead scans the
 * RAW container directly for the embedded preview JPEG, extracts it, then
 * re-encodes it with Sharp for quality control. The preview is full resolution
 * on most Nikon and Canon bodies; some other cameras store a smaller one.
 */
export async function convertRawToJpg(
  inputBuffer: Buffer,
  options: RawConvertOptions = {}
): Promise<{ buffer: Buffer; format: string; size: number; width: number; height: number }> {
  const { quality = 90, format = "jpeg" } = options;

  // Try embedded JPEGs largest first; a block of sensor data can occasionally
  // look like a JPEG but fail to decode. Last resort: hand the whole file to
  // Sharp (covers DNG/TIFF-based files it can read natively).
  const embedded = findEmbeddedJpegs(inputBuffer).map((j) => Buffer.from(j.buffer, j.byteOffset, j.byteLength));
  const sources = [...embedded, inputBuffer];
  let lastError: unknown;

  for (const source of sources) {
    try {
      const meta = await sharp(source).metadata();
      const outputBuffer = await encode(source, format, quality);
      return {
        buffer: outputBuffer,
        format,
        size: outputBuffer.byteLength,
        width: meta.width ?? 0,
        height: meta.height ?? 0,
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError;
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
    outputBuffer = await pipeline.png({ compressionLevel: 7 }).toBuffer();
  } else if (format === "tiff") {
    outputBuffer = await pipeline.tiff({ compression: "lzw" }).toBuffer();
  } else {
    outputBuffer = await pipeline.webp({ quality }).toBuffer();
  }

  return { buffer: outputBuffer, format, size: outputBuffer.byteLength };
}
