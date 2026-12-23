"use client";

import Link from "next/link";
import { useState } from "react";
import { TOOLS, CATEGORIES, POPULAR_SLUGS, type ToolCategory, cn } from "@/lib/utils";
import AdSlot from "@/components/AdSlot";

const BADGE_STYLES = {
  popular: "bg-amber-50 text-amber-800",
  new:     "bg-blue-50 text-blue-700",
  dev:     "bg-green-50 text-green-700",
};

/** Interactive part of the homepage: hero search, category filter and tool grid. */
export default function HomeTools() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "all">("all");
  const [query, setQuery] = useState("");

  const popular = TOOLS.filter((t) => POPULAR_SLUGS.includes(t.slug));
  const filtered = TOOLS.filter((t) => {
    const matchCat = activeCategory === "all" || t.category === activeCategory;
    const matchQ = !query || t.label.toLowerCase().includes(query.toLowerCase()) || t.desc.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="max-w-5xl mx-auto px-4">
      <AdSlot slot="leaderboard" className="mt-4 mb-2" />

      {/* Hero */}
      <div className="py-8 text-center">
        <h1 className="text-2xl font-medium text-gray-900 mb-2">Free online RAW converter &amp; image converter</h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto mb-5">
          Convert Nikon NEF, Canon CR2 and Sony ARW RAW photos, iPhone HEIC, AVIF, TIFF, WebP and more. No signup, and your files never leave your device.
        </p>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 max-w-sm mx-auto">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="flex-shrink-0 text-gray-400">
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search tools… e.g. NEF to JPG"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-sm bg-transparent text-gray-800 outline-none placeholder:text-gray-400"
          />
          {query && (
            <button onClick={() => setQuery("")} className="text-gray-400 hover:text-gray-600">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M1 1l11 11M12 1L1 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-3 -mx-1 px-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "flex-shrink-0 text-xs px-3 py-1.5 rounded-full border transition-colors whitespace-nowrap",
              activeCategory === cat.id
                ? "bg-blue-50 border-blue-200 text-blue-700 font-medium"
                : "border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700 bg-white"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Popular */}
      {activeCategory === "all" && !query && (
        <div className="mb-6">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Most popular</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {popular.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} featured />
            ))}
          </div>
        </div>
      )}

      <AdSlot slot="rectangle" className="mb-6" />

      {/* All / filtered tools */}
      <div className="mb-4">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          {activeCategory === "all" && !query ? "All tools" : `${filtered.length} result${filtered.length !== 1 ? "s" : ""}`}
        </p>
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-sm text-gray-400">
            No tools match &ldquo;{query}&rdquo;
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </div>

      <AdSlot slot="leaderboard" className="mt-4 mb-8" />

      {/* Trust */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center mb-12">
        <h2 className="text-sm font-medium text-gray-700 mb-4">Why RawConvert?</h2>
        <div className="grid grid-cols-3 gap-6">
          {[
            { icon: "🔒", title: "Private",  desc: "Everything converts in your browser. Nothing is uploaded." },
            { icon: "⚡", title: "Fast",     desc: "No upload wait. Most files are done in a second or two." },
            { icon: "🆓", title: "Free",     desc: "No account, no subscription, no watermarks. Ever." },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-xl mb-1.5">{item.icon}</div>
              <p className="text-xs font-medium text-gray-800 mb-1">{item.title}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ToolCard({ tool, featured = false }: { tool: (typeof TOOLS)[0]; featured?: boolean }) {
  return (
    <Link
      href={`/${tool.slug}`}
      className={cn(
        "group bg-white border rounded-2xl p-4 hover:shadow-sm transition-all",
        featured ? "border-blue-100 bg-blue-50/40 hover:border-blue-200" : "border-gray-100 hover:border-gray-200"
      )}
    >
      <div className="flex items-start justify-between mb-2.5">
        <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center", featured ? "bg-blue-100" : "bg-blue-50")}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="1.5" y="1.5" width="13" height="13" rx="2.5" stroke="#2563EB" strokeWidth="1.2" />
            <path d="M4.5 8h7M8 4.5v7" stroke="#2563EB" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
        {tool.badge && (
          <span className={cn("text-xs px-1.5 py-0.5 rounded-full font-medium", BADGE_STYLES[tool.badge])}>
            {tool.badge === "popular" ? "Popular" : tool.badge === "dev" ? "Dev" : "New"}
          </span>
        )}
      </div>
      <p className={cn("text-xs font-medium mb-0.5 transition-colors", featured ? "text-blue-900 group-hover:text-blue-700" : "text-gray-900 group-hover:text-blue-700")}>
        {tool.label}
      </p>
      <p className="text-xs text-gray-400">{tool.desc}</p>
    </Link>
  );
}
