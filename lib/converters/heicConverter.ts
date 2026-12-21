import sharp from "sharp";

type OutputFormat = "jpeg" | "png" | "webp" | "tiff";

export interface ConvertOptions {
  quality?: number;
  format?: OutputFormat;
}

export async function convertHeicToJpg(
  inputBuffer: Buffer,
  options: ConvertOptions = {}
): Promise<{ buffer: Buffer; format: string; size: number }> {
  const { quality = 90, format = "jpeg" } = options;

  let workingBuffer = inputBuffer;

  // Try heic-convert first (handles Apple HEIC/HEIF natively)
  try {
    const heicConvert = (await import("heic-convert")).default;
    const outputFormat = format === "jpeg" ? "JPEG" : "PNG";
    const converted = await heicConvert({
      buffer: inputBuffer,
      format: outputFormat,
      quality: quality / 100,
    });
    workingBuffer = Buffer.from(converted);
  } catch {
    // Fallback to Sharp's libvips HEIC support
    workingBuffer = inputBuffer;
  }

  // Run through Sharp for final output quality control
  const pipeline = sharp(workingBuffer);
  let outputBuffer: Buffer;

  if (format === "jpeg") {
    outputBuffer = await pipeline.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
  } else if (format === "png") {
    outputBuffer = await pipeline.png({ compressionLevel: 8 }).toBuffer();
  } else if (format === "tiff") {
    outputBuffer = await pipeline.tiff({ compression: "lzw" }).toBuffer();
  } else {
    outputBuffer = await pipeline.webp({ quality }).toBuffer();
  }

  return { buffer: outputBuffer, format, size: outputBuffer.byteLength };
}
