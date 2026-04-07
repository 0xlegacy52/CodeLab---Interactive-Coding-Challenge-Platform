import { Link } from "wouter";
import { Code2, Zap, Trophy, BarChart3, ArrowRight, Terminal } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary-dim)_0%,_transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <section className="pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-dim border border-primary/20 text-primary text-sm font-medium mb-8">
            <Terminal className="w-3.5 h-3.5" />
            Practice. Code. Improve.
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            Master Coding
            <br />
            <span className="text-primary">Challenges</span>
          </h1>

          <p className="text-text-secondary text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Solve algorithmic problems in a browser-based IDE, test your code against real test cases,
            and track your progress as you level up.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link
              href="/problems"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-base transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              Start Solving
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/leaderboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface hover:bg-surface-hover border border-border text-text font-semibold text-base transition-colors"
            >
              View Leaderboard
            </Link>
          </div>
        </section>

        <section className="pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Code2, title: "Browser IDE", desc: "Full-featured Monaco editor with syntax highlighting and autocomplete", color: "text-primary" },
            { icon: Zap, title: "Instant Execution", desc: "Run your code against test cases and get immediate feedback", color: "text-easy" },
            { icon: BarChart3, title: "Track Progress", desc: "Monitor your growth with detailed stats, streaks, and activity heatmaps", color: "text-medium" },
            { icon: Trophy, title: "Compete", desc: "Climb the leaderboard and compare your skills with other coders", color: "text-hard" },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-surface border border-border hover:border-border-hover transition-colors group"
            >
              <div className={`w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center mb-4 ${color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">{title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
