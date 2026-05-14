/**
 * AdSlot — placeholder for future ad units.
 *
 * Currently renders nothing. When you're ready to monetise:
 * 1. Apply for Google AdSense at https://adsense.google.com
 * 2. Once approved, replace the null return below with your <ins> tag.
 *
 * Slot reference (for when you're ready):
 *   leaderboard → 728×90  (top/bottom of page)
 *   rectangle   → 336×280 (in-content, highest RPM)
 *   sidebar     → 160×600 (sticky sidebar)
 *   mobile      → 320×50  (mobile banner)
 */

type AdSlotType = "leaderboard" | "rectangle" | "sidebar" | "mobile";

interface AdSlotProps {
  slot: AdSlotType;
  className?: string;
}

export default function AdSlot({ slot: _slot, className: _className }: AdSlotProps) {
  // Not monetising yet — return nothing until AdSense is approved.
  return null;
}
