import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const separationSessions = pgTable("separation_sessions", {
  id: serial("id").primaryKey(),
  sessionName: text("session_name").notNull(),
  targetMetals: text("target_metals").array().notNull(),
  currentStep: integer("current_step").notNull().default(0),
  completedSteps: text("completed_steps").array().notNull().default(sql`ARRAY[]::text[]`),
  notes: text("notes"),
  startedAt: timestamp("started_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
  isActive: boolean("is_active").notNull().default(true),
});

export const insertSeparationSessionSchema = createInsertSchema(separationSessions).omit({
  id: true,
  startedAt: true,
});

export type InsertSeparationSession = z.infer<typeof insertSeparationSessionSchema>;
export type SeparationSession = typeof separationSessions.$inferSelect;
