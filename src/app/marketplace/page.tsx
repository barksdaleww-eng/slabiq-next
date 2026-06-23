import { Metadata } from "next";
import { ShoppingBag, TrendingUp, TrendingDown, Filter } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Marketplace — Buy & Sell Cards",
  description: "Browse sports card listings with AI-powered deal ratings. Find undervalued cards before anyone else.",
};

const LISTINGS = [
  { id: 1, player: "Patrick Mahomes", card: "2017 Prizm Silver RC", grade: "PSA 10", sport: "NFL", asking: 1200, marketValue: 1250, seller: "CardKing_KC", listed: "2h ago", deal: "good", emoji: "🏈" },
  { id: 2, player: "LeBron James", card: "2003 Topps Chrome RC", grade: "BGS 9.5", sport: "NBA", asking: 4800, marketValue: 4200, seller: "HoopsCollector", listed: "5h ago", deal: "overpriced", emoji: "🏀" },
  { id: 3, player: "Victor Wembanyama", card: "2023 Prizm Silver RC", grade: "PSA 10", sport: "NBA", asking: 820, marketValue: 890, seller: "SpursBreaks", listed: "1h ago", deal: "good", emoji: "🏀" },
  { id: 4, player: "Mike Trout", card: "2011 Bowman Chrome RC", grade: "BGS 9", sport: "MLB", asking: 450, marketValue: 460, seller: "BaseballBrad", listed: "3h ago", deal: "fair", emoji: "⚾" },
  { id: 5, player: "Caitlin Clark", card: "2024 Prizm WNBA Silver RC", grade: "Raw", sport: "WNBA", asking: 180, marketValue: 420, seller: "WNBABreaks", listed: "30m ago", deal: "great", emoji: "🏀" },
  { id: 6, player: "Connor McDavid", card: "2015 Upper Deck Young Guns RC", grade: "PSA 9", sport: "NHL", asking: 295, marketValue: 310, seller: "OilersCollect", listed: "7h ago", deal: "good", emoji: "🏒" },
];

const DEAL_CONFIG = {
  great: { label: "🎯 Great Deal", color: "border-emerald-500/30 bg-emerald-500/5" },
  good: { label: "✅ Good Deal", color: "border-emerald-500/20 bg-emerald-500/3" },
  fair: { label: "➡️ Fair Price", color: "border-white/8 bg-transparent" },
  overpriced: { label: "⚠️ Overpriced", color: "border-red-500/20 bg-red-500/3" },
};

export default function MarketplacePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <ShoppingBag className="w-6 h-6 text-blue-400" />
            <h1 className="text-3xl font-black text-white">Marketplace</h1>
          </div>
          <p className="text-slate-500">Browse listings with AI deal ratings</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-white/10 rounded-xl text-slate-300 hover:bg-white/5 text-sm font-medium transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Deal legend */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(DEAL_CONFIG).map(([key, cfg]) => (
          <span key={key} className="text-xs px-3 py-1 rounded-full bg-white/4 border border-white/8 text-slate-400">
            {cfg.label}
          </span>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LISTINGS.map((listing) => {
          const deal = DEAL_CONFIG[listing.deal as keyof typeof DEAL_CONFIG];
          const diff = ((listing.marketValue - listing.asking) / listing.marketValue) * 100;
          const isDiscount = listing.asking < listing.marketValue;

          return (
            <div
              key={listing.id}
              className={`rounded-xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 ${deal.color}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-2xl mb-1">{listing.emoji}</div>
                  <h3 className="font-bold text-slate-100">{listing.player}</h3>
                  <p className="text-sm text-slate-500">{listing.card}</p>
                </div>
                <Badge variant="gray">{listing.grade}</Badge>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Badge variant={listing.sport === "NFL" ? "blue" : listing.sport === "NBA" ? "purple" : listing.sport === "MLB" ? "green" : "gray"}>
                  {listing.sport}
                </Badge>
                <span className="text-xs text-slate-600">{listing.listed}</span>
              </div>

              <div className="bg-navy-900/60 rounded-lg p-3 mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-500">Asking</span>
                  <span className="font-bold text-white">{formatCurrency(listing.asking)}</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-500">Market Value</span>
                  <span className="text-slate-300">{formatCurrency(listing.marketValue)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Difference</span>
                  <span className={isDiscount ? "text-emerald-400 font-semibold" : "text-red-400 font-semibold"}>
                    {isDiscount ? "-" : "+"}{Math.abs(diff).toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="text-center text-xs font-bold py-1.5 rounded-lg mb-3 bg-white/4">
                {deal.label}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 text-xs font-semibold bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors">
                  Contact Seller
                </button>
                <button className="px-3 py-2 text-xs font-semibold border border-white/10 text-slate-400 hover:bg-white/5 rounded-lg transition-colors">
                  Watch
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-semibold rounded-xl border border-blue-500/20 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          List Your Card for Sale
        </Link>
      </div>
    </div>
  );
}
