import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + " " + sizes[i];
}

export function getSavingsPercent(original: number, compressed: number): number {
  return Math.round(((original - compressed) / original) * 100);
}

export type ToolCategory = "iphone" | "raw" | "nextgen" | "legacy" | "dev" | "batch";

export interface Tool {
  slug: string;
  label: string;
  desc: string;
  from: string;
  to: string;
  category: ToolCategory;
  badge?: "popular" | "new" | "dev";
  batch?: boolean;
  special?: "base64" | "resize";
}

export const TOOLS: Tool[] = [
  // Phase 1 — existing
  { slug: "heic-to-jpg",        label: "HEIC → JPG",        desc: "iPhone photos",       from: "heic",  to: "jpg",  category: "iphone",  badge: "popular" },
  { slug: "nef-to-jpg",         label: "NEF → JPG",         desc: "Nikon RAW",            from: "nef",   to: "jpg",  category: "raw",     badge: "popular" },
  { slug: "batch-heic-to-jpg",  label: "Batch HEIC → JPG",  desc: "50 files at once",     from: "heic",  to: "jpg",  category: "batch",   batch: true },
  // Phase 2 — new
  { slug: "cr2-to-jpg",         label: "CR2 → JPG",         desc: "Canon RAW",            from: "cr2",   to: "jpg",  category: "raw",     badge: "new" },
  { slug: "arw-to-jpg",         label: "ARW → JPG",         desc: "Sony RAW",             from: "arw",   to: "jpg",  category: "raw",     badge: "new" },
  { slug: "avif-to-png",        label: "AVIF → PNG",        desc: "Next-gen format",      from: "avif",  to: "png",  category: "nextgen", badge: "new" },
  { slug: "tiff-to-jpg",        label: "TIFF → JPG",        desc: "Legacy TIFF format",   from: "tiff",  to: "jpg",  category: "legacy",  badge: "new" },
  { slug: "webp-to-jpg",        label: "WebP → JPG",        desc: "Modern web format",    from: "webp",  to: "jpg",  category: "nextgen", badge: "new" },
  { slug: "png-to-webp",        label: "PNG → WebP",        desc: "Compress for web",     from: "png",   to: "webp", category: "nextgen", badge: "new" },
  { slug: "bmp-to-png",         label: "BMP → PNG",         desc: "Bitmap convert",       from: "bmp",   to: "png",  category: "legacy",  badge: "new" },
  { slug: "image-to-base64",    label: "Image → Base64",    desc: "For developers",       from: "any",   to: "b64",  category: "dev",     badge: "dev",  special: "base64" },
  { slug: "image-resize",       label: "Image resize",      desc: "Width & height",       from: "any",   to: "any",  category: "dev",     badge: "new",  special: "resize" },
];

export const CATEGORIES: { id: ToolCategory | "all"; label: string }[] = [
  { id: "all",     label: "All tools" },
  { id: "iphone",  label: "iPhone photos" },
  { id: "raw",     label: "Camera RAW" },
  { id: "nextgen", label: "Next-gen formats" },
  { id: "legacy",  label: "Legacy formats" },
  { id: "dev",     label: "Developer tools" },
  { id: "batch",   label: "Batch" },
];

export const POPULAR_SLUGS = ["heic-to-jpg", "nef-to-jpg", "batch-heic-to-jpg", "cr2-to-jpg"];

export const ACCEPTED_TYPES: Record<string, string[]> = {
  heic: [".heic", ".heif"],
  nef:  [".nef", ".NEF"],
  cr2:  [".cr2", ".CR2"],
  arw:  [".arw", ".ARW"],
  avif: [".avif"],
  tiff: [".tiff", ".tif"],
  webp: [".webp"],
  png:  [".png"],
  bmp:  [".bmp"],
  ico:  [".ico"],
  jpg:  [".jpg", ".jpeg"],
  any:  [".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".tiff", ".avif", ".heic", ".svg"],
};
