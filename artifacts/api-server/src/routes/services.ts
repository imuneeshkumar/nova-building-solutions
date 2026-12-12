import { Router, type IRouter } from "express";
import { db, servicesTable } from "@workspace/db";
import { asc, eq } from "drizzle-orm";
import {
  ListServicesQueryParams,
  GetServiceBySlugParams,
} from "@workspace/api-zod";
import { ensureSeeded } from "../lib/seed";

const router: IRouter = Router();

router.get("/services", async (req, res) => {
  try {
    await ensureSeeded();
    const parsed = ListServicesQueryParams.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid group filter" });
      return;
    }

    const { group } = parsed.data;
    const rows = group
      ? await db
          .select()
          .from(servicesTable)
          .where(eq(servicesTable.group, group))
          .orderBy(asc(servicesTable.number))
      : await db
          .select()
          .from(servicesTable)
          .orderBy(asc(servicesTable.number));

    res.json(rows);
  } catch (err) {
    req.log.error({ err }, "Failed to list services");
    res.status(500).json({ error: "Failed to load services" });
  }
});

router.get("/services/:slug", async (req, res) => {
  try {
    await ensureSeeded();
    const parsed = GetServiceBySlugParams.safeParse(req.params);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid service slug" });
      return;
    }

    const [service] = await db
      .select()
      .from(servicesTable)
      .where(eq(servicesTable.slug, parsed.data.slug))
      .limit(1);

    if (!service) {
      res.status(404).json({ error: "Service not found" });
      return;
    }

    res.json(service);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch service by slug");
    res.status(500).json({ error: "Failed to load service" });
  }
});

export default router;
