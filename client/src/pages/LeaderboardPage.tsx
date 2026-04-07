import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { useAuth } from "../hooks/useAuth";
import { Trophy, Medal, Award, User } from "lucide-react";

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-400" />;
  if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
  if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
  return <span className="text-sm text-text-muted w-5 text-center">{rank}</span>;
}

export default function LeaderboardPage() {
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: () => api.leaderboard.get(),
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Leaderboard</h1>
        <p className="text-text-secondary text-sm">Top coders ranked by problems solved</p>
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-surface text-text-secondary text-xs uppercase tracking-wider">
              <th className="py-3 px-4 text-left w-16">Rank</th>
              <th className="py-3 px-4 text-left">User</th>
              <th className="py-3 px-4 text-center w-20">Total</th>
              <th className="py-3 px-4 text-center w-16 hidden sm:table-cell">
                <span className="text-easy">Easy</span>
              </th>
              <th className="py-3 px-4 text-center w-16 hidden sm:table-cell">
                <span className="text-medium">Med</span>
              </th>
              <th className="py-3 px-4 text-center w-16 hidden sm:table-cell">
                <span className="text-hard">Hard</span>
              </th>
              <th className="py-3 px-4 text-right w-24 hidden md:table-cell">Acc. Rate</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-t border-border">
                  <td colSpan={7} className="py-4 px-4">
                    <div className="h-4 bg-surface-hover rounded animate-pulse" />
                  </td>
                </tr>
              ))
            ) : !data || data.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <Trophy className="w-10 h-10 text-text-muted" />
                    <p className="text-text-secondary text-sm">No one on the leaderboard yet</p>
                    <p className="text-text-muted text-xs">Be the first to solve a problem!</p>
                  </div>
                </td>
              </tr>
            ) : (
              (data as any[]).map((entry: any) => (
                <tr
                  key={entry.userId}
                  className={`border-t border-border transition-colors ${
                    user?.id === entry.userId ? "bg-primary/5" : "hover:bg-surface-hover/50"
                  }`}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center">
                      <RankBadge rank={entry.rank} />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-sm font-medium">
                        {entry.username}
                        {user?.id === entry.userId && (
                          <span className="text-primary text-xs ml-1.5">(you)</span>
                        )}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm font-bold">{entry.totalSolved}</span>
                  </td>
                  <td className="py-3 px-4 text-center hidden sm:table-cell">
                    <span className="text-sm text-easy">{entry.easySolved}</span>
                  </td>
                  <td className="py-3 px-4 text-center hidden sm:table-cell">
                    <span className="text-sm text-medium">{entry.mediumSolved}</span>
                  </td>
                  <td className="py-3 px-4 text-center hidden sm:table-cell">
                    <span className="text-sm text-hard">{entry.hardSolved}</span>
                  </td>
                  <td className="py-3 px-4 text-right hidden md:table-cell">
                    <span className="text-sm text-text-secondary">{entry.acceptanceRate}%</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
