"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, X, TrendingUp, Clock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { POPULAR_SEARCHES, TRENDING_PLAYERS } from "@/lib/constants";

interface SearchSuggestion {
  type: "player" | "card" | "recent" | "trending";
  text: string;
  subtitle?: string;
  sport?: string;
  change?: string;
}

interface GlobalSearchProps {
  className?: string;
  size?: "sm" | "lg";
  placeholder?: string;
}

export default function GlobalSearch({
  className,
  size = "sm",
  placeholder = "Search players, cards, teams...",
}: GlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const defaultSuggestions: SearchSuggestion[] = [
    ...TRENDING_PLAYERS.slice(0, 3).map((p) => ({
      type: "trending" as const,
      text: p.name,
      subtitle: `${p.sport} • ${p.team}`,
      sport: p.sport,
      change: p.change,
    })),
    ...POPULAR_SEARCHES.slice(0, 3).map((s) => ({
      type: "card" as const,
      text: s,
      subtitle: "Popular search",
    })),
  ];

  const fetchSuggestions = useCallback(async (q: string) => {
    if (!q.trim()) {
      setSuggestions(defaultSuggestions);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 200));
    const filtered = [
      ...TRENDING_PLAYERS
        .filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
        .map((p) => ({
          type: "player" as const,
          text: p.name,
          subtitle: `${p.sport} • ${p.team}`,
          sport: p.sport,
          change: p.change,
        })),
      ...POPULAR_SEARCHES
        .filter((s) => s.toLowerCase().includes(q.toLowerCase()))
        .map((s) => ({
          type: "card" as const,
          text: s,
          subtitle: "Card search",
        })),
    ].slice(0, 6);
    if (filtered.length === 0) {
      filtered.push({ type: "player" as const, text: q, subtitle: "Search for this player", sport: "", change: "" });
    }
    setSuggestions(filtered);
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchSuggestions(query), 150);
    return () => clearTimeout(timer);
  }, [query, fetchSuggestions]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!isOpen) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const selected = selectedIndex >= 0 ? suggestions[selectedIndex]?.text : query;
      if (selected) handleSearch(selected);
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  }

  function handleSearch(q: string) {
    if (!q.trim()) return;
    setIsOpen(false);
    setQuery(q);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  const iconColor =
    "text-slate-400 group-focus-within:text-blue-400 transition-colors duration-200";

  return (
    <div ref={containerRef} className={cn("relative group", className)}>
      <div
        className={cn(
          "flex items-center gap-2 rounded-xl border transition-all duration-200",
          "bg-navy-800/80 border-white/10",
          "focus-within:border-blue-500/50 focus-within:bg-navy-800 focus-within:shadow-lg focus-within:shadow-blue-500/10",
          size === "lg" ? "px-4 py-3.5" : "px-3 py-2"
        )}
      >
        <Search className={cn(iconColor, size === "lg" ? "w-5 h-5" : "w-4 h-4")} />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={cn(
            "flex-1 bg-transparent outline-none text-slate-100 placeholder:text-slate-500",
            size === "lg" ? "text-base" : "text-sm"
          )}
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setSuggestions(defaultSuggestions); inputRef.current?.focus(); }}
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        {size === "lg" && (
          <button
            onClick={() => handleSearch(query)}
            className="px-4 py-1.5 bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Search
          </button>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-white/10 bg-navy-800 shadow-2xl shadow-black/60 z-50 overflow-hidden animate-slide-down">
          {!query && (
            <div className="px-3 py-2 border-b border-white/6">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Trending Now</p>
            </div>
          )}
          {loading ? (
            <div className="p-4 text-center text-sm text-slate-500">Searching...</div>
          ) : (
            <ul>
              {suggestions.map((s, i) => (
                <li key={i}>
                  <button
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                      selectedIndex === i ? "bg-blue-500/10" : "hover:bg-white/4"
                    )}
                    onClick={() => handleSearch(s.text)}
                  >
                    <div className="w-8 h-8 rounded-lg bg-navy-700 flex items-center justify-center flex-shrink-0">
                      {s.type === "trending" ? (
                        <TrendingUp className="w-4 h-4 text-amber-400" />
                      ) : s.type === "recent" ? (
                        <Clock className="w-4 h-4 text-slate-400" />
                      ) : (
                        <Zap className="w-4 h-4 text-blue-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-100 truncate">{s.text}</p>
                      {s.subtitle && (
                        <p className="text-xs text-slate-500 truncate">{s.subtitle}</p>
                      )}
                    </div>
                    {s.change && (
                      <span className="text-xs font-semibold text-emerald-400">{s.change}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="px-4 py-2 border-t border-white/6 bg-navy-900/50">
            <p className="text-xs text-slate-600">
              Press <kbd className="px-1 py-0.5 rounded bg-white/5 text-slate-400 text-[10px] font-mono">↵</kbd> to search
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
