import { Router } from "express";
import { db } from "../db/index.js";
import { problems, testCases, submissions } from "../db/schema.js";
import { eq, desc, asc, ilike, inArray, sql, and } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { difficulty, tag, search, page = "1", limit = "20" } = req.query;
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const offset = (pageNum - 1) * limitNum;
    
    let query = db.select({
      id: problems.id,
      title: problems.title,
      slug: problems.slug,
      difficulty: problems.difficulty,
      tags: problems.tags,
      totalSubmissions: problems.totalSubmissions,
      totalAccepted: problems.totalAccepted,
    }).from(problems).where(eq(problems.isPublished, true));

    const allProblems = await query.orderBy(asc(problems.id));
    
    let filtered = allProblems;
    
    if (difficulty && difficulty !== "all") {
      filtered = filtered.filter(p => p.difficulty === difficulty);
    }
    
    if (tag) {
      filtered = filtered.filter(p => (p.tags as string[])?.includes(tag as string));
    }
    
    if (search) {
      const s = (search as string).toLowerCase();
      filtered = filtered.filter(p => p.title.toLowerCase().includes(s));
    }
    
    const total = filtered.length;
    const paged = filtered.slice(offset, offset + limitNum);
    
    const result = paged.map(p => ({
      ...p,
      acceptanceRate: p.totalSubmissions! > 0 ? Math.round((p.totalAccepted! / p.totalSubmissions!) * 100) : 0,
    }));

    let solvedSet = new Set<number>();
    if (req.session.userId) {
      const solvedProblems = await db.select({ problemId: submissions.problemId })
        .from(submissions)
        .where(and(eq(submissions.userId, req.session.userId), eq(submissions.verdict, "Accepted")));
      solvedSet = new Set(solvedProblems.map(s => s.problemId));
    }
    
    res.json({
      problems: result.map(p => ({ ...p, solved: solvedSet.has(p.id) })),
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    console.error("Error fetching problems:", err);
    res.status(500).json({ error: "Failed to fetch problems" });
  }
});

router.get("/tags", async (_req, res) => {
  try {
    const allProblems = await db.select({ tags: problems.tags }).from(problems).where(eq(problems.isPublished, true));
    const tagCounts: Record<string, number> = {};
    allProblems.forEach(p => {
      (p.tags as string[])?.forEach(tag => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
    res.json(Object.entries(tagCounts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tags" });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const [problem] = await db.select().from(problems).where(eq(problems.slug, req.params.slug));
    if (!problem) {
      return res.status(404).json({ error: "Problem not found" });
    }
    
    const cases = await db.select().from(testCases)
      .where(eq(testCases.problemId, problem.id))
      .orderBy(asc(testCases.orderIndex));
    
    const visibleCases = cases.filter(tc => !tc.isHidden);
    
    const acceptanceRate = problem.totalSubmissions! > 0 
      ? Math.round((problem.totalAccepted! / problem.totalSubmissions!) * 100) 
      : 0;
    
    let solved = false;
    if (req.session.userId) {
      const [s] = await db.select().from(submissions)
        .where(and(eq(submissions.userId, req.session.userId), eq(submissions.problemId, problem.id), eq(submissions.verdict, "Accepted")));
      solved = !!s;
    }
    
    res.json({
      ...problem,
      acceptanceRate,
      testCases: visibleCases,
      totalTestCases: cases.length,
      solved,
    });
  } catch (err) {
    console.error("Error fetching problem:", err);
    res.status(500).json({ error: "Failed to fetch problem" });
  }
});

export default router;
