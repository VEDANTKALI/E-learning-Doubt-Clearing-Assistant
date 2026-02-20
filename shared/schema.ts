import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const doubts = pgTable("doubts", {
  id: serial("id").primaryKey(),
  course: text("course").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  answer: text("answer"),
  isResolved: boolean("is_resolved").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDoubtSchema = createInsertSchema(doubts).pick({
  course: true,
  title: true,
  description: true,
});

export type Doubt = typeof doubts.$inferSelect;
export type InsertDoubt = z.infer<typeof insertDoubtSchema>;
