export type Difficulty = "Easy" | "Medium" | "Hard";
export type Language = "javascript" | "python" | "typescript";
export type Verdict = "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Runtime Error" | "Compile Error" | "Pending";

export interface User {
  id: number;
  username: string;
  email: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Problem {
  id: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
  description: string;
  examples: string;
  constraints: string;
  hints: string[];
  tags: string[];
  starterCode: Record<string, string>;
  acceptanceRate: number;
  totalSubmissions: number;
  totalAccepted: number;
  createdAt: string;
}

export interface TestCase {
  id: number;
  problemId: number;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
  order: number;
}

export interface Submission {
  id: number;
  userId: number;
  problemId: number;
  code: string;
  language: Language;
  verdict: Verdict;
  runtime?: number;
  memory?: number;
  testCasesPassed: number;
  totalTestCases: number;
  errorMessage?: string;
  createdAt: string;
}

export interface UserProgress {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  recentSubmissions: Submission[];
  streak: number;
  activityMap: Record<string, number>;
}

export interface LeaderboardEntry {
  rank: number;
  userId: number;
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  acceptanceRate: number;
}

export interface ProblemListItem {
  id: number;
  title: string;
  slug: string;
  difficulty: Difficulty;
  tags: string[];
  acceptanceRate: number;
  solved?: boolean;
}
