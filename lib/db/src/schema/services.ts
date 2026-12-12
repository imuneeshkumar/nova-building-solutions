import { pgTable, serial, text, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const servicesTable = pgTable("services", {
  id: serial("id").primaryKey(),
  number: text("number").notNull(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  group: text("group").notNull(),
  summary: text("summary").notNull(),
  subServices: jsonb("sub_services").$type<string[]>().notNull(),
  imageUrl: text("image_url").notNull(),
});

export const insertServiceSchema = createInsertSchema(servicesTable).omit({
  id: true,
});
export type InsertService = z.infer<typeof insertServiceSchema>;
export type ServiceRecord = typeof servicesTable.$inferSelect;
