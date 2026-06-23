"use client";

import Link from "next/link";
import { TrendingUp, ArrowRight, Flame } from "lucide-react";
import { TRENDING_PLAYERS } from "@/lib/constants";
import { cn, slugify } from "@/lib/utils";

const SPORT_EMOJIS: Record<string, string> = {
  NFL: "🏈",
  NBA: "🏀",
  MLB: "⚾",
  NHL: "🏒",
  WNBA: "🏀",
  Soccer: "⚽",
};

export default function FeaturedPlayers() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Trending Players</h2>
        <Link href="/news" className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
          See all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {TRENDING_PLAYERS.map((player) => {
          const isPositive = player.change.startsWith("+");
          const slug = slugify(player.name);
          return (
            <Link key={player.name} href={`/players/${slug}`}>
              <div className="rounded-xl border border-white/6 bg-navy-800/60 p-4 text-center hover:border-blue-500/30 hover:bg-navy-700/60 transition-all duration-200 group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 border border-white/8 flex items-center justify-center text-3xl mx-auto mb-3 group-hover:border-blue-500/30 transition-colors">
                  {SPORT_EMOJIS[player.sport]}
                </div>
                <p className="font-semibold text-slate-100 text-sm leading-tight group-hover:text-blue-400 transition-colors">
                  {player.name}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{player.team}</p>
                <div
                  className={cn(
                    "inline-flex items-center gap-1 mt-2 text-xs font-bold",
                    isPositive ? "text-emerald-400" : "text-red-400"
                  )}
                >
                  {isPositive && <Flame className="w-3 h-3 fill-orange-400 text-orange-400" />}
                  <TrendingUp className={cn("w-3 h-3", !isPositive && "rotate-180")} />
                  {player.change}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
