import { pgTable, serial, text, integer, boolean, timestamp, real, jsonb, varchar, uniqueIndex } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const problems = pgTable("problems", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  difficulty: varchar("difficulty", { length: 10 }).notNull(),
  description: text("description").notNull(),
  examples: text("examples").notNull(),
  constraints: text("constraints").notNull(),
  hints: jsonb("hints").$type<string[]>().default([]),
  tags: jsonb("tags").$type<string[]>().default([]),
  starterCode: jsonb("starter_code").$type<Record<string, string>>().default({}),
  timeLimitMs: integer("time_limit_ms").default(2000),
  memoryLimitMb: integer("memory_limit_mb").default(256),
  totalSubmissions: integer("total_submissions").default(0),
  totalAccepted: integer("total_accepted").default(0),
  isPublished: boolean("is_published").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const testCases = pgTable("test_cases", {
  id: serial("id").primaryKey(),
  problemId: integer("problem_id").notNull().references(() => problems.id),
  input: text("input").notNull(),
  expectedOutput: text("expected_output").notNull(),
  isHidden: boolean("is_hidden").default(false),
  orderIndex: integer("order_index").default(0),
});

export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  problemId: integer("problem_id").notNull().references(() => problems.id),
  code: text("code").notNull(),
  language: varchar("language", { length: 20 }).notNull(),
  verdict: varchar("verdict", { length: 30 }).notNull(),
  runtime: real("runtime"),
  memory: real("memory"),
  testCasesPassed: integer("test_cases_passed").default(0),
  totalTestCases: integer("total_test_cases").default(0),
  errorMessage: text("error_message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const dailyActivity = pgTable("daily_activity", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  date: varchar("date", { length: 10 }).notNull(),
  submissions: integer("submissions").default(0),
  solved: integer("solved").default(0),
}, (table) => [
  uniqueIndex("user_date_idx").on(table.userId, table.date),
]);
