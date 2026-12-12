import { Router, type IRouter } from "express";
import { db, projectsTable } from "@workspace/db";
import { asc, eq } from "drizzle-orm";
import {
  ListProjectsQueryParams,
  GetProjectBySlugParams,
} from "@workspace/api-zod";
import { ensureSeeded } from "../lib/seed";

const router: IRouter = Router();

router.get("/projects", async (req, res) => {
  try {
    await ensureSeeded();
    const parsed = ListProjectsQueryParams.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid trade filter" });
      return;
    }

    const rows = await db
      .select()
      .from(projectsTable)
      .orderBy(asc(projectsTable.number));

    const tradeFilter = parsed.data.trade?.trim().toLowerCase();
    const filtered = tradeFilter
      ? rows.filter((row) =>
          row.tradesUsed.some((t) => t.toLowerCase() === tradeFilter),
        )
      : rows;

    res.json(filtered);
  } catch (err) {
    req.log.error({ err }, "Failed to list projects");
    res.status(500).json({ error: "Failed to load project blog posts" });
  }
});

router.get("/projects/:slug", async (req, res) => {
  try {
    await ensureSeeded();
    const parsed = GetProjectBySlugParams.safeParse(req.params);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid project slug" });
      return;
    }

    const [project] = await db
      .select()
      .from(projectsTable)
      .where(eq(projectsTable.slug, parsed.data.slug))
      .limit(1);

    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json(project);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch project by slug");
    res.status(500).json({ error: "Failed to load project" });
  }
});

export default router;
