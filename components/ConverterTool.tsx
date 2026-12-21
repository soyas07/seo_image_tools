"use client";

import { useState, useRef, useCallback } from "react";
import { cn, formatBytes, getSavingsPercent } from "@/lib/utils";
import AdSlot from "@/components/AdSlot";
import { convertRawPreview, convertRawFull, convertToLossless } from "@/lib/clientConvert";

type OutputFormat = "jpg" | "png" | "webp" | "tiff";

// PNG and TIFF are lossless, so a quality setting does not apply to them.
const LOSSLESS: OutputFormat[] = ["png", "tiff"];
/**
 * Where conversion happens. "server" posts to an API route (limited to 4.5 MB
 * on Vercel). "raw" and "lossless" run entirely in the browser.
 */
type Engine = "server" | "raw" | "lossless";
const CLIENT_MAX_BYTES = 200 * 1024 * 1024;
type FileStatus = "queued" | "converting" | "done" | "error";

interface ConvertFile {
  id: string;
  file: File;
  status: FileStatus;
  outputUrl?: string;
  outputName?: string;
  outputSize?: number;
  outputDims?: string;
  error?: string;
}

interface ConverterToolProps {
  acceptExtensions: string[];
  inputFormat: string;
  defaultOutputFormat: OutputFormat;
  title: string;
  subtitle: string;
  isBatch?: boolean;
  apiRoute?: string;
  outputFormats?: OutputFormat[];
  engine?: Engine;
}

export default function ConverterTool({
  acceptExtensions,
  defaultOutputFormat,
  title,
  subtitle,
  isBatch = false,
  apiRoute = "/api/convert",
  outputFormats = ["jpg", "png", "webp"],
  engine = "server",
}: ConverterToolProps) {
  const isClient = engine !== "server";
  const [fullRes, setFullRes] = useState(false);
  const [files, setFiles] = useState<ConvertFile[]>([]);
  const [quality, setQuality] = useState(90);
  const [format, setFormat] = useState<OutputFormat>(defaultOutputFormat);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [
      ...prev,
      ...newFiles.map((f) => ({ id: Math.random().toString(36).slice(2), file: f, status: "queued" as FileStatus })),
    ]);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length) addFiles(dropped);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length) addFiles(selected);
    e.target.value = "";
  };

  const convertFile = async (entry: ConvertFile) => {
    setFiles((prev) => prev.map((f) => (f.id === entry.id ? { ...f, status: "converting" } : f)));
    try {
      if (isClient) {
        if (entry.file.size > CLIENT_MAX_BYTES) throw new Error("File too large. Max size is 200 MB.");
        const result =
          engine === "lossless"
            ? await convertToLossless(entry.file, format === "tiff" ? "tiff" : "png")
            : fullRes
              ? await convertRawFull(entry.file, format, quality)
              : await convertRawPreview(entry.file, format, quality);
        const outputUrl = URL.createObjectURL(result.blob);
        const outputName = `${entry.file.name.replace(/\.[^.]+$/, "")}.${format}`;
        const outputDims = result.width ? `${result.width} × ${result.height}` : undefined;
        setFiles((prev) => prev.map((f) => f.id === entry.id ? { ...f, status: "done", outputUrl, outputName, outputSize: result.blob.size, outputDims } : f));
        return;
      }
      const fd = new FormData();
      fd.append("file", entry.file);
      fd.append("quality", quality.toString());
      fd.append("format", format);
      const res = await fetch(apiRoute, { method: "POST", body: fd });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Conversion failed" }));
        throw new Error(err.error ?? "Conversion failed");
      }
      const blob = await res.blob();
      const outputUrl = URL.createObjectURL(blob);
      const baseName = entry.file.name.replace(/\.[^.]+$/, "");
      const outputName = `${baseName}.${format === "jpg" ? "jpg" : format}`;
      setFiles((prev) => prev.map((f) => f.id === entry.id ? { ...f, status: "done", outputUrl, outputName, outputSize: blob.size } : f));
    } catch (error) {
      setFiles((prev) => prev.map((f) => f.id === entry.id ? { ...f, status: "error", error: (error as Error).message } : f));
    }
  };

  const convertAll = async () => {
    const queued = files.filter((f) => f.status === "queued");
    // In-browser decoding is memory-heavy, so convert one file at a time there.
    const parallel = isClient ? 1 : 3;
    for (let i = 0; i < queued.length; i += parallel) await Promise.all(queued.slice(i, i + parallel).map(convertFile));
  };

  const downloadFile = (entry: ConvertFile) => {
    if (!entry.outputUrl || !entry.outputName) return;
    const a = document.createElement("a");
    a.href = entry.outputUrl;
    a.download = entry.outputName;
    a.click();
  };

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));
  const reset = () => setFiles([]);

  const qualityLabel = LOSSLESS.includes(format)
    ? "Lossless"
    : engine === "raw" && !fullRes && format === "jpg"
      ? "Camera original"
      : `${quality}%`;

  const hasFiles = files.length > 0;
  const hasDone = files.some((f) => f.status === "done");
  const hasQueued = files.some((f) => f.status === "queued");
  const isConverting = files.some((f) => f.status === "converting");
  const doneCount = files.filter((f) => f.status === "done").length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-xl font-medium text-gray-900 mb-1">{title}</h1>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[
          { n: "Private", l: isClient ? "Runs in your browser" : "Files never stored" },
          { n: isClient ? "200 MB" : "50 MB", l: "Max file size" },
          { n: isBatch ? "50" : "Free", l: isBatch ? "Files per batch" : "No signup" },
        ].map((s) => (
          <div key={s.l} className="bg-gray-50 rounded-lg px-3 py-2">
            <p className="text-sm font-medium text-gray-900">{s.n}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Drop zone */}
      {!hasFiles && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-150 mb-4",
            isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
          )}
        >
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="15 7 11 3 7 7" /><line x1="11" y1="3" x2="11" y2="14" />
            </svg>
          </div>
          <p className="text-sm font-medium text-gray-800 mb-1">Drop {isBatch ? "files" : "a file"} here, or click to browse</p>
          <p className="text-xs text-gray-400 mb-4">{acceptExtensions.join(", ")} · Max {isBatch ? "50 files, " : ""}{isClient ? "200" : "50"} MB each</p>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg">
            Choose {isBatch ? "files" : "file"}
          </span>
          <input ref={fileInputRef} type="file" multiple={isBatch} accept={acceptExtensions.join(",")} onChange={handleFileInput} className="hidden" />
        </div>
      )}

      {/* Options */}
      {!hasFiles && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2.5">Output format</p>
            <div className="flex flex-wrap gap-2">
              {outputFormats.map((f) => (
                <button key={f} onClick={() => setFormat(f)} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-colors", format === f ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                  {f.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Quality</p>
              <span className="text-xs font-medium text-gray-700 text-right">{qualityLabel}</span>
            </div>
            <input type="range" min={10} max={100} step={5} value={quality} disabled={qualityLabel !== `${quality}%`} onChange={(e) => setQuality(parseInt(e.target.value))} className="w-full accent-blue-600 disabled:opacity-40" aria-label="Output quality" />
          </div>
        </div>
      )}

      {/* Full-resolution decoding (RAW only) */}
      {!hasFiles && engine === "raw" && (
        <label className="flex items-start gap-3 bg-white rounded-xl border border-gray-100 p-4 mb-4 cursor-pointer">
          <input type="checkbox" checked={fullRes} onChange={(e) => setFullRes(e.target.checked)} className="mt-0.5 accent-blue-600" />
          <span>
            <span className="block text-xs font-medium text-gray-800">Full resolution</span>
            <span className="block text-xs text-gray-400 mt-0.5 leading-relaxed">
              Decodes every pixel from the camera&apos;s sensor data: about 10 seconds for most cameras, 20–30 seconds for
              Fujifilm, and best on a computer. Recommended for Sony, Fujifilm and Olympus, whose built-in preview is
              smaller than the photo. Colours are a neutral rendering rather than your camera&apos;s picture style. Off:
              uses the camera&apos;s own preview, which is instant.
            </span>
          </span>
        </label>
      )}

      {/* File list */}
      {hasFiles && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-sm font-medium text-gray-700">
              {files.length} file{files.length !== 1 ? "s" : ""}{hasDone ? ` · ${doneCount} converted` : ""}
            </p>
            <button onClick={reset} className="text-xs text-gray-400 hover:text-gray-600">Clear all</button>
          </div>
          <div className="space-y-2">
            {files.map((entry, i) => (
              <div key={entry.id} className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-3 slide-up" style={{ animationDelay: `${i * 40}ms` }}>
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1.5" y="0.5" width="12" height="14" rx="2" fill="#DBEAFE" /><path d="M4 6h7M4 9h5" stroke="#2563EB" strokeWidth="1.1" strokeLinecap="round" /></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 truncate">{entry.status === "done" ? entry.outputName : entry.file.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {entry.outputDims && <span className="mr-1.5 text-gray-500">{entry.outputDims} ·</span>}
                    {formatBytes(entry.file.size)}
                    {entry.outputSize != null && <><span className="mx-1">→</span>{formatBytes(entry.outputSize)}{entry.outputSize < entry.file.size && <span className="ml-1 text-green-600 font-medium">−{getSavingsPercent(entry.file.size, entry.outputSize)}%</span>}</>}
                  </p>
                  {entry.status === "converting" && <div className="mt-1.5 h-0.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full progress-indeterminate" style={{ width: "30%" }} /></div>}
                  {entry.status === "error" && <p className="text-xs text-red-500 mt-0.5">{entry.error}</p>}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {entry.status === "queued" && <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Queued</span>}
                  {entry.status === "converting" && <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full pulse-soft">Converting…</span>}
                  {entry.status === "done" && (
                    <>
                      <span className="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full">Done</span>
                      <button onClick={() => downloadFile(entry)} className="w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors" title="Download">
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1v8M3 6l3.5 4 3.5-4M1 11h11" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
                    </>
                  )}
                  {entry.status === "error" && <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Error</span>}
                  <button onClick={() => removeFile(entry.id)} className="w-6 h-6 flex items-center justify-center text-gray-300 hover:text-gray-500">
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1 1l9 9M10 1L1 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => fileInputRef.current?.click()} className="mt-2 w-full py-2 text-xs text-gray-400 hover:text-gray-600 border border-dashed border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
            + Add more files
          </button>
          <input ref={fileInputRef} type="file" multiple={isBatch} accept={acceptExtensions.join(",")} onChange={handleFileInput} className="hidden" />
        </div>
      )}

      {/* Action buttons */}
      {hasFiles && (
        <div className="space-y-2">
          {hasQueued && (
            <button onClick={convertAll} disabled={isConverting} className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
              {isConverting ? (
                <><svg className="animate-spin" width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="5.5" stroke="rgba(255,255,255,0.3)" strokeWidth="2" /><path d="M7.5 2a5.5 5.5 0 015.5 5.5" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>Converting…</>
              ) : (
                <>Convert {files.filter((f) => f.status === "queued").length} file{files.filter((f) => f.status === "queued").length !== 1 ? "s" : ""}</>
              )}
            </button>
          )}
          {hasDone && doneCount > 1 && (
            <button onClick={() => files.filter((f) => f.status === "done").forEach(downloadFile)} className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-xl transition-colors flex items-center justify-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v9M3.5 7L7 11l3.5-4M1 12.5h12" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Download all ({doneCount} files)
            </button>
          )}
        </div>
      )}

      {/* Privacy strip */}
      <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 bg-gray-50 rounded-xl px-4 py-3">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="flex-shrink-0"><path d="M6.5 1L2 3v3.5c0 2.8 2.2 5 4.5 5.5C9.3 11.5 11.5 9.3 11.5 6.5V3L6.5 1z" stroke="#9CA3AF" strokeWidth="1.1" fill="none" /><path d="M4 6.5l1.5 1.5 3-3" stroke="#22C55E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {isClient
          ? "Converted in your browser — your file never leaves your device."
          : "Files processed securely — never stored, never shared. Deleted automatically within 1 hour."}
      </div>

      {/* In-content ad */}
      <AdSlot slot="rectangle" className="mt-6" />
    </div>
  );
}
