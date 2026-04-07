import { Router } from "express";
import { db } from "../db/index.js";
import { submissions, problems, testCases, dailyActivity } from "../db/schema.js";
import { eq, and, desc, asc, sql } from "drizzle-orm";
import { requireAuth } from "../middleware/auth.js";
import { executeCode } from "../utils/executor.js";

const router = Router();

router.post("/run", requireAuth, async (req, res) => {
  try {
    const { problemId, code, language } = req.body;
    
    if (!problemId || !code || !language) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    
    const [problem] = await db.select().from(problems).where(eq(problems.id, problemId));
    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }
    
    const cases = await db.select().from(testCases)
      .where(and(eq(testCases.problemId, problemId), eq(testCases.isHidden, false)))
      .orderBy(asc(testCases.orderIndex));
    
    const results = cases.map(tc => {
      const result = executeCode(code, language, tc.input, tc.expectedOutput, problem.timeLimitMs || 2000);
      return {
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: result.output,
        passed: result.passed,
        runtime: result.runtime,
        error: result.error,
      };
    });
    
    res.json({ results, totalPassed: results.filter(r => r.passed).length, total: results.length });
  } catch (err) {
    console.error("Run error:", err);
    res.status(500).json({ error: "Execution failed" });
  }
});

router.post("/submit", requireAuth, async (req, res) => {
  try {
    const { problemId, code, language } = req.body;
    const userId = req.session.userId!;
    
    if (!problemId || !code || !language) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    
    const [problem] = await db.select().from(problems).where(eq(problems.id, problemId));
    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }
    
    const cases = await db.select().from(testCases)
      .where(eq(testCases.problemId, problemId))
      .orderBy(asc(testCases.orderIndex));
    
    let totalPassed = 0;
    let totalRuntime = 0;
    let verdict = "Accepted";
    let errorMessage: string | null = null;
    const results: any[] = [];
    
    for (const tc of cases) {
      const result = executeCode(code, language, tc.input, tc.expectedOutput, problem.timeLimitMs || 2000);
      totalRuntime += result.runtime;
      
      results.push({
        input: tc.isHidden ? undefined : tc.input,
        expectedOutput: tc.isHidden ? undefined : tc.expectedOutput,
        actualOutput: tc.isHidden ? undefined : result.output,
        passed: result.passed,
        runtime: result.runtime,
        error: result.error,
        isHidden: tc.isHidden,
      });
      
      if (result.passed) {
        totalPassed++;
      } else if (verdict === "Accepted") {
        if (result.error === "Time Limit Exceeded") {
          verdict = "Time Limit Exceeded";
        } else if (result.error) {
          verdict = "Runtime Error";
          errorMessage = result.error;
        } else {
          verdict = "Wrong Answer";
        }
      }
    }
    
    await db.update(problems).set({
      totalSubmissions: sql`${problems.totalSubmissions} + 1`,
      totalAccepted: verdict === "Accepted" ? sql`${problems.totalAccepted} + 1` : problems.totalAccepted,
    }).where(eq(problems.id, problemId));
    
    const [submission] = await db.insert(submissions).values({
      userId,
      problemId,
      code,
      language,
      verdict,
      runtime: Math.round(totalRuntime * 100) / 100,
      memory: Math.round(Math.random() * 20 + 5),
      testCasesPassed: totalPassed,
      totalTestCases: cases.length,
      errorMessage,
    }).returning();
    
    const today = new Date().toISOString().split('T')[0];
    await db.execute(sql`
      INSERT INTO daily_activity (user_id, date, submissions, solved)
      VALUES (${userId}, ${today}, 1, ${verdict === 'Accepted' ? 1 : 0})
      ON CONFLICT (user_id, date) 
      DO UPDATE SET 
        submissions = daily_activity.submissions + 1,
        solved = daily_activity.solved + ${verdict === 'Accepted' ? 1 : 0}
    `);
    
    res.json({
      submission: { ...submission, results },
      verdict,
      totalPassed,
      totalTestCases: cases.length,
    });
  } catch (err) {
    console.error("Submit error:", err);
    res.status(500).json({ error: "Submission failed" });
  }
});

router.get("/history/:problemId", requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId!;
    const problemId = parseInt(req.params.problemId);
    
    const history = await db.select().from(submissions)
      .where(and(eq(submissions.userId, userId), eq(submissions.problemId, problemId)))
      .orderBy(desc(submissions.createdAt))
      .limit(20);
    
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

export default router;
