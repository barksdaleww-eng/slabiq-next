import { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { IMPACT_LABELS } from "@/lib/constants";
import { cn, timeAgo } from "@/lib/utils";
import Link from "next/link";
import { slugify } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sports News & Scores",
  description: "Live scores, breaking player news, and card impact ratings for NFL, NBA, MLB, and NHL.",
};

const SPORTS_TABS = ["All", "NFL", "NBA", "MLB", "NHL", "WNBA"];

const ALL_NEWS = [
  { headline: "Patrick Mahomes signs record 5-year extension with Chiefs", player: "Patrick Mahomes", sport: "NFL", impact: "strong-buy", source: "ESPN", time: new Date(Date.now() - 45 * 60000), summary: "Deal locks Mahomes through 2032. Card prices surge across all product lines." },
  { headline: "Victor Wembanyama drops 40-point, 12-block masterpiece", player: "Victor Wembanyama", sport: "NBA", impact: "strong-buy", source: "Bleacher Report", time: new Date(Date.now() - 2 * 3600000), summary: "Generational talent continues to deliver. Prizm RCs up 12% overnight." },
  { headline: "Caitlin Clark breaks WNBA assists record in dominant win", player: "Caitlin Clark", sport: "WNBA", impact: "strong-buy", source: "ESPN", time: new Date(Date.now() - 3 * 3600000), summary: "Historic moment for women's basketball. 2024 Prizm WNBA RC demand through the roof." },
  { headline: "Aaron Judge exits early with hamstring tightness", player: "Aaron Judge", sport: "MLB", impact: "hold", source: "MLB.com", time: new Date(Date.now() - 4 * 3600000), summary: "Injury scare creates uncertainty. MRI results pending before any card moves recommended." },
  { headline: "Connor McDavid records 100th point of season", player: "Connor McDavid", sport: "NHL", impact: "buy", source: "NHL.com", time: new Date(Date.now() - 5 * 3600000), summary: "Dominant season for the Oilers captain. Young Guns RC and Prizm Gold seeing fresh interest." },
  { headline: "Shohei Ohtani pitches complete game shutout, extends MVP case", player: "Shohei Ohtani", sport: "MLB", impact: "buy", source: "Sports Reference", time: new Date(Date.now() - 8 * 3600000), summary: "Two-way domination continues. 2023 Topps Chrome RCs on the move." },
  { headline: "Lamar Jackson throws 5 TDs in primetime blowout", player: "Lamar Jackson", sport: "NFL", impact: "buy", source: "ESPN", time: new Date(Date.now() - 10 * 3600000), summary: "MVP-caliber performance builds long-term case. 2018 Prizm PSA 10 trending up." },
  { headline: "LeBron James to return after knee rest — no structural damage", player: "LeBron James", sport: "NBA", impact: "buy", source: "ESPN", time: new Date(Date.now() - 12 * 3600000), summary: "All clear on the injury front. Brief dip in prices was a buying opportunity." },
];

const IMPACT_STYLE: Record<string, string> = {
  "strong-buy": "bg-orange-500/10 border-orange-500/20 text-orange-400",
  "buy": "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  "hold": "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
  "sell": "bg-red-500/10 border-red-500/20 text-red-400",
};

const SPORT_EMOJIS: Record<string, string> = {
  NFL: "🏈", NBA: "🏀", MLB: "⚾", NHL: "🏒", WNBA: "🏀",
};

export default function NewsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Newspaper className="w-6 h-6 text-blue-400" />
          <h1 className="text-3xl font-black text-white">Sports News</h1>
        </div>
        <p className="text-slate-500">Breaking news with AI-powered card impact ratings</p>
      </div>

      {/* Sport tabs */}
      <div className="flex items-center gap-1 border-b border-white/8 mb-6 overflow-x-auto pb-px">
        {SPORTS_TABS.map((tab) => (
          <button
            key={tab}
            className={cn(
              "px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-all",
              tab === "All" ? "text-blue-400 border-blue-500" : "text-slate-500 border-transparent hover:text-slate-300"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {ALL_NEWS.map((item, i) => {
          const impact = IMPACT_LABELS[item.impact];
          return (
            <div key={i} className="rounded-xl border border-white/6 bg-navy-800/60 p-4 hover:border-blue-500/20 hover:bg-navy-700/60 transition-all">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-lg bg-navy-700 flex items-center justify-center text-2xl flex-shrink-0">
                  {SPORT_EMOJIS[item.sport]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <Link href={`/players/${slugify(item.player)}`} className="group">
                      <h3 className="font-semibold text-slate-100 leading-snug group-hover:text-blue-400 transition-colors">
                        {item.headline}
                      </h3>
                    </Link>
                    <span className={cn("flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold", IMPACT_STYLE[item.impact])}>
                      {impact?.emoji} <span className="hidden sm:inline">{impact?.label}</span>
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 mb-2">{item.summary}</p>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="font-medium text-blue-500/70">{item.source}</span>
                    <span>{timeAgo(item.time)}</span>
                    <Link href={`/players/${slugify(item.player)}`} className="hover:text-blue-400 transition-colors">
                      {item.player} cards →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
