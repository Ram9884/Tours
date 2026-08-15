import React from "react";
export default function PreviewBadge() {
  return (
    <div className="fixed bottom-2 left-3 z-30 opacity-60 hidden sm:block">
      <div className="bg-charcoal text-cream/80 text-[10px] font-mono px-2.5 py-1 rounded-full border border-gold/30">
        PREVIEW • Explorekey Holidays
      </div>
    </div>
  );
}