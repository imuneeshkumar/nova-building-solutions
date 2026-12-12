import { pgTable, serial, text, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const projectsTable = pgTable("projects", {
  id: serial("id").primaryKey(),
  number: text("number").notNull(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  suburb: text("suburb").notNull(),
  category: text("category").notNull(),
  excerpt: text("excerpt").notNull(),
  body: text("body").notNull(),
  tradesUsed: jsonb("trades_used").$type<string[]>().notNull(),
  duration: text("duration").notNull(),
  completedAt: text("completed_at").notNull(),
  imageUrl: text("image_url").notNull(),
  featured: boolean("featured").notNull().default(false),
});

export const insertProjectSchema = createInsertSchema(projectsTable).omit({
  id: true,
});
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type ProjectRecord = typeof projectsTable.$inferSelect;
