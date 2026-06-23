"use client";

import { NEWS_TICKER_ITEMS, IMPACT_LABELS } from "@/lib/constants";

export default function NewsTicker() {
  const doubled = [...NEWS_TICKER_ITEMS, ...NEWS_TICKER_ITEMS];

  return (
    <div className="border-b border-white/6 bg-navy-900/80">
      <div className="flex items-center">
        <div className="flex-shrink-0 px-4 py-2 bg-blue-500 text-white text-xs font-bold uppercase tracking-widest">
          LIVE
        </div>
        <div className="flex-1 overflow-hidden py-2">
          <div className="ticker-content">
            {doubled.map((item, i) => {
              const impact = IMPACT_LABELS[item.type];
              return (
                <span key={i} className="inline-flex items-center gap-1.5 px-6 text-sm text-slate-300">
                  <span>{impact?.emoji}</span>
                  <span className={impact?.color + " font-medium"}>{item.text}</span>
                  <span className="text-white/10 mx-2">|</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
