"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IMPACT_LABELS } from "@/lib/constants";
import { cn, timeAgo } from "@/lib/utils";
import Card from "@/components/ui/Card";

const NEWS = [
  {
    id: 1,
    headline: "Patrick Mahomes signs record 5-year extension with Kansas City Chiefs",
    summary: "The deal locks Mahomes in through 2032, virtually guaranteeing sustained card demand for years.",
    player: "Patrick Mahomes",
    playerSlug: "patrick-mahomes",
    impact: "strong-buy",
    source: "ESPN",
    time: new Date(Date.now() - 45 * 60000),
    sport: "NFL",
  },
  {
    id: 2,
    headline: "Victor Wembanyama drops 40-point, 12-block performance in playoff push",
    summary: "Historic night for the generational talent. Prizm RCs trending up sharply on secondary market.",
    player: "Victor Wembanyama",
    playerSlug: "victor-wembanyama",
    impact: "strong-buy",
    source: "Bleacher Report",
    time: new Date(Date.now() - 2 * 3600000),
    sport: "NBA",
  },
  {
    id: 3,
    headline: "Aaron Judge exits early with hamstring tightness, MRI results pending",
    summary: "Injury news creates uncertainty. Holding pattern recommended until more information.",
    player: "Aaron Judge",
    playerSlug: "aaron-judge",
    impact: "hold",
    source: "MLB.com",
    time: new Date(Date.now() - 4 * 3600000),
    sport: "MLB",
  },
  {
    id: 4,
    headline: "Caitlin Clark breaks WNBA single-season assists record in dominant performance",
    summary: "Clark's historic season continues. 2024 Prizm WNBA Silver RC demand off the charts.",
    player: "Caitlin Clark",
    playerSlug: "caitlin-clark",
    impact: "strong-buy",
    source: "ESPN",
    time: new Date(Date.now() - 6 * 3600000),
    sport: "WNBA",
  },
  {
    id: 5,
    headline: "Shohei Ohtani pitches complete game shutout, extends MVP case",
    summary: "Two-way domination at its finest. 2023 Topps Chrome RCs continue to climb.",
    player: "Shohei Ohtani",
    playerSlug: "shohei-ohtani",
    impact: "buy",
    source: "Sports Reference",
    time: new Date(Date.now() - 8 * 3600000),
    sport: "MLB",
  },
];

const SPORT_EMOJIS: Record<string, string> = {
  NFL: "🏈",
  NBA: "🏀",
  MLB: "⚾",
  NHL: "🏒",
  WNBA: "🏀",
};

export default function LatestNews() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Breaking News</h2>
          <p className="text-sm text-slate-500 mt-1">With card impact ratings powered by AI</p>
        </div>
        <Link
          href="/news"
          className="hidden sm:flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 font-medium"
        >
          All news <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {NEWS.map((item) => {
          const impact = IMPACT_LABELS[item.impact];
          return (
            <Card key={item.id} hover className="p-4">
              <div className="flex gap-4">
                {/* Sport icon */}
                <div className="w-10 h-10 rounded-lg bg-navy-700 flex items-center justify-center text-xl flex-shrink-0">
                  {SPORT_EMOJIS[item.sport]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <Link href={`/players/${item.playerSlug}`} className="group">
                      <h3 className="font-semibold text-slate-100 leading-snug group-hover:text-blue-400 transition-colors line-clamp-2">
                        {item.headline}
                      </h3>
                    </Link>
                    {/* Impact badge */}
                    <div
                      className={cn(
                        "flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold",
                        item.impact === "strong-buy" && "bg-orange-500/10 border-orange-500/20 text-orange-400",
                        item.impact === "buy" && "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
                        item.impact === "hold" && "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
                        item.impact === "sell" && "bg-red-500/10 border-red-500/20 text-red-400"
                      )}
                    >
                      <span>{impact?.emoji}</span>
                      <span className="hidden sm:inline">{impact?.label}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-500 mb-2 line-clamp-1">{item.summary}</p>

                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="font-medium text-blue-500/70">{item.source}</span>
                    <span>{timeAgo(item.time)}</span>
                    <Link
                      href={`/players/${item.playerSlug}`}
                      className="text-slate-500 hover:text-blue-400 transition-colors"
                    >
                      See {item.player}&apos;s cards →
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
