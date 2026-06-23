import { Metadata } from "next";
import { BarChart2, TrendingUp, TrendingDown, Plus, Lock } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio Tracker",
  description: "Track your sports card collection value with real-time market data and AI insights.",
};

const DEMO_CARDS = [
  { player: "Patrick Mahomes", card: "2017 Prizm PSA 10", purchased: 800, current: 1250, date: "Jan 2023", emoji: "🏈", change: 56.2 },
  { player: "Victor Wembanyama", card: "2023 Prizm RC PSA 10", purchased: 650, current: 890, date: "Nov 2023", emoji: "🏀", change: 36.9 },
  { player: "LeBron James", card: "2003 Topps Chrome BGS 9.5", purchased: 3800, current: 4200, date: "Mar 2022", emoji: "🏀", change: 10.5 },
  { player: "Aaron Judge", card: "2017 Topps RC BGS 9", purchased: 380, current: 280, date: "Jun 2022", emoji: "⚾", change: -26.3 },
];

const totalCost = DEMO_CARDS.reduce((s, c) => s + c.purchased, 0);
const totalValue = DEMO_CARDS.reduce((s, c) => s + c.current, 0);
const totalGain = totalValue - totalCost;
const totalPct = ((totalGain / totalCost) * 100).toFixed(1);

export default function PortfolioPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <BarChart2 className="w-6 h-6 text-blue-400" />
            <h1 className="text-3xl font-black text-white">Portfolio</h1>
          </div>
          <p className="text-slate-500">Track your collection value in real time</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/pricing"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-xl hover:bg-amber-500/20 transition-colors"
          >
            <Lock className="w-4 h-4" />
            Pro Feature
          </Link>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Value", value: formatCurrency(totalValue), sub: "Portfolio" },
          { label: "Total Cost", value: formatCurrency(totalCost), sub: "Invested" },
          { label: "Total Gain", value: formatCurrency(totalGain), sub: `+${totalPct}%`, green: true },
          { label: "Cards Tracked", value: DEMO_CARDS.length.toString(), sub: "in collection" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-white/6 bg-navy-800/60 p-4 text-center">
            <p className="text-xs text-slate-500 mb-1">{s.label}</p>
            <p className={`text-xl font-black ${s.green ? "text-emerald-400" : "text-white"}`}>{s.value}</p>
            <p className="text-xs text-slate-600 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Pro callout */}
      <div className="mb-6 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 flex items-center gap-3">
        <Lock className="w-5 h-5 text-amber-400 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-amber-400">Pro Feature — Demo Mode</p>
          <p className="text-xs text-slate-500">
            Sign up for Pro ($9.99/mo) to track your real collection, get price alerts, and export reports.{" "}
            <Link href="/pricing" className="text-amber-400 hover:underline">Upgrade →</Link>
          </p>
        </div>
      </div>

      {/* Cards list */}
      <div className="space-y-3">
        {DEMO_CARDS.map((card) => (
          <div key={card.player} className="rounded-xl border border-white/6 bg-navy-800/60 p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-16 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 border border-white/8 flex items-center justify-center text-2xl flex-shrink-0">
                {card.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-100">{card.player}</p>
                <p className="text-sm text-slate-500">{card.card}</p>
                <p className="text-xs text-slate-600 mt-0.5">Purchased {card.date} for {formatCurrency(card.purchased)}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-white">{formatCurrency(card.current)}</p>
                <div className={`flex items-center justify-end gap-1 text-sm font-semibold ${card.change >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {card.change >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {card.change >= 0 ? "+" : ""}{card.change}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full py-3.5 border border-dashed border-white/10 rounded-xl text-slate-600 hover:text-slate-300 hover:border-white/20 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
        <Plus className="w-4 h-4" />
        Add Card to Portfolio
      </button>
    </div>
  );
}
