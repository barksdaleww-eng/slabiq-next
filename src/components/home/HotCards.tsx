"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, Flame, ArrowRight } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const HOT_CARDS = [
  {
    rank: 1,
    player: "Patrick Mahomes",
    card: "2017 Prizm PSA 10",
    sport: "NFL",
    currentValue: 1250,
    change: 18.4,
    hot: true,
    slug: "2017-prizm-mahomes-psa10",
  },
  {
    rank: 2,
    player: "Victor Wembanyama",
    card: "2023 Prizm Silver RC PSA 10",
    sport: "NBA",
    currentValue: 890,
    change: 12.7,
    hot: true,
    slug: "2023-prizm-wembanyama-rc-psa10",
  },
  {
    rank: 3,
    player: "Caitlin Clark",
    card: "2024 Prizm WNBA Silver RC",
    sport: "WNBA",
    currentValue: 420,
    change: 22.3,
    hot: true,
    slug: "2024-prizm-clark-rc",
  },
  {
    rank: 4,
    player: "Shohei Ohtani",
    card: "2018 Topps Chrome RC BGS 9.5",
    sport: "MLB",
    currentValue: 680,
    change: 8.2,
    hot: true,
    slug: "2018-topps-chrome-ohtani-rc-bgs95",
  },
  {
    rank: 5,
    player: "Connor McDavid",
    card: "2015 Upper Deck Young Guns RC",
    sport: "NHL",
    currentValue: 310,
    change: 5.4,
    hot: false,
    slug: "2015-ud-young-guns-mcdavid-rc",
  },
  {
    rank: 6,
    player: "LeBron James",
    card: "2003 Topps Chrome RC BGS 9.5",
    sport: "NBA",
    currentValue: 4200,
    change: -2.1,
    hot: false,
    slug: "2003-topps-chrome-lebron-rc-bgs95",
  },
];

const SPORT_COLORS: Record<string, string> = {
  NFL: "blue",
  NBA: "purple",
  MLB: "green",
  NHL: "gray",
  WNBA: "gold",
};

export default function HotCards() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
            <h2 className="text-2xl font-bold text-white">Hot Cards Right Now</h2>
          </div>
          <p className="text-sm text-slate-500">Top movers in the last 24 hours based on eBay sales data</p>
        </div>
        <Link
          href="/marketplace"
          className="hidden sm:flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors"
        >
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid gap-3">
        {HOT_CARDS.map((card) => (
          <Link key={card.slug} href={`/cards/${card.slug}`}>
            <Card hover className="transition-all duration-200">
              <div className="flex items-center gap-4 p-4">
                {/* Rank */}
                <div className="w-8 text-center flex-shrink-0">
                  <span
                    className={cn(
                      "text-lg font-black",
                      card.rank <= 3 ? "gradient-text-gold" : "text-slate-600"
                    )}
                  >
                    {card.rank}
                  </span>
                </div>

                {/* Card art placeholder */}
                <div className="w-12 h-16 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 border border-white/8 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <div className="text-2xl">{["🏈","🏀","🏀","⚾","🏒","🏀"][card.rank - 1]}</div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-semibold text-slate-100 truncate">{card.player}</p>
                    {card.hot && <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400 flex-shrink-0" />}
                  </div>
                  <p className="text-sm text-slate-500 truncate">{card.card}</p>
                  <div className="mt-1.5">
                    <Badge variant={SPORT_COLORS[card.sport] as any}>{card.sport}</Badge>
                  </div>
                </div>

                {/* Value */}
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-slate-100">{formatCurrency(card.currentValue)}</p>
                  <div
                    className={cn(
                      "flex items-center justify-end gap-1 text-sm font-semibold mt-0.5",
                      card.change >= 0 ? "text-emerald-400" : "text-red-400"
                    )}
                  >
                    {card.change >= 0 ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    {card.change >= 0 ? "+" : ""}{card.change}%
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
