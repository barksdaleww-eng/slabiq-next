import { Metadata } from "next";
import { TrendingUp, Zap, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

function formatName(slug: string): string {
  return slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const name = formatName(slug);
  return {
    title: `${name} — Cards & Predictions`,
    description: `AI-powered card value predictions and market data for ${name}. Get current prices, 5-year forecasts, and breaking news.`,
  };
}

export default async function PlayerPage({ params }: Props) {
  const { slug } = await params;
  const name = formatName(slug);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      {/* Player hero */}
      <div className="rounded-2xl border border-white/8 bg-navy-800/60 p-8 mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-4xl">
            🏈
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-black text-white mb-1">{name}</h1>
            <p className="text-slate-400 mb-3">Kansas City Chiefs • NFL • QB</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                🔥 Hot — Strong Buy
              </span>
              <span className="px-3 py-1 text-xs font-semibold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                Active Career
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 mb-1">Card Market Trend</p>
            <div className="flex items-center gap-1 text-emerald-400 font-bold text-xl">
              <TrendingUp className="w-5 h-5" />
              +12.4%
            </div>
            <p className="text-xs text-slate-600">30 days</p>
          </div>
        </div>
      </div>

      {/* Key cards */}
      <h2 className="text-lg font-bold text-white mb-3">Top Cards</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {[
          { name: "2017 Prizm Silver RC PSA 10", value: 1250, change: 18.4 },
          { name: "2017 Prizm Silver RC Raw", value: 420, change: 12.1 },
          { name: "2018 NT RC Auto /99 BGS 9.5", value: 4200, change: 8.7 },
          { name: "2017 Contenders Optic RC Auto", value: 680, change: 5.2 },
          { name: "2018 Prizm Gold /10 PSA 10", value: 8500, change: 22.3 },
          { name: "2019 National Treasures Tag /1", value: 25000, change: 14.1 },
        ].map((card) => (
          <div key={card.name} className="rounded-xl border border-white/6 bg-navy-800/60 p-4 hover:border-blue-500/20 transition-all">
            <div className="w-full h-20 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 border border-white/8 flex items-center justify-center text-3xl mb-3">
              🃏
            </div>
            <p className="text-sm font-medium text-slate-200 mb-2 leading-snug">{card.name}</p>
            <div className="flex items-center justify-between">
              <span className="font-bold text-white">{formatCurrency(card.value)}</span>
              <span className="text-xs font-semibold text-emerald-400">+{card.change}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Predict CTA */}
      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-6 text-center">
        <Zap className="w-8 h-8 text-blue-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-2">Get AI Prediction for {name}</h3>
        <p className="text-sm text-slate-400 mb-4">
          Claude will research current news and market data to give you a personalized 1yr, 5yr, and 10yr forecast.
        </p>
        <Link
          href={`/predict?player=${encodeURIComponent(name)}`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-colors"
        >
          <Zap className="w-4 h-4" />
          Generate Prediction
        </Link>
      </div>
    </div>
  );
}
