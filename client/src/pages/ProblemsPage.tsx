import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { api } from "../lib/api";
import { getDifficultyBgClass } from "../lib/utils";
import { Search, Filter, CheckCircle2, Circle, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProblemsPage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [selectedTag, setSelectedTag] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["problems", search, difficulty, selectedTag, page],
    queryFn: () => api.problems.list({
      search, difficulty, tag: selectedTag, page: String(page), limit: "20",
    }),
  });

  const { data: tags } = useQuery({
    queryKey: ["tags"],
    queryFn: () => api.problems.tags(),
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Problems</h1>
        <p className="text-text-secondary text-sm">
          {data?.total || 0} challenges to sharpen your skills
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-surface border border-border focus:border-primary focus:outline-none text-sm"
          />
        </div>
        <div className="flex gap-2">
          {["all", "Easy", "Medium", "Hard"].map((d) => (
            <button
              key={d}
              onClick={() => { setDifficulty(d); setPage(1); }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                difficulty === d
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-text-secondary hover:text-text hover:border-border-hover"
              }`}
            >
              {d === "all" ? "All" : d}
            </button>
          ))}
        </div>
      </div>

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {selectedTag && (
            <button
              onClick={() => { setSelectedTag(""); setPage(1); }}
              className="px-2.5 py-1 rounded-md bg-primary/20 text-primary text-xs font-medium"
            >
              Clear filter
            </button>
          )}
          {(tags as any[]).slice(0, 15).map((tag: any) => (
            <button
              key={tag.name}
              onClick={() => { setSelectedTag(tag.name === selectedTag ? "" : tag.name); setPage(1); }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                selectedTag === tag.name
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-text-secondary hover:text-text"
              }`}
            >
              {tag.name} ({tag.count})
            </button>
          ))}
        </div>
      )}

      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-surface text-text-secondary text-xs uppercase tracking-wider">
              <th className="py-3 px-4 text-left w-12">Status</th>
              <th className="py-3 px-4 text-left">Title</th>
              <th className="py-3 px-4 text-left w-24">Difficulty</th>
              <th className="py-3 px-4 text-right w-28 hidden sm:table-cell">Acceptance</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-t border-border">
                  <td colSpan={4} className="py-4 px-4">
                    <div className="h-4 bg-surface-hover rounded animate-pulse" />
                  </td>
                </tr>
              ))
            ) : data?.problems?.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-12 text-center text-text-secondary text-sm">
                  No problems found
                </td>
              </tr>
            ) : (
              data?.problems?.map((p: any, idx: number) => (
                <tr
                  key={p.id}
                  className="border-t border-border hover:bg-surface-hover/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    {p.solved ? (
                      <CheckCircle2 className="w-4.5 h-4.5 text-easy" />
                    ) : (
                      <Circle className="w-4.5 h-4.5 text-text-muted" />
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <Link
                      href={`/problem/${p.slug}`}
                      className="text-sm font-medium hover:text-primary transition-colors"
                    >
                      {(page - 1) * 20 + idx + 1}. {p.title}
                    </Link>
                    <div className="flex gap-1.5 mt-1">
                      {(p.tags as string[])?.map((tag: string) => (
                        <span
                          key={tag}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-surface-hover text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${getDifficultyBgClass(p.difficulty)}`}>
                      {p.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-sm text-text-secondary hidden sm:table-cell">
                    {p.acceptanceRate}%
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg bg-surface border border-border hover:bg-surface-hover disabled:opacity-30 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-text-secondary px-3">
            Page {page} of {data.totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
            disabled={page === data.totalPages}
            className="p-2 rounded-lg bg-surface border border-border hover:bg-surface-hover disabled:opacity-30 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
