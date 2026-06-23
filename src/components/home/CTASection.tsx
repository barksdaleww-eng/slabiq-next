import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      <div className="relative rounded-2xl overflow-hidden border border-blue-500/20 bg-gradient-to-br from-blue-600/10 via-navy-800/60 to-purple-600/10 p-10 sm:p-16 text-center">
        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-500/10 to-transparent pointer-events-none" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Pro Plan — $9.99/month
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Unlock the Full Power of SlabIQ
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto mb-8">
            Unlimited AI predictions, portfolio tracking, price alerts, and real-time eBay data for serious collectors.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-xl transition-all shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40"
            >
              <Zap className="w-5 h-5" />
              Start Free — 5 Predictions/Day
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/pricing"
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              See all features →
            </Link>
          </div>

          <p className="text-xs text-slate-600 mt-6">No credit card required for free tier. Cancel Pro anytime.</p>
        </div>
      </div>
    </section>
  );
}
