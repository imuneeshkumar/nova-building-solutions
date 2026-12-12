import { Router, type IRouter } from "express";
import { db, enquiriesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { CreateEnquiryBody } from "@workspace/api-zod";
import crypto from "node:crypto";

const router: IRouter = Router();

router.get("/enquiries", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(enquiriesTable)
      .orderBy(desc(enquiriesTable.createdAt))
      .limit(50);

    res.json(
      rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list enquiries");
    res.status(500).json({ error: "Failed to load enquiries" });
  }
});

router.post("/enquiries", async (req, res) => {
  try {
    const parsed = CreateEnquiryBody.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Please fill in all required fields (name, phone, suburb, service, and project details).",
      });
      return;
    }

    const { name, phone, email, suburb, serviceNeeded, details } = parsed.data;
    const referenceCode = `NOVA-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const [created] = await db
      .insert(enquiriesTable)
      .values({
        referenceCode,
        name: name.trim(),
        phone: phone.trim(),
        email: email?.trim() ? email.trim() : null,
        suburb: suburb.trim(),
        serviceNeeded: serviceNeeded.trim(),
        details: details.trim(),
        status: "new",
      })
      .returning();

    req.log.info(
      { referenceCode: created.referenceCode, suburb: created.suburb },
      "Created quote enquiry",
    );

    res.status(201).json({
      ...created,
      createdAt: created.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create enquiry");
    res.status(500).json({ error: "Failed to submit enquiry" });
  }
});

export default router;
