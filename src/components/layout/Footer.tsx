import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/6 bg-navy-900/50 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white fill-white" />
              </div>
              <span className="font-bold text-base">
                <span className="text-white">Slab</span>
                <span className="gradient-text">IQ</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              AI-powered sports card intelligence. Know what to buy, sell, and hold.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {[["Search", "/search"], ["AI Predict", "/predict"], ["News", "/news"], ["Marketplace", "/marketplace"]].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-slate-200 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Tools</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {[["Portfolio", "/portfolio"], ["Academy", "/academy"], ["Pricing", "/pricing"], ["Dashboard", "/dashboard"]].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-slate-200 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              {[["About", "/about"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Contact", "/contact"]].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-slate-200 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">© 2025 SlabIQ. All rights reserved.</p>
          <p className="text-xs text-slate-600">
            Powered by{" "}
            <span className="text-blue-500">Claude AI</span> •{" "}
            <span className="text-slate-500">eBay Browse API</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
