import express from "express";
import cors from "cors";
import session from "express-session";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { db } from "./db/index.js";
import { problems } from "./db/schema.js";
import { sql } from "drizzle-orm";
import { seed } from "./db/seed.js";
import authRoutes from "./routes/auth.js";
import problemRoutes from "./routes/problems.js";
import submissionRoutes from "./routes/submissions.js";
import progressRoutes from "./routes/progress.js";
import leaderboardRoutes from "./routes/leaderboard.js";
import MemoryStore from "memorystore";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MemStore = MemoryStore(session);

async function initDB() {
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        avatar_url TEXT,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS problems (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL UNIQUE,
        difficulty VARCHAR(10) NOT NULL,
        description TEXT NOT NULL,
        examples TEXT NOT NULL,
        constraints TEXT NOT NULL,
        hints JSONB DEFAULT '[]',
        tags JSONB DEFAULT '[]',
        starter_code JSONB DEFAULT '{}',
        time_limit_ms INTEGER DEFAULT 2000,
        memory_limit_mb INTEGER DEFAULT 256,
        total_submissions INTEGER DEFAULT 0,
        total_accepted INTEGER DEFAULT 0,
        is_published BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS test_cases (
        id SERIAL PRIMARY KEY,
        problem_id INTEGER NOT NULL REFERENCES problems(id),
        input TEXT NOT NULL,
        expected_output TEXT NOT NULL,
        is_hidden BOOLEAN DEFAULT false,
        order_index INTEGER DEFAULT 0
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS submissions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        problem_id INTEGER NOT NULL REFERENCES problems(id),
        code TEXT NOT NULL,
        language VARCHAR(20) NOT NULL,
        verdict VARCHAR(30) NOT NULL,
        runtime REAL,
        memory REAL,
        test_cases_passed INTEGER DEFAULT 0,
        total_test_cases INTEGER DEFAULT 0,
        error_message TEXT,
        created_at TIMESTAMP DEFAULT NOW() NOT NULL
      )
    `);
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS daily_activity (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        date VARCHAR(10) NOT NULL,
        submissions INTEGER DEFAULT 0,
        solved INTEGER DEFAULT 0
      )
    `);
    await db.execute(sql`
      CREATE UNIQUE INDEX IF NOT EXISTS user_date_idx ON daily_activity(user_id, date)
    `);
    console.log("Database tables created");
  } catch (err) {
    console.error("DB init error:", err);
  }
}

async function startServer() {
  await initDB();
  await seed();
  
  const app = express();
  const PORT = 5000;
  
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: '10mb' }));
  
  app.use(session({
    store: new MemStore({ checkPeriod: 86400000 }),
    secret: process.env.SESSION_SECRET || "codelab-secret-key-change-in-production",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: 'lax',
    },
  }));
  
  app.use("/api/auth", authRoutes);
  app.use("/api/problems", problemRoutes);
  app.use("/api/submissions", submissionRoutes);
  app.use("/api/progress", progressRoutes);
  app.use("/api/leaderboard", leaderboardRoutes);
  
  const vite = await createViteServer({
    root: path.resolve(__dirname, "../../"),
    server: { middlewareMode: true, hmr: true },
    appType: "spa",
  });
  
  app.use(vite.middlewares);
  
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CodeLab server running on port ${PORT}`);
  });
}

startServer().catch(console.error);
