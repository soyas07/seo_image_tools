"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS, cn } from "@/lib/utils";
import { useState } from "react";

function RawConvertLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#2563EB" />
      {/* R */}
      <path
        d="M5 7h4.5a2 2 0 0 1 0 4H5V7zm0 4h3l2.5 4"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* C */}
      <path
        d="M19 9.5a3 3 0 1 0 0 5"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4">
        {/* Logo + nav */}
        <div className="flex items-center justify-between h-12">
          <Link href="/" className="flex items-center gap-2">
            <RawConvertLogo />
            <span className="text-sm font-semibold text-gray-900 tracking-tight">
              Raw<span className="text-blue-600">Convert</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={cn(
                "text-xs px-3 py-1.5 rounded-md transition-colors",
                pathname === "/"
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              )}
            >
              All tools
            </Link>
            <Link
              href="/image-to-base64"
              className={cn(
                "text-xs px-3 py-1.5 rounded-md transition-colors",
                pathname === "/image-to-base64"
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              )}
            >
              Dev tools
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-1.5 text-gray-500"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M2 4.5h14M2 9h14M2 13.5h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Tool tabs — scrollable */}
        <div className="flex gap-0 overflow-x-auto -mb-px">
          {TOOLS.slice(0, 8).map((tool) => {
            const isActive = pathname === `/${tool.slug}`;
            return (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className={cn(
                  "flex-shrink-0 text-xs px-3 py-2 border-b-2 transition-colors whitespace-nowrap",
                  isActive
                    ? "border-blue-600 text-blue-600 font-medium"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                {tool.label}
              </Link>
            );
          })}
          <Link
            href="/"
            className="flex-shrink-0 text-xs px-3 py-2 border-b-2 border-transparent text-gray-400 hover:text-gray-600 whitespace-nowrap"
          >
            + more
          </Link>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3">
          <div className="grid grid-cols-2 gap-1.5">
            {TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                onClick={() => setMenuOpen(false)}
                className="text-xs text-gray-600 hover:text-blue-600 py-1.5"
              >
                {tool.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
