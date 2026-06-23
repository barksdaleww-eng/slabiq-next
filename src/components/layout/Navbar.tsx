"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap, ChevronDown, User, BarChart2, BookOpen, ShoppingBag, Newspaper, TrendingUp } from "lucide-react";
import GlobalSearch from "@/components/search/GlobalSearch";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";

const NAV_ICONS: Record<string, React.ReactNode> = {
  "/news": <Newspaper className="w-4 h-4" />,
  "/predict": <Zap className="w-4 h-4" />,
  "/marketplace": <ShoppingBag className="w-4 h-4" />,
  "/portfolio": <BarChart2 className="w-4 h-4" />,
  "/academy": <BookOpen className="w-4 h-4" />,
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/6 bg-navy-900/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              <span className="text-white">Slab</span>
              <span className="gradient-text">IQ</span>
            </span>
          </Link>

          {/* Search — center */}
          <div className="flex-1 max-w-xl hidden sm:block">
            <GlobalSearch />
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                  pathname === link.href
                    ? "text-blue-400 bg-blue-500/10"
                    : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                )}
              >
                {NAV_ICONS[link.href]}
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <Link
              href="/dashboard"
              className="px-3 py-2 text-sm text-slate-400 hover:text-slate-100 font-medium transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/pricing"
              className="px-4 py-2 text-sm font-semibold bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors shadow-lg shadow-blue-500/20"
            >
              Go Pro
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile search */}
        <div className="sm:hidden pb-3">
          <GlobalSearch />
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/6 bg-navy-900/98 animate-slide-down">
          <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all",
                  pathname === link.href
                    ? "text-blue-400 bg-blue-500/10"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                )}
              >
                {NAV_ICONS[link.href]}
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/6 flex gap-3">
              <Link href="/dashboard" className="flex-1 text-center py-2.5 text-sm text-slate-400 font-medium border border-white/10 rounded-xl hover:bg-white/5 transition-colors">
                Sign in
              </Link>
              <Link href="/pricing" className="flex-1 text-center py-2.5 text-sm font-semibold bg-blue-500 text-white rounded-xl hover:bg-blue-400 transition-colors">
                Go Pro
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
