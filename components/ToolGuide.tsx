import type { ReactNode } from "react";

// Content block shown under a tool: a short how-to and a few explanatory sections.
// Gives each tool page real, query-matching text instead of just the widget and an FAQ.
export default function ToolGuide({
  howToTitle,
  steps,
  sections,
}: {
  howToTitle: string;
  steps: ReactNode[];
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <div className="border-t border-gray-100 pt-8 mb-8 space-y-8 text-xs text-gray-600 leading-relaxed [&_a]:text-blue-600 [&_a:hover]:underline">
      <section>
        <h2 className="text-sm font-medium text-gray-900 mb-3">{howToTitle}</h2>
        <ol className="list-decimal pl-5 space-y-1.5">
          {steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </section>
      {sections.map((s) => (
        <section key={s.heading} className="space-y-3">
          <h2 className="text-sm font-medium text-gray-900">{s.heading}</h2>
          {s.body}
        </section>
      ))}
    </div>
  );
}
