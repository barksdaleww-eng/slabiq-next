export const NAV_LINKS = [
  { href: "/news", label: "News & Scores" },
  { href: "/predict", label: "AI Predict" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/academy", label: "Academy" },
];

export const SPORTS = ["NFL", "NBA", "MLB", "NHL", "Soccer"];

export const CARD_GRADES = ["Raw", "PSA 10", "PSA 9", "PSA 8", "BGS 9.5", "BGS 9", "SGC 10"];

export const POPULAR_SEARCHES = [
  "Patrick Mahomes",
  "LeBron James",
  "Mike Trout",
  "Connor McDavid",
  "Victor Wembanyama",
  "Caitlin Clark",
  "2018 Prizm Mahomes PSA 10",
  "2003 Topps Chrome LeBron BGS 9.5",
];

export const TRENDING_PLAYERS = [
  { name: "Patrick Mahomes", sport: "NFL", team: "Chiefs", change: "+12.4%" },
  { name: "Victor Wembanyama", sport: "NBA", team: "Spurs", change: "+8.7%" },
  { name: "Shohei Ohtani", sport: "MLB", team: "Dodgers", change: "+6.2%" },
  { name: "Connor McDavid", sport: "NHL", team: "Oilers", change: "+5.1%" },
  { name: "Caitlin Clark", sport: "WNBA", team: "Fever", change: "+22.3%" },
];

export const NEWS_TICKER_ITEMS = [
  { text: "🔥 Mahomes 5-year extension signed — card prices surge 18%", type: "buy" },
  { text: "📈 Wembanyama 40-point game — Prizm RC up 12% overnight", type: "buy" },
  { text: "❄️ Aaron Judge injury scare — holding pattern on Yankees cards", type: "hold" },
  { text: "🔥 Caitlin Clark breaks WNBA assists record — historic moment", type: "strong-buy" },
  { text: "📉 NBA trade deadline shakeup — check your rosters", type: "sell" },
  { text: "📈 Ohtani off to historic start — 2023 Topps Chrome RCs heating up", type: "buy" },
  { text: "➡️ NFL Draft week — monitor rookie card pre-orders", type: "hold" },
  { text: "🔥 McDavid 100th point of season — Oilers Prizm Gold hot", type: "strong-buy" },
];

export const IMPACT_LABELS: Record<string, { label: string; emoji: string; color: string }> = {
  "strong-buy": { label: "Strong Buy", emoji: "🔥", color: "text-orange-400" },
  "buy": { label: "Buy", emoji: "📈", color: "text-green-400" },
  "hold": { label: "Hold", emoji: "➡️", color: "text-yellow-400" },
  "sell": { label: "Sell Signal", emoji: "📉", color: "text-red-400" },
  "strong-sell": { label: "Strong Sell", emoji: "❄️", color: "text-blue-400" },
};
