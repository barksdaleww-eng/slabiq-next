import { Metadata } from "next";
import { Zap, Check, X } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing — Free vs Pro",
  description: "SlabIQ Free gives you 5 predictions/day. Upgrade to Pro for $9.99/month for unlimited predictions, portfolio tracking, and price alerts.",
};

const FREE = [
  "5 AI predictions per day",
  "Global player & card search",
  "Breaking news with card impact",
  "Hot cards & market movers",
  "Collector Academy (all courses)",
  "Basic eBay market data",
];

const PRO = [
  "Unlimited AI predictions",
  "Full portfolio tracker",
  "Price alerts via email",
  "Advanced eBay sold data",
  "Bull/bear case analysis",
  "Export portfolio (PDF/CSV)",
  "Marketplace listings",
  "Priority AI response speed",
  "Cancel anytime",
];

const NOT_FREE = [
  "Portfolio tracker",
  "Price alerts",
  "Advanced market data",
  "Marketplace listings",
  "Export tools",
];

export default function PricingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-white mb-3">Simple, Transparent Pricing</h1>
        <p className="text-slate-400 text-lg">Start free. Upgrade when you&apos;re ready to get serious.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Free */}
        <div className="rounded-2xl border border-white/10 bg-navy-800/60 p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-1">Free</h2>
            <p className="text-slate-500 text-sm">Perfect for casual collectors</p>
            <div className="mt-4">
              <span className="text-4xl font-black text-white">$0</span>
              <span className="text-slate-500 ml-2">forever</span>
            </div>
          </div>

          <div className="space-y-3 mb-8">
            {FREE.map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-slate-300">
                <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                {f}
              </div>
            ))}
            {NOT_FREE.map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-slate-600">
                <X className="w-4 h-4 text-slate-700 flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>

          <Link
            href="/dashboard"
            className="block w-full text-center py-3.5 font-semibold border border-white/10 rounded-xl text-slate-300 hover:bg-white/5 transition-colors"
          >
            Start Free
          </Link>
        </div>

        {/* Pro */}
        <div className="relative rounded-2xl border border-blue-500/40 bg-gradient-to-br from-blue-600/10 via-navy-800/80 to-navy-800/60 p-8 shadow-xl shadow-blue-500/10">
          {/* Popular tag */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="px-4 py-1 text-xs font-bold bg-blue-500 text-white rounded-full shadow-lg shadow-blue-500/30">
              MOST POPULAR
            </span>
          </div>

          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-white">Pro</h2>
              <Zap className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-slate-400 text-sm">For serious collectors and investors</p>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-4xl font-black text-white">$9.99</span>
              <span className="text-slate-500 mb-1">/month</span>
            </div>
            <p className="text-xs text-slate-600 mt-1">$99/year (save 17%)</p>
          </div>

          <div className="space-y-3 mb-8">
            {PRO.map((f) => (
              <div key={f} className="flex items-center gap-3 text-sm text-slate-200">
                <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>

          <Link
            href="/dashboard"
            className="block w-full text-center py-3.5 font-bold bg-blue-500 hover:bg-blue-400 text-white rounded-xl transition-colors shadow-lg shadow-blue-500/20"
          >
            Start Pro — 14 Days Free
          </Link>
          <p className="text-center text-xs text-slate-600 mt-3">No credit card required to start</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <h2 className="text-xl font-bold text-white mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4 max-w-xl mx-auto text-left">
          {[
            { q: "Can I cancel anytime?", a: "Yes, cancel anytime. You keep Pro access until the end of your billing period." },
            { q: "What counts as a prediction?", a: "Each time you submit a player to the AI predict tool. Search, news, and academy are unlimited on all plans." },
            { q: "Is eBay data real-time?", a: "eBay sold data is refreshed every 4 hours. Pro users also get access to our full 90-day sales history." },
            { q: "Do you offer refunds?", a: "Yes, we offer a full refund within 7 days of your first payment, no questions asked." },
          ].map(({ q, a }) => (
            <div key={q} className="p-4 rounded-xl bg-navy-800/60 border border-white/6">
              <p className="font-semibold text-slate-100 text-sm mb-1">{q}</p>
              <p className="text-sm text-slate-500">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
