import { Metadata } from "next";
import { ArrowLeft, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

function formatSlug(slug: string): string {
  return slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const name = formatSlug(slug);
  return {
    title: `${name} — Card Details`,
    description: `View current market value, eBay sold data, and AI predictions for ${name}.`,
  };
}

export default async function CardPage({ params }: Props) {
  const { slug } = await params;
  const cardName = formatSlug(slug);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back
      </Link>

      <div className="grid sm:grid-cols-2 gap-8 mb-8">
        {/* Card image */}
        <div className="rounded-2xl border border-white/8 bg-gradient-to-br from-navy-600 to-navy-800 aspect-[2.5/3.5] flex items-center justify-center text-7xl shadow-2xl">
          🃏
        </div>

        {/* Details */}
        <div>
          <h1 className="text-2xl font-black text-white mb-2 leading-snug">{cardName}</h1>
          <div className="flex items-center gap-2 mb-4">
            <span className="px-2 py-1 text-xs bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">Prizm</span>
            <span className="px-2 py-1 text-xs bg-white/5 text-slate-400 rounded-full border border-white/8">PSA 10</span>
            <span className="px-2 py-1 text-xs bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">🔥 Hot</span>
          </div>

          <div className="rounded-xl border border-white/8 bg-navy-800/60 p-5 mb-4">
            <div className="flex justify-between mb-3">
              <div>
                <p className="text-xs text-slate-500 mb-1">Current Market Value</p>
                <p className="text-3xl font-black text-white">{formatCurrency(1250)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 mb-1">30-day change</p>
                <div className="flex items-center gap-1 text-emerald-400 font-bold text-xl">
                  <TrendingUp className="w-4 h-4" />
                  +18.4%
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[["Low", "$1,100"], ["Avg", "$1,250"], ["High", "$1,400"]].map(([l, v]) => (
                <div key={l} className="bg-navy-900/60 rounded-lg p-2">
                  <p className="text-xs text-slate-600">{l}</p>
                  <p className="text-sm font-bold text-slate-200">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <Link
            href={`/predict?card=${encodeURIComponent(cardName)}`}
            className="flex items-center justify-center gap-2 w-full py-3 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-colors"
          >
            <Zap className="w-4 h-4" />
            Get AI Price Prediction
          </Link>
        </div>
      </div>

      {/* eBay sales */}
      <h2 className="font-bold text-white mb-3">Recent eBay Sales</h2>
      <div className="rounded-xl border border-white/8 bg-navy-800/60 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/6">
              <th className="text-left text-xs font-medium text-slate-500 px-4 py-3">Title</th>
              <th className="text-right text-xs font-medium text-slate-500 px-4 py-3">Sold Price</th>
              <th className="text-right text-xs font-medium text-slate-500 px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {[
              { title: cardName + " PSA 10", sold: 1250, date: "Jun 20" },
              { title: cardName + " PSA 10 - Clean", sold: 1280, date: "Jun 18" },
              { title: cardName + " PSA 10", sold: 1190, date: "Jun 15" },
              { title: cardName + " PSA 10", sold: 1340, date: "Jun 10" },
            ].map((s, i) => (
              <tr key={i} className="border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-300">{s.title}</td>
                <td className="px-4 py-3 text-right text-sm font-semibold text-emerald-400">{formatCurrency(s.sold)}</td>
                <td className="px-4 py-3 text-right text-xs text-slate-500">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
