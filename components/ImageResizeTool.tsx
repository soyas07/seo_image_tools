"use client";

import { useState, useRef } from "react";
import { cn, formatBytes } from "@/lib/utils";
import AdSlot from "@/components/AdSlot";
import { decodeImage, encodeCanvas, resizeCanvas, type FitMode } from "@/lib/clientConvert";

type OutputFormat = "jpg" | "png" | "webp";
const MAX_BYTES = 200 * 1024 * 1024;
const MAX_SIDE = 20000;

export default function ImageResizeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [lockAspect, setLockAspect] = useState(true);
  const [fit, setFit] = useState<FitMode>("inside");
  const [format, setFormat] = useState<OutputFormat>("jpg");
  const [quality, setQuality] = useState(90);
  const [isDragOver, setIsDragOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [outputUrl, setOutputUrl] = useState("");
  const [outputName, setOutputName] = useState("");
  const [outputSize, setOutputSize] = useState(0);
  const [outputDims, setOutputDims] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  // The decoded image, kept so it can be resized again with other settings.
  const sourceRef = useRef<HTMLCanvasElement | null>(null);

  const loadFile = async (f: File) => {
    setFile(f);
    setOutputUrl("");
    setError("");
    setOrigW(0);
    setOrigH(0);
    sourceRef.current = null;
    if (f.size > MAX_BYTES) {
      setError("File too large. Max size is 200 MB.");
      return;
    }
    setLoading(true);
    try {
      const canvas = await decodeImage(f);
      sourceRef.current = canvas;
      setOrigW(canvas.width);
      setOrigH(canvas.height);
      setWidth(String(canvas.width));
      setHeight(String(canvas.height));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) loadFile(f);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) loadFile(f);
    e.target.value = "";
  };

  const onWidthChange = (v: string) => {
    setWidth(v);
    if (lockAspect && origW && origH && v) {
      setHeight(String(Math.round((parseInt(v) / origW) * origH)));
    }
  };

  const onHeightChange = (v: string) => {
    setHeight(v);
    if (lockAspect && origW && origH && v) {
      setWidth(String(Math.round((parseInt(v) / origH) * origW)));
    }
  };

  const resize = async () => {
    const source = sourceRef.current;
    if (!file || !source) return;
    const w = parseInt(width) || undefined;
    const h = parseInt(height) || undefined;
    if ((!w && !h) || (w !== undefined && (w < 1 || w > MAX_SIDE)) || (h !== undefined && (h < 1 || h > MAX_SIDE))) {
      setError(`Enter a width or height between 1 and ${MAX_SIDE.toLocaleString("en-US")} pixels.`);
      return;
    }
    setLoading(true);
    setError("");
    try {
      // Let the button show "Resizing…" before the (synchronous) canvas work starts.
      await new Promise((r) => setTimeout(r, 0));
      const result = await encodeCanvas(resizeCanvas(source, w, h, fit, format), format, quality);
      setOutputUrl(URL.createObjectURL(result.blob));
      setOutputName(`${file.name.replace(/\.[^.]+$/, "")}_resized.${format}`);
      setOutputSize(result.blob.size);
      setOutputDims(`${result.width} × ${result.height}`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = outputUrl;
    a.download = outputName;
    a.click();
  };

  const reset = () => { setFile(null); setOutputUrl(""); setError(""); sourceRef.current = null; };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-5">
        <h1 className="text-xl font-medium text-gray-900 mb-1">Image resizer</h1>
        <p className="text-sm text-gray-500">Resize and scale any image to exact pixel dimensions. Keeps the aspect ratio by default — free online.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[{ n: "200 MB", l: "Max file size" }, { n: "Any format", l: "JPG, PNG, WebP, HEIC" }, { n: "Free", l: "No watermark" }].map((s) => (
          <div key={s.l} className="bg-gray-50 rounded-lg px-3 py-2">
            <p className="text-sm font-medium text-gray-900">{s.n}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Upload */}
      {!file && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          className={cn("border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all mb-4", isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50")}
        >
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="15 7 11 3 7 7" /><line x1="11" y1="3" x2="11" y2="14" />
            </svg>
          </div>
          <p className="text-sm font-medium text-gray-800 mb-1">Drop an image here, or click to browse</p>
          <p className="text-xs text-gray-400">JPG, PNG, WebP, HEIC, AVIF, TIFF, GIF · Max 200 MB</p>
          <input ref={fileInputRef} type="file" accept="image/*,.heic,.heif,.tif,.tiff" onChange={handleInput} className="hidden" />
        </div>
      )}

      {/* File + dimensions */}
      {file && (
        <>
          <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><rect x="1.5" y="0.5" width="12" height="14" rx="2" fill="#DBEAFE" /><path d="M4 6h7M4 9h5" stroke="#2563EB" strokeWidth="1.1" strokeLinecap="round" /></svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-800 truncate">{file.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">{formatBytes(file.size)}{origW ? ` · ${origW} × ${origH}px` : loading ? " · Reading image…" : ""}</p>
            </div>
            <button onClick={reset} className="text-xs text-gray-400 hover:text-gray-600">Change</button>
          </div>

          {/* Dimensions */}
          <div className="bg-white border border-gray-100 rounded-xl p-4 mb-3">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Dimensions (px)</p>
              <button onClick={() => setLockAspect(!lockAspect)} className={cn("flex items-center gap-1.5 text-xs transition-colors", lockAspect ? "text-blue-600" : "text-gray-400")}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="2" y="5.5" width="8" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.2" /><path d="M3.5 5.5V4a2.5 2.5 0 015 0v1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                {lockAspect ? "Aspect locked" : "Aspect free"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Width</label>
                <input type="number" value={width} onChange={(e) => onWidthChange(e.target.value)} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-blue-400 text-gray-900 bg-white" placeholder="e.g. 1920" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Height</label>
                <input type="number" value={height} onChange={(e) => onHeightChange(e.target.value)} className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-blue-400 text-gray-900 bg-white" placeholder="e.g. 1080" />
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white border border-gray-100 rounded-xl p-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2.5">Fit mode</p>
              <select value={fit} onChange={(e) => setFit(e.target.value as FitMode)} className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 outline-none text-gray-700 bg-white">
                <option value="inside">Inside (default)</option>
                <option value="cover">Cover (crop)</option>
                <option value="contain">Contain (letterbox)</option>
                <option value="fill">Fill (stretch)</option>
              </select>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-4">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2.5">Output format</p>
              <div className="flex gap-1.5">
                {(["jpg", "png", "webp"] as OutputFormat[]).map((f) => (
                  <button key={f} onClick={() => setFormat(f)} className={cn("px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors", format === f ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && <p className="text-xs text-red-500 mb-3 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}

          {!outputUrl ? (
            <button onClick={resize} disabled={loading || !origW || (!width && !height)} className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
              {loading ? (
                <><svg className="animate-spin" width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="5.5" stroke="rgba(255,255,255,0.3)" strokeWidth="2" /><path d="M7.5 2a5.5 5.5 0 015.5 5.5" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>{origW ? "Resizing…" : "Reading image…"}</>
              ) : "Resize image"}
            </button>
          ) : (
            <div className="space-y-2">
              <div className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" fill="#22C55E" /><path d="M4.5 8l2 2 5-5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800">{outputName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{outputDims}px · {formatBytes(outputSize)}</p>
                </div>
              </div>
              <button onClick={download} className="w-full py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v9M3.5 7L7 11l3.5-4M1 12.5h12" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Download resized image
              </button>
              <button onClick={() => setOutputUrl("")} className="w-full py-2 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded-xl transition-colors">
                Resize again with different settings
              </button>
            </div>
          )}
        </>
      )}

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 bg-gray-50 rounded-xl px-4 py-3">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="flex-shrink-0"><path d="M6.5 1L2 3v3.5c0 2.8 2.2 5 4.5 5.5C9.3 11.5 11.5 9.3 11.5 6.5V3L6.5 1z" stroke="#9CA3AF" strokeWidth="1.1" fill="none" /><path d="M4 6.5l1.5 1.5 3-3" stroke="#22C55E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Resized in your browser — your image never leaves your device.
      </div>

      <AdSlot slot="rectangle" className="mt-6" />
    </div>
  );
}
