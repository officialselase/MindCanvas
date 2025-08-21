import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const stories = pgTable("stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  storyText: text("story_text").array().notNull(),
  originalImageUrl: text("original_image_url").notNull(),
  characterImageUrl: text("character_image_url"),
  backgroundImageUrl: text("background_image_url"),
  interactiveElements: jsonb("interactive_elements").default([]),
  status: text("status").notNull().default("processing"), // "processing", "completed", "failed"
  createdAt: timestamp("created_at").defaultNow(),
});

export const interactiveElementSchema = z.object({
  id: z.string(),
  type: z.enum(["character", "background"]),
  x_ratio: z.number().min(0).max(1),
  y_ratio: z.number().min(0).max(1),
  animation: z.string(),
  sound: z.string().optional(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertStorySchema = createInsertSchema(stories).omit({
  id: true,
  createdAt: true,
}).extend({
  interactiveElements: z.array(interactiveElementSchema).optional(),
});

export const updateStorySchema = insertStorySchema.partial();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertStory = z.infer<typeof insertStorySchema>;
export type UpdateStory = z.infer<typeof updateStorySchema>;
export type Story = typeof stories.$inferSelect;
export type InteractiveElement = z.infer<typeof interactiveElementSchema>;
