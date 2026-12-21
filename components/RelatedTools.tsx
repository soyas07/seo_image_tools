import Link from "next/link";
import { TOOLS } from "@/lib/utils";

interface RelatedToolsProps {
  currentSlug: string;
  max?: number;
}

export default function RelatedTools({ currentSlug, max = 6 }: RelatedToolsProps) {
  const current = TOOLS.find((t) => t.slug === currentSlug);
  const others = TOOLS.filter((t) => t.slug !== currentSlug);
  // Same-category tools first (e.g. other camera RAW converters), then the rest.
  const sameCategory = others.filter((t) => t.category === current?.category);
  const rest = others.filter((t) => t.category !== current?.category);
  const related = [...sameCategory, ...rest].slice(0, max);

  return (
    <div className="pb-10">
      <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Related tools</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {related.map((tool) => (
          <Link
            key={tool.slug}
            href={`/${tool.slug}`}
            className="group bg-white border border-gray-100 rounded-xl p-3 hover:border-blue-200 hover:bg-blue-50/30 transition-all"
          >
            <p className="text-xs font-medium text-gray-800 group-hover:text-blue-700 transition-colors">{tool.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
