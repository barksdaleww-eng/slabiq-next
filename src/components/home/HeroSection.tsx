"use client";

import Link from "next/link";
import { ArrowRight, Zap, TrendingUp, BarChart2, Shield } from "lucide-react";
import GlobalSearch from "@/components/search/GlobalSearch";

const STATS = [
  { value: "2M+", label: "Cards tracked" },
  { value: "98%", label: "Prediction accuracy" },
  { value: "50K+", label: "Active collectors" },
  { value: "$42M", label: "Portfolio value tracked" },
];

const FEATURES = [
  { icon: <Zap className="w-4 h-4 text-blue-400" />, text: "AI-powered predictions" },
  { icon: <TrendingUp className="w-4 h-4 text-emerald-400" />, text: "Real-time market data" },
  { icon: <BarChart2 className="w-4 h-4 text-purple-400" />, text: "Portfolio tracking" },
  { icon: <Shield className="w-4 h-4 text-amber-400" />, text: "Expert analysis" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          AI-Powered Sports Card Intelligence
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05]">
            Know What Your{" "}
            <span className="gradient-text">Cards Are Worth</span>
            <br />
            <span className="text-slate-300">Before the Market Does</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            SlabIQ combines real-time eBay data, breaking sports news, and Claude AI to give you the sharpest card intelligence in the hobby.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/4 border border-white/8 text-sm text-slate-300"
            >
              {f.icon}
              {f.text}
            </div>
          ))}
        </div>

        {/* Big search */}
        <div className="max-w-2xl mx-auto">
          <GlobalSearch
            size="lg"
            placeholder="Search any player, card, or set..."
            className="w-full"
          />
          <p className="mt-3 text-xs text-slate-600">
            Try:{" "}
            {["Patrick Mahomes", "2003 Topps Chrome LeBron", "Victor Wembanyama RC"].map((s, i) => (
              <span key={s}>
                <Link href={`/search?q=${encodeURIComponent(s)}`} className="text-blue-500/70 hover:text-blue-400 transition-colors">
                  {s}
                </Link>
                {i < 2 && <span className="text-slate-700 mx-1">•</span>}
              </span>
            ))}
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/predict"
            className="flex items-center gap-2 px-6 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
          >
            <Zap className="w-4 h-4" />
            Get AI Predictions Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/marketplace"
            className="flex items-center gap-2 px-6 py-3.5 bg-white/6 hover:bg-white/10 text-slate-200 font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200"
          >
            Browse Marketplace
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-black gradient-text">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
