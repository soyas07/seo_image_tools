"use client";

import { useState, useRef } from "react";
import { cn, formatBytes } from "@/lib/utils";

type OutputMode = "full" | "base64only";

export default function ImageToBase64Tool() {
  const [file, setFile] = useState<File | null>(null);
  const [base64, setBase64] = useState("");
  const [outputMode, setOutputMode] = useState<OutputMode>("full");
  const [isDragOver, setIsDragOver] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (f: File) => {
    setFile(f);
    setBase64("");
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setBase64(result);
    };
    reader.readAsDataURL(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) processFile(f);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) processFile(f);
    e.target.value = "";
  };

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  const reset = () => { setFile(null); setBase64(""); };

  const dataUri = base64;
  const b64Only = base64.split(",")[1] ?? "";
  const mimeType = file?.type ?? "image/png";
  const htmlSnippet = base64 ? `<img src="${dataUri}" alt="${file?.name ?? "image"}" />` : "";
  const cssSnippet = base64 ? `background-image: url("${dataUri}");` : "";

  const display = outputMode === "full" ? dataUri : b64Only;
  const truncated = display.length > 300 ? display.slice(0, 300) + "…" : display;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-xl font-medium text-gray-900">Image to Base64 converter</h1>
          <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 font-medium">Developer tool</span>
        </div>
        <p className="text-sm text-gray-500">Encode any image as a Base64 data URI. Processed entirely in your browser — nothing is uploaded.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        {[
          { n: "In-browser", l: "No upload needed" },
          { n: "Instant",    l: "No server call" },
          { n: "5 MB",       l: "Max file size" },
        ].map((s) => (
          <div key={s.l} className="bg-gray-50 rounded-lg px-3 py-2">
            <p className="text-sm font-medium text-gray-900">{s.n}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.l}</p>
          </div>
        ))}
      </div>

      {/* Upload zone */}
      {!base64 && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all mb-4",
            isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
          )}
        >
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-3">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="15 7 11 3 7 7" /><line x1="11" y1="3" x2="11" y2="14" />
            </svg>
          </div>
          <p className="text-sm font-medium text-gray-800 mb-1">Drop an image here, or click to browse</p>
          <p className="text-xs text-gray-400">PNG, JPG, SVG, GIF, WebP · Max 5 MB</p>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleInput} className="hidden" />
        </div>
      )}

      {/* File info + reset */}
      {file && base64 && (
        <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl p-3 mb-4">
          {/* Preview */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={base64} alt={file.name} className="w-10 h-10 object-cover rounded-lg border border-gray-100 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-800 truncate">{file.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">{formatBytes(file.size)} · {file.type}</p>
          </div>
          <button onClick={reset} className="text-xs text-gray-400 hover:text-gray-600 flex-shrink-0">Change file</button>
        </div>
      )}

      {/* Output options */}
      {base64 && (
        <>
          <div className="bg-white border border-gray-100 rounded-xl p-4 mb-3">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2.5">Output format</p>
            <div className="flex gap-2">
              <button onClick={() => setOutputMode("full")} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-colors", outputMode === "full" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                data: URI (full)
              </button>
              <button onClick={() => setOutputMode("base64only")} className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-colors", outputMode === "base64only" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                Base64 only
              </button>
            </div>
          </div>

          {/* Output snippets */}
          {[
            { key: "uri",  label: "Base64 output",           value: display,      mono: true },
            { key: "html", label: "HTML <img> snippet",       value: htmlSnippet,  mono: true },
            { key: "css",  label: "CSS background-image",     value: cssSnippet,   mono: true },
          ].map(({ key, label, value, mono }) => (
            <div key={key} className="bg-white border border-gray-100 rounded-xl p-4 mb-3">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</p>
                <button
                  onClick={() => copy(value, key)}
                  className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 transition-colors"
                >
                  {copied === key ? (
                    <><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6l3 3 7-7" stroke="#16A34A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="text-green-600">Copied!</span></>
                  ) : (
                    <><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="4" y="1" width="7" height="8.5" rx="1.2" stroke="currentColor" strokeWidth="1.1" /><rect x="1" y="2.5" width="7" height="8.5" rx="1.2" stroke="currentColor" strokeWidth="1.1" /></svg>Copy</>
                  )}
                </button>
              </div>
              <textarea
                readOnly
                value={key === "uri" ? truncated : value}
                className={cn(
                  "w-full text-xs bg-gray-50 border border-gray-100 rounded-lg p-2.5 resize-none text-gray-700 outline-none leading-relaxed",
                  mono && "font-mono"
                )}
                rows={key === "uri" ? 3 : 2}
              />
            </div>
          ))}
        </>
      )}

      {/* Privacy strip */}
      <div className="mt-2 flex items-center gap-2 text-xs text-gray-400 bg-gray-50 rounded-xl px-4 py-3">
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="flex-shrink-0"><path d="M6.5 1L2 3v3.5c0 2.8 2.2 5 4.5 5.5C9.3 11.5 11.5 9.3 11.5 6.5V3L6.5 1z" stroke="#9CA3AF" strokeWidth="1.1" fill="none" /><path d="M4 6.5l1.5 1.5 3-3" stroke="#22C55E" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Your file never leaves your device. Encoding happens entirely in your browser.
      </div>
    </div>
  );
}
