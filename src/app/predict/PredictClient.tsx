"use client";

import { useState } from "react";
import { Zap, TrendingUp, TrendingDown, AlertCircle, CheckCircle2, Search } from "lucide-react";
import { cn, formatCurrency, slugify } from "@/lib/utils";
import GlobalSearch from "@/components/search/GlobalSearch";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const CARD_GRADES = ["Raw", "PSA 10", "PSA 9", "PSA 8", "BGS 9.5", "BGS 9", "SGC 10"];
const CARD_BRANDS = ["Prizm", "National Treasures", "Bowman Chrome", "Topps Chrome", "Select", "Optic", "Donruss"];

interface PredictionResult {
  player: string;
  card: string;
  currentValue: number;
  confidence: "High" | "Medium" | "Low";
  trend: "Bullish" | "Neutral" | "Bearish";
  predictions: {
    oneYear: { low: number; mid: number; high: number };
    fiveYear: { low: number; mid: number; high: number };
    tenYear: { low: number; mid: number; high: number };
    lifetime: { low: number; mid: number; high: number };
  };
  bullCase: string;
  bearCase: string;
  summary: string;
  factors: string[];
  hotCold: "hot" | "warm" | "neutral" | "cold";
  newsImpact: string;
}

export default function PredictClient() {
  const [player, setPlayer] = useState("");
  const [cardName, setCardName] = useState("");
  const [grade, setGrade] = useState("PSA 10");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState("");

  async function handlePredict() {
    if (!player.trim()) {
      setError("Please enter a player name.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player, card: cardName, grade }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const confidenceColor = {
    High: "green",
    Medium: "gold",
    Low: "red",
  } as const;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm font-medium mb-4">
          <Zap className="w-4 h-4" />
          Powered by Claude AI + Web Search
        </div>
        <h1 className="text-4xl font-black text-white mb-3">AI Card Value Predictor</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Claude researches the player first — pulling real stats, news, and market data — then gives you honest price forecasts.
        </p>
      </div>

      {/* Input form */}
      <Card className="p-6 mb-8">
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Player Name *
            </label>
            <input
              value={player}
              onChange={(e) => setPlayer(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePredict()}
              placeholder="e.g. Patrick Mahomes, LeBron James..."
              className="w-full bg-navy-900/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Grade
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full bg-navy-900/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-blue-500/50 text-sm appearance-none"
            >
              {CARD_GRADES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Specific Card (Optional)
          </label>
          <input
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="e.g. 2017 Panini Prizm Silver RC — leave blank to predict top RC"
            className="w-full bg-navy-900/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 text-sm"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-400 text-sm mb-4 p-3 rounded-lg bg-red-500/5 border border-red-500/10">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <Button
          onClick={handlePredict}
          loading={loading}
          size="lg"
          className="w-full"
        >
          <Zap className="w-5 h-5" />
          {loading ? "Claude is researching..." : "Generate AI Prediction"}
        </Button>

        {loading && (
          <div className="mt-3 text-center">
            <p className="text-xs text-slate-500 animate-pulse">
              Searching player news, stats, and market data...
            </p>
          </div>
        )}
      </Card>

      {/* Results */}
      {result && (
        <div className="space-y-6 animate-fade-in">
          {/* Overview */}
          <div className="grid sm:grid-cols-4 gap-4">
            <Card className="p-5 text-center sm:col-span-1">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Current Value</p>
              <p className="text-2xl font-black text-white">{formatCurrency(result.currentValue)}</p>
            </Card>
            <Card className="p-5 text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Confidence</p>
              <Badge variant={confidenceColor[result.confidence]} className="text-sm py-1 px-3">
                {result.confidence}
              </Badge>
            </Card>
            <Card className="p-5 text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Trend</p>
              <div className={cn(
                "flex items-center justify-center gap-1 font-bold text-sm mt-1",
                result.trend === "Bullish" ? "text-emerald-400" : result.trend === "Bearish" ? "text-red-400" : "text-yellow-400"
              )}>
                {result.trend === "Bullish" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {result.trend}
              </div>
            </Card>
            <Card className="p-5 text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Signal</p>
              <p className="text-lg mt-0.5">
                {result.hotCold === "hot" ? "🔥 Hot" : result.hotCold === "warm" ? "📈 Warm" : result.hotCold === "cold" ? "❄️ Cold" : "➡️ Neutral"}
              </p>
            </Card>
          </div>

          {/* Price Forecasts */}
          <Card className="p-6">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              Price Forecasts
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {([
                ["1 Year", result.predictions.oneYear],
                ["5 Years", result.predictions.fiveYear],
                ["10 Years", result.predictions.tenYear],
                ["Lifetime", result.predictions.lifetime],
              ] as const).map(([label, data]) => (
                <div key={label} className="bg-navy-900/60 rounded-xl p-4 text-center border border-white/6">
                  <p className="text-xs text-slate-500 mb-2">{label}</p>
                  <p className="text-xl font-black text-white">{formatCurrency(data.mid)}</p>
                  <p className="text-xs text-slate-600 mt-1">
                    {formatCurrency(data.low)} – {formatCurrency(data.high)}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Summary */}
          <Card className="p-6">
            <h2 className="font-bold text-white mb-3">AI Analysis</h2>
            <p className="text-slate-300 leading-relaxed text-sm">{result.summary}</p>

            {result.factors.length > 0 && (
              <div className="mt-4 space-y-2">
                {result.factors.map((f, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    {f}
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Bull/Bear */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="p-5 border-emerald-500/10 bg-emerald-500/3">
              <h3 className="font-semibold text-emerald-400 mb-2">🐂 Bull Case</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{result.bullCase}</p>
            </Card>
            <Card className="p-5 border-red-500/10 bg-red-500/3">
              <h3 className="font-semibold text-red-400 mb-2">🐻 Bear Case</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{result.bearCase}</p>
            </Card>
          </div>

          {/* News Impact */}
          {result.newsImpact && (
            <Card className="p-5 border-blue-500/10">
              <h3 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" /> Recent News Impact
              </h3>
              <p className="text-sm text-slate-400">{result.newsImpact}</p>
            </Card>
          )}
        </div>
      )}

      {/* Empty state */}
      {!result && !loading && (
        <div className="text-center py-12 text-slate-600">
          <Zap className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">Enter a player name above to generate your first prediction</p>
          <p className="text-xs mt-1 text-slate-700">Free users get 5 predictions/day • Pro users get unlimited</p>
        </div>
      )}
    </div>
  );
}
