export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB
export const MAX_FILES_BATCH = 50;

export const ALLOWED_EXTENSIONS = new Set([
  ".heic", ".heif", ".jpg", ".jpeg", ".png", ".webp",
  ".tiff", ".tif", ".bmp", ".ico", ".avif",
  ".nef", ".cr2", ".arw", ".dng", ".raf", ".orf",
]);

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateFile(
  name: string,
  size: number,
  _mimeType: string
): ValidationResult {
  if (size > MAX_FILE_SIZE) {
    return { valid: false, error: "File too large. Max size is 50 MB." };
  }

  const ext = "." + name.split(".").pop()?.toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return { valid: false, error: `File type not supported: ${ext}` };
  }

  return { valid: true };
}

export function getOutputMime(format: string): string {
  const mimes: Record<string, string> = {
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    tiff: "image/tiff",
  };
  return mimes[format] ?? "image/jpeg";
}

export function getOutputExtension(format: string): string {
  return format === "jpeg" ? "jpg" : format;
}
