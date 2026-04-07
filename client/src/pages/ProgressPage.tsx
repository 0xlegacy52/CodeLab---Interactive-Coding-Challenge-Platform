import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { api } from "../lib/api";
import { useAuth } from "../hooks/useAuth";
import { getVerdictClass, timeAgo } from "../lib/utils";
import { Flame, Target, CheckCircle2, Clock } from "lucide-react";

function ProgressRing({ value, max, color, label, size = 100 }: {
  value: number; max: number; color: string; label: string; size?: number;
}) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = max > 0 ? (value / max) * circumference : 0;
  const offset = circumference - progress;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="currentColor"
          strokeWidth="4" className="text-border" />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color}
          strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round" className="transition-all duration-700" />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-lg font-bold">{value}</span>
        <span className="text-[10px] text-text-muted">/ {max}</span>
      </div>
      <span className="text-xs font-medium mt-2" style={{ color }}>{label}</span>
    </div>
  );
}

function ActivityHeatmap({ activityMap }: { activityMap: Record<string, number> }) {
  const weeks = 26;
  const days: { date: string; count: number }[] = [];
  const today = new Date();

  for (let i = weeks * 7 - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    days.push({ date: dateStr, count: activityMap[dateStr] || 0 });
  }

  const getColor = (count: number) => {
    if (count === 0) return "bg-surface-hover";
    if (count === 1) return "bg-primary/30";
    if (count <= 3) return "bg-primary/50";
    if (count <= 5) return "bg-primary/70";
    return "bg-primary";
  };

  const weekGroups: typeof days[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weekGroups.push(days.slice(i, i + 7));
  }

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[3px]">
        {weekGroups.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day) => (
              <div
                key={day.date}
                className={`w-[11px] h-[11px] rounded-[2px] ${getColor(day.count)}`}
                title={`${day.date}: ${day.count} submissions`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProgressPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/auth");
    return null;
  }

  const { data, isLoading } = useQuery({
    queryKey: ["progress"],
    queryFn: () => api.progress.get(),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Your Progress</h1>
        <p className="text-text-secondary text-sm">Track your coding journey</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-xl bg-surface border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold">{data.totalSolved}</p>
            <p className="text-xs text-text-secondary">Problems Solved</p>
          </div>
        </div>
        <div className="p-5 rounded-xl bg-surface border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-medium/10 flex items-center justify-center">
            <Flame className="w-6 h-6 text-medium" />
          </div>
          <div>
            <p className="text-2xl font-bold">{data.streak}</p>
            <p className="text-xs text-text-secondary">Day Streak</p>
          </div>
        </div>
        <div className="p-5 rounded-xl bg-surface border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-easy/10 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-easy" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {data.totalSolved > 0
                ? Math.round((data.totalSolved / (data.totalEasy + data.totalMedium + data.totalHard)) * 100)
                : 0}%
            </p>
            <p className="text-xs text-text-secondary">Completion</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="p-6 rounded-xl bg-surface border border-border">
          <h2 className="text-base font-semibold mb-6">Solved by Difficulty</h2>
          <div className="flex justify-around">
            <div className="relative">
              <ProgressRing value={data.easySolved} max={data.totalEasy} color="#22c55e" label="Easy" />
            </div>
            <div className="relative">
              <ProgressRing value={data.mediumSolved} max={data.totalMedium} color="#f59e0b" label="Medium" />
            </div>
            <div className="relative">
              <ProgressRing value={data.hardSolved} max={data.totalHard} color="#ef4444" label="Hard" />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-surface border border-border">
          <h2 className="text-base font-semibold mb-4">Activity</h2>
          <ActivityHeatmap activityMap={data.activityMap || {}} />
        </div>
      </div>

      <div className="p-6 rounded-xl bg-surface border border-border">
        <h2 className="text-base font-semibold mb-4">Recent Submissions</h2>
        {data.recentSubmissions?.length === 0 ? (
          <p className="text-sm text-text-secondary">No submissions yet. Start solving!</p>
        ) : (
          <div className="space-y-2">
            {data.recentSubmissions?.map((s: any) => (
              <div key={s.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-hover transition-colors">
                <div className="flex items-center gap-3">
                  <span className={`text-sm font-semibold ${getVerdictClass(s.verdict)}`}>
                    {s.verdict}
                  </span>
                  <span className="text-sm text-text-secondary">{s.language}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-text-muted">
                  <span>{s.testCasesPassed}/{s.totalTestCases}</span>
                  {s.runtime && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {s.runtime}ms
                    </span>
                  )}
                  <span>{timeAgo(s.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
