import { AdUnit } from "./AdUnit";
import { adSlots, isAdSlotConfigured } from "@/lib/adsense";

type AdPlacementProps = {
  slot?: keyof typeof adSlots;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  className?: string;
};

export function AdPlacement({
  slot = "horizontal",
  format = "auto",
  className = "",
}: AdPlacementProps) {
  const slotId = adSlots[slot];

  if (!isAdSlotConfigured(slotId)) {
    return null;
  }

  return (
    <aside
      className={`my-8 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 ${className}`}
      aria-label="Advertisement"
    >
      <p className="mb-3 text-center text-[10px] font-medium uppercase tracking-widest text-slate-400">
        Advertisement
      </p>
      <AdUnit slot={slotId} format={format} />
    </aside>
  );
}
