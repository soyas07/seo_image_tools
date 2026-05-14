"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

export default function FAQ({ items, title = "Frequently asked questions" }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-gray-100 pt-8 mb-8">
      <h2 className="text-sm font-medium text-gray-900 mb-4">{title}</h2>
      <div className="space-y-0">
        {items.map((item, i) => (
          <div key={i} className="border-b border-gray-100">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between py-3 text-left gap-4"
              aria-expanded={open === i}
            >
              <span className="text-xs font-medium text-gray-800">{item.q}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className={cn("flex-shrink-0 transition-transform duration-200", open === i && "rotate-180")}
              >
                <path d="M2 4.5l5 5 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {open === i && (
              <p className="text-xs text-gray-500 leading-relaxed pb-3">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
