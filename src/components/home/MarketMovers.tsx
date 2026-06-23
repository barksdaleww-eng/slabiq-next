"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

const GAINERS = [
  { player: "Caitlin Clark", card: "2024 Prizm RC", value: 420, change: 22.3, sport: "WNBA" },
  { player: "Mahomes", card: "2017 Prizm PSA 10", value: 1250, change: 18.4, sport: "NFL" },
  { player: "Wembanyama", card: "2023 Prizm RC", value: 890, change: 12.7, sport: "NBA" },
  { player: "Ohtani", card: "2018 Chrome RC", value: 680, change: 8.2, sport: "MLB" },
  { player: "Lamar Jackson", card: "2018 Prizm PSA 10", value: 520, change: 7.1, sport: "NFL" },
];

const LOSERS = [
  { player: "Aaron Judge", card: "2017 Topps RC BGS 9", value: 280, change: -8.4, sport: "MLB" },
  { player: "Tom Brady", card: "2000 Playoff Contenders RC", value: 3100, change: -5.2, sport: "NFL" },
  { player: "LeBron James", card: "2003 Topps Chrome RC", value: 4200, change: -2.1, sport: "NBA" },
  { player: "Mike Trout", card: "2011 Bowman Chrome RC BGS", value: 890, change: -3.7, sport: "MLB" },
  { player: "Giannis", card: "2013 Prizm RC PSA 10", value: 340, change: -1.9, sport: "NBA" },
];

function MoverRow({ player, card, value, change, sport }: (typeof GAINERS)[0]) {
  const isGain = change >= 0;
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-white/4 last:border-0">
      <div
        className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0",
          isGain ? "bg-emerald-500/10" : "bg-red-500/10"
        )}
      >
        {isGain ? (
          <TrendingUp className="w-3 h-3 text-emerald-400" />
        ) : (
          <TrendingDown className="w-3 h-3 text-red-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-200 truncate">{player}</p>
        <p className="text-xs text-slate-600 truncate">{card}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold text-slate-200">{formatCurrency(value)}</p>
        <p className={cn("text-xs font-semibold", isGain ? "text-emerald-400" : "text-red-400")}>
          {isGain ? "+" : ""}{change}%
        </p>
      </div>
    </div>
  );
}

export default function MarketMovers() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <h2 className="text-2xl font-bold text-white mb-6">Market Movers Today</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-white/6 bg-navy-800/60 p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <h3 className="font-semibold text-emerald-400">Top Gainers</h3>
          </div>
          {GAINERS.map((g) => (
            <MoverRow key={g.player} {...g} />
          ))}
        </div>

        <div className="rounded-xl border border-white/6 bg-navy-800/60 p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-4 h-4 text-red-400" />
            <h3 className="font-semibold text-red-400">Biggest Drops</h3>
          </div>
          {LOSERS.map((l) => (
            <MoverRow key={l.player} {...l} />
          ))}
        </div>
      </div>
    </section>
  );
}
