"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Newspaper, CreditCard, BarChart2, Zap, TrendingUp, TrendingDown, ExternalLink } from "lucide-react";
import GlobalSearch from "@/components/search/GlobalSearch";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { cn, formatCurrency, slugify } from "@/lib/utils";
import { IMPACT_LABELS } from "@/lib/constants";

const TABS = [
  { id: "all", label: "All Results", icon: <Search className="w-4 h-4" /> },
  { id: "news", label: "News", icon: <Newspaper className="w-4 h-4" /> },
  { id: "cards", label: "Cards", icon: <CreditCard className="w-4 h-4" /> },
  { id: "market", label: "Market Data", icon: <BarChart2 className="w-4 h-4" /> },
  { id: "predictions", label: "AI Predictions", icon: <Zap className="w-4 h-4" /> },
];

// Mock data — in production these come from the search API
function getMockResults(query: string) {
  const q = query.toLowerCase();
  return {
    player: {
      name: query,
      sport: "NFL",
      team: "Kansas City Chiefs",
      slug: slugify(query),
      trending: "+12.4%",
    },
    news: [
      {
        id: 1,
        headline: `${query} signs landmark extension, securing franchise future`,
        source: "ESPN",
        time: "2h ago",
        impact: "strong-buy",
        summary: "Contract details confirm long-term commitment, driving collector confidence to all-time highs.",
      },
      {
        id: 2,
        headline: `${query} named to All-Pro team for record fifth time`,
        source: "NFL.com",
        time: "5h ago",
        impact: "buy",
        summary: "Elite recognition drives hobby demand. Prizm and National Treasures auto cards showing strong movement.",
      },
      {
        id: 3,
        headline: `${query} posts career-high performance in prime-time showdown`,
        source: "Bleacher Report",
        time: "1d ago",
        impact: "buy",
        summary: "Record-breaking night underscores generational talent. RC cards up sharply in secondary market.",
      },
    ],
    cards: [
      { id: 1, name: `2017 Panini Prizm ${query} PSA 10`, value: 1250, change: 18.4, grade: "PSA 10", brand: "Prizm", slug: "card-1" },
      { id: 2, name: `2017 Panini Prizm ${query} Silver RC`, value: 890, change: 12.1, grade: "Raw", brand: "Prizm", slug: "card-2" },
      { id: 3, name: `2017 National Treasures ${query} RC Auto /99 BGS 9.5`, value: 4200, change: 8.7, grade: "BGS 9.5", brand: "National Treasures", slug: "card-3" },
      { id: 4, name: `2018 Contenders ${query} Championship Ticket Auto`, value: 680, change: 5.2, grade: "Raw", brand: "Contenders", slug: "card-4" },
    ],
    ebay: [
      { title: `2017 Prizm ${query} PSA 10`, sold: 1250, date: "Jun 20", condition: "PSA 10" },
      { title: `2017 Prizm ${query} Silver RC PSA 9`, sold: 620, date: "Jun 19", condition: "PSA 9" },
      { title: `${query} Prizm Green /75 PSA 10`, sold: 3100, date: "Jun 18", condition: "PSA 10" },
      { title: `2018 NT ${query} Auto /99 BGS 9.5`, sold: 4200, date: "Jun 17", condition: "BGS 9.5" },
    ],
    prediction: {
      oneYear: { low: 1100, mid: 1450, high: 1900 },
      fiveYear: { low: 1800, mid: 2800, high: 5200 },
      tenYear: { low: 2500, mid: 5000, high: 12000 },
      confidence: "High",
      trend: "Bullish",
      summary: `${query}'s cards represent one of the safest long-term holds in the modern hobby. Active career, elite play, and massive mainstream recognition create sustained demand across all product tiers.`,
    },
  };
}

interface Props {
  query: string;
}

export default function SearchResults({ query }: Props) {
  const [activeTab, setActiveTab] = useState("all");

  if (!query) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
        <Search className="w-12 h-12 text-slate-700 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">Search SlabIQ</h1>
        <p className="text-slate-500 mb-8">Search for any player, card, or set to get AI-powered insights</p>
        <div className="max-w-xl mx-auto">
          <GlobalSearch size="lg" />
        </div>
      </div>
    );
  }

  const results = getMockResults(query);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="max-w-2xl mb-6">
          <GlobalSearch size="lg" className="w-full" />
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold text-white">
            Results for <span className="gradient-text">&ldquo;{query}&rdquo;</span>
          </h1>
          <Badge variant="blue">{results.cards.length + results.news.length} results</Badge>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-white/8 mb-6 overflow-x-auto pb-px">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all -mb-px",
              activeTab === tab.id
                ? "text-blue-400 border-blue-500"
                : "text-slate-500 border-transparent hover:text-slate-300"
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main results */}
        <div className="lg:col-span-2 space-y-6">
          {/* News */}
          {(activeTab === "all" || activeTab === "news") && (
            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Latest News
              </h2>
              <div className="space-y-3">
                {results.news.map((item) => {
                  const impact = IMPACT_LABELS[item.impact];
                  return (
                    <Card key={item.id} hover className="p-4">
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <h3 className="font-semibold text-slate-100 leading-snug text-sm">{item.headline}</h3>
                        <span
                          className={cn(
                            "flex-shrink-0 text-xs font-bold px-2 py-1 rounded-lg",
                            item.impact === "strong-buy" && "bg-orange-500/10 text-orange-400",
                            item.impact === "buy" && "bg-emerald-500/10 text-emerald-400"
                          )}
                        >
                          {impact?.emoji} {impact?.label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">{item.summary}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-600">
                        <span className="text-blue-500/70 font-medium">{item.source}</span>
                        <span>{item.time}</span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cards */}
          {(activeTab === "all" || activeTab === "cards") && (
            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Related Cards
              </h2>
              <div className="space-y-2">
                {results.cards.map((card) => (
                  <Link key={card.id} href={`/cards/${card.slug}`}>
                    <Card hover className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 rounded-lg bg-gradient-to-br from-navy-600 to-navy-700 border border-white/8 flex items-center justify-center text-xl flex-shrink-0">
                          🃏
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-100 text-sm truncate">{card.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="gray">{card.grade}</Badge>
                            <Badge variant="blue">{card.brand}</Badge>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-bold text-slate-100">{formatCurrency(card.value)}</p>
                          <p className="text-xs font-semibold text-emerald-400">+{card.change}%</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* eBay Market Data */}
          {(activeTab === "all" || activeTab === "market") && (
            <div>
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Recent eBay Sales
              </h2>
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/6">
                      <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Card</th>
                      <th className="text-right text-xs font-medium text-slate-500 px-4 py-3">Sold</th>
                      <th className="text-right text-xs font-medium text-slate-500 px-4 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.ebay.map((sale, i) => (
                      <tr key={i} className="border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors">
                        <td className="px-4 py-3">
                          <p className="text-sm text-slate-200">{sale.title}</p>
                          <p className="text-xs text-slate-600">{sale.condition}</p>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <p className="text-sm font-semibold text-emerald-400">{formatCurrency(sale.sold)}</p>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <p className="text-xs text-slate-500">{sale.date}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}
        </div>

        {/* Sidebar — AI Prediction */}
        <div className="space-y-4">
          {/* Player Card */}
          <Card className="p-5">
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-3xl mx-auto mb-3">
                🏈
              </div>
              <h3 className="font-bold text-white">{results.player.name}</h3>
              <p className="text-sm text-slate-500">{results.player.team} • {results.player.sport}</p>
              <div className="mt-2 inline-flex items-center gap-1 text-emerald-400 text-sm font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                {results.player.trending} (30d)
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/players/${results.player.slug}`}
                className="flex-1 text-center py-2 text-xs font-semibold bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors"
              >
                Player Page
              </Link>
              <Link
                href={`/predict?player=${encodeURIComponent(query)}`}
                className="flex-1 text-center py-2 text-xs font-semibold bg-amber-500/10 text-amber-400 rounded-lg hover:bg-amber-500/20 transition-colors"
              >
                AI Predict
              </Link>
            </div>
          </Card>

          {/* Quick Prediction */}
          {(activeTab === "all" || activeTab === "predictions") && (
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-4 h-4 text-blue-400" />
                <h3 className="font-semibold text-slate-100 text-sm">AI Value Forecast</h3>
                <Badge variant="green">High Confidence</Badge>
              </div>

              <div className="space-y-3">
                {[
                  { label: "1 Year", data: results.prediction.oneYear },
                  { label: "5 Years", data: results.prediction.fiveYear },
                  { label: "10 Years", data: results.prediction.tenYear },
                ].map(({ label, data }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">{label}</span>
                    <div className="text-right">
                      <span className="text-sm font-bold text-slate-100">{formatCurrency(data.mid)}</span>
                      <span className="text-xs text-slate-600 ml-1">
                        ({formatCurrency(data.low)}–{formatCurrency(data.high)})
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                <p className="text-xs text-slate-400 leading-relaxed">{results.prediction.summary}</p>
              </div>

              <Link
                href={`/predict?player=${encodeURIComponent(query)}`}
                className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                <Zap className="w-4 h-4" />
                Full Analysis
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
