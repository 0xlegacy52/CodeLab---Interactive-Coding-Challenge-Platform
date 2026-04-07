import { Router } from "express";
import { db } from "../db/index.js";
import { submissions, users, problems } from "../db/schema.js";
import { eq, sql, desc } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const result = await db.execute(sql`
      SELECT 
        u.id as user_id,
        u.username,
        COUNT(DISTINCT CASE WHEN s.verdict = 'Accepted' THEN s.problem_id END) as total_solved,
        COUNT(DISTINCT CASE WHEN s.verdict = 'Accepted' AND p.difficulty = 'Easy' THEN s.problem_id END) as easy_solved,
        COUNT(DISTINCT CASE WHEN s.verdict = 'Accepted' AND p.difficulty = 'Medium' THEN s.problem_id END) as medium_solved,
        COUNT(DISTINCT CASE WHEN s.verdict = 'Accepted' AND p.difficulty = 'Hard' THEN s.problem_id END) as hard_solved,
        COUNT(CASE WHEN s.verdict = 'Accepted' THEN 1 END) as accepted_count,
        COUNT(*) as total_submissions
      FROM users u
      LEFT JOIN submissions s ON s.user_id = u.id
      LEFT JOIN problems p ON p.id = s.problem_id
      GROUP BY u.id, u.username
      HAVING COUNT(CASE WHEN s.verdict = 'Accepted' THEN 1 END) > 0
      ORDER BY total_solved DESC, accepted_count DESC
      LIMIT 100
    `);
    
    const rows = (result.rows || result) as any[];
    const leaderboard = rows.map((r, i) => ({
      rank: i + 1,
      userId: r.user_id,
      username: r.username,
      totalSolved: parseInt(r.total_solved) || 0,
      easySolved: parseInt(r.easy_solved) || 0,
      mediumSolved: parseInt(r.medium_solved) || 0,
      hardSolved: parseInt(r.hard_solved) || 0,
      acceptanceRate: r.total_submissions > 0 
        ? Math.round((parseInt(r.accepted_count) / parseInt(r.total_submissions)) * 100)
        : 0,
    }));
    
    res.json(leaderboard);
  } catch (err) {
    console.error("Leaderboard error:", err);
    res.status(500).json({ error: "Failed to fetch leaderboard" });
  }
});

export default router;
