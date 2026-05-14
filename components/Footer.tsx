import Link from "next/link";
import { TOOLS } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1 — Image tools */}
          <div>
            <p className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-wider">
              Image Tools
            </p>
            <ul className="space-y-2">
              {TOOLS.slice(0, 4).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/${t.slug}`}
                    className="text-xs text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 — More tools */}
          <div>
            <p className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-wider">
              More Tools
            </p>
            <ul className="space-y-2">
              {TOOLS.slice(4, 9).map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/${t.slug}`}
                    className="text-xs text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Legal */}
          <div>
            <p className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-wider">
              Legal
            </p>
            <ul className="space-y-2">
              <li>
                <a href="/privacy" className="text-xs text-gray-500 hover:text-blue-600">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-xs text-gray-500 hover:text-blue-600">
                  Terms of use
                </a>
              </li>
              <li>
                <a href="mailto:hello@rawconvert.com" className="text-xs text-gray-500 hover:text-blue-600">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Trust */}
          <div>
            <p className="text-xs font-semibold text-gray-900 mb-3 uppercase tracking-wider">
              Trust
            </p>
            <div className="space-y-2">
              {[
                "Files deleted after 1 hour",
                "No account required",
                "No watermarks ever",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-gray-500">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="6" r="5" fill="#22C55E" />
                    <path
                      d="M3.5 6l1.5 1.5 3-3"
                      stroke="white"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {/* Inline RC logo */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="6" fill="#2563EB" />
              <path d="M5 7h4.5a2 2 0 0 1 0 4H5V7zm0 4h3l2.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M19 9.5a3 3 0 1 0 0 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()}{" "}
              <span className="font-medium text-gray-500">RawConvert.com</span>
            </p>
          </div>
          <p className="text-xs text-gray-400">Free online image &amp; RAW converter</p>
        </div>
      </div>
    </footer>
  );
}
