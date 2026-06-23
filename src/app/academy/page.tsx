import { Metadata } from "next";
import { BookOpen, Star, ChevronRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Collector Academy — Learn Card Investing",
  description: "Visual guides on grading, card brands, parallels, rookie cards, and investment strategy for sports card collectors.",
};

const COURSES = [
  {
    emoji: "🎓",
    title: "Grading Guide",
    subtitle: "PSA vs BGS vs SGC",
    description: "Learn the differences between grading companies, what each grade means, and whether grading is worth it for your cards.",
    lessons: 6,
    level: "Beginner",
    color: "from-blue-600/20 to-blue-800/10 border-blue-500/20",
  },
  {
    emoji: "🏆",
    title: "Brand Tier List",
    subtitle: "Why Prizm > Donruss",
    description: "Understand the card brand hierarchy. Why Prizm commands premiums, why Bowman Chrome matters for prospects, and more.",
    lessons: 8,
    level: "Beginner",
    color: "from-amber-600/20 to-amber-800/10 border-amber-500/20",
  },
  {
    emoji: "🌈",
    title: "Parallel Encyclopedia",
    subtitle: "Print runs explained",
    description: "Master parallel cards. What /99 means vs /25 vs /10 vs 1/1. Why color matters and how to spot fakes.",
    lessons: 10,
    level: "Intermediate",
    color: "from-purple-600/20 to-purple-800/10 border-purple-500/20",
  },
  {
    emoji: "⭐",
    title: "Rookie Card Guide",
    subtitle: "What makes a true RC",
    description: "Not all rookie cards are equal. Learn what a true rookie card is, why the RC logo matters, and which RCs hold value.",
    lessons: 7,
    level: "Beginner",
    color: "from-emerald-600/20 to-emerald-800/10 border-emerald-500/20",
  },
  {
    emoji: "📈",
    title: "Investment Strategy",
    subtitle: "Flip vs hold, when to grade",
    description: "Build a profitable collection. Learn when to flip for quick gains, when to hold long-term, and how to spot undervalued cards.",
    lessons: 12,
    level: "Advanced",
    color: "from-red-600/20 to-red-800/10 border-red-500/20",
  },
  {
    emoji: "🔍",
    title: "Spotting Deals",
    subtitle: "Find undervalued cards",
    description: "Search strategies, eBay filters, understanding comps, and using SlabIQ's AI to find cards selling below market value.",
    lessons: 9,
    level: "Intermediate",
    color: "from-cyan-600/20 to-cyan-800/10 border-cyan-500/20",
  },
];

const LEVEL_COLOR: Record<string, string> = {
  Beginner: "text-emerald-400 bg-emerald-500/10",
  Intermediate: "text-amber-400 bg-amber-500/10",
  Advanced: "text-red-400 bg-red-500/10",
};

export default function AcademyPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm font-medium mb-4">
          <BookOpen className="w-4 h-4" />
          Free for All Users
        </div>
        <h1 className="text-4xl font-black text-white mb-3">Collector Academy</h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Go from beginner to expert. Visual guides built by hobby veterans, designed to make you a smarter collector.
        </p>
      </div>

      {/* Learning path */}
      <div className="mb-4 flex items-center gap-2">
        <Star className="w-5 h-5 text-amber-400" />
        <h2 className="text-lg font-bold text-white">Learning Path</h2>
        <span className="text-xs text-slate-500">6 courses • 52 lessons</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {COURSES.map((course) => (
          <div
            key={course.title}
            className={`rounded-xl border bg-gradient-to-br p-5 cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 transition-all duration-200 ${course.color}`}
          >
            <div className="text-3xl mb-3">{course.emoji}</div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-white">{course.title}</h3>
            </div>
            <p className="text-sm text-slate-400 mb-1 font-medium">{course.subtitle}</p>
            <p className="text-sm text-slate-500 mb-4 leading-relaxed">{course.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${LEVEL_COLOR[course.level]}`}>
                  {course.level}
                </span>
                <span className="text-xs text-slate-600">{course.lessons} lessons</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </div>
          </div>
        ))}
      </div>

      {/* Quick tips */}
      <div className="rounded-xl border border-white/6 bg-navy-800/60 p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">🎯 Quick Tips</h2>
        <p className="text-slate-500 mb-6">The most important things to know right now</p>
        <div className="grid sm:grid-cols-3 gap-4 text-left">
          {[
            { tip: "Always check sold comps on eBay before buying.", emoji: "💡" },
            { tip: "Prizm parallels: Silver > Blue > Green > Red > Gold > Black 1/1.", emoji: "🌈" },
            { tip: "Grade only cards worth $100+ raw — grading fees eat margins.", emoji: "🔢" },
          ].map((t, i) => (
            <div key={i} className="flex gap-3 p-4 rounded-lg bg-navy-900/60">
              <span className="text-xl">{t.emoji}</span>
              <p className="text-sm text-slate-300">{t.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
