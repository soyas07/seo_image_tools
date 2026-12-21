export interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

/**
 * Uses native <details>/<summary> so every answer is in the server-rendered
 * HTML (crawlable) while still collapsing visually. No client JS needed.
 */
export default function FAQ({ items, title = "Frequently asked questions" }: FAQProps) {
  return (
    <section className="border-t border-gray-100 pt-8 mb-8">
      <h2 className="text-sm font-medium text-gray-900 mb-4">{title}</h2>
      <div className="space-y-0">
        {items.map((item, i) => (
          <details key={i} className="group border-b border-gray-100" open={i === 0}>
            <summary className="w-full flex items-center justify-between py-3 text-left gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-xs font-medium text-gray-800">{item.q}</h3>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
                className="flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
              >
                <path d="M2 4.5l5 5 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p className="text-xs text-gray-500 leading-relaxed pb-3">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
