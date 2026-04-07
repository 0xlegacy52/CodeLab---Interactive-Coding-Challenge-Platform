import { Router } from "express";
import { db } from "../db/index.js";
import { submissions, problems, dailyActivity } from "../db/schema.js";
import { eq, and, desc, sql, count, countDistinct } from "drizzle-orm";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId!;
    
    const solvedProblems = await db.execute(sql`
      SELECT DISTINCT ON (s.problem_id) s.problem_id, p.difficulty
      FROM submissions s
      JOIN problems p ON p.id = s.problem_id
      WHERE s.user_id = ${userId} AND s.verdict = 'Accepted'
    `);
    
    const solved = solvedProblems.rows || solvedProblems;
    let easySolved = 0, mediumSolved = 0, hardSolved = 0;
    (solved as any[]).forEach(s => {
      if (s.difficulty === 'Easy') easySolved++;
      else if (s.difficulty === 'Medium') mediumSolved++;
      else if (s.difficulty === 'Hard') hardSolved++;
    });
    
    const totalCounts = await db.execute(sql`
      SELECT difficulty, COUNT(*) as count FROM problems WHERE is_published = true GROUP BY difficulty
    `);
    let totalEasy = 0, totalMedium = 0, totalHard = 0;
    ((totalCounts.rows || totalCounts) as any[]).forEach(r => {
      if (r.difficulty === 'Easy') totalEasy = parseInt(r.count);
      else if (r.difficulty === 'Medium') totalMedium = parseInt(r.count);
      else if (r.difficulty === 'Hard') totalHard = parseInt(r.count);
    });
    
    const recentSubmissions = await db.select().from(submissions)
      .where(eq(submissions.userId, userId))
      .orderBy(desc(submissions.createdAt))
      .limit(10);
    
    const activity = await db.select().from(dailyActivity)
      .where(eq(dailyActivity.userId, userId))
      .orderBy(desc(dailyActivity.date))
      .limit(365);
    
    const activityMap: Record<string, number> = {};
    (activity as any[]).forEach(a => {
      activityMap[a.date] = a.submissions;
    });
    
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      if (activityMap[dateStr]) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    
    res.json({
      totalSolved: easySolved + mediumSolved + hardSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      totalEasy,
      totalMedium,
      totalHard,
      recentSubmissions,
      streak,
      activityMap,
    });
  } catch (err) {
    console.error("Progress error:", err);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

export default router;
