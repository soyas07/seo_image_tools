import type { ReactNode } from "react";

// Shared layout for the plain text pages (privacy, terms, about, contact).
export default function InfoPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-medium text-gray-900 mb-1">{title}</h1>
      {updated && <p className="text-xs text-gray-400 mb-8">Last updated {updated}</p>}
      <div
        className={[
          "text-sm text-gray-600 leading-relaxed",
          "[&_h2]:text-base [&_h2]:font-medium [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-2",
          "[&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_li]:mb-1",
          "[&_a]:text-blue-600 [&_a:hover]:underline",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}
