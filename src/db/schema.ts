import { pgTable, serial, text, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description").notNull(),
  level: varchar("level", { length: 50 }).notNull(), // beginner, intermediate, advanced
  icon: varchar("icon", { length: 10 }).notNull(),
  color: varchar("color", { length: 50 }).notNull(),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id").notNull().references(() => courses.id),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull(),
  content: text("content").notNull(),
  codeExample: text("code_example"),
  codeLanguage: varchar("code_language", { length: 50 }),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const quizzes = pgTable("quizzes", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").notNull().references(() => lessons.id),
  question: text("question").notNull(),
  optionA: text("option_a").notNull(),
  optionB: text("option_b").notNull(),
  optionC: text("option_c").notNull(),
  optionD: text("option_d").notNull(),
  correctAnswer: varchar("correct_answer", { length: 1 }).notNull(), // a, b, c, d
  explanation: text("explanation").notNull(),
  orderIndex: integer("order_index").notNull().default(0),
});

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).notNull(),
  lessonId: integer("lesson_id").notNull().references(() => lessons.id),
  completed: boolean("completed").notNull().default(false),
  quizScore: integer("quiz_score"),
  completedAt: timestamp("completed_at").defaultNow(),
});

export const lessonVideos = pgTable("lesson_videos", {
  id: serial("id").primaryKey(),
  lessonId: integer("lesson_id").notNull().references(() => lessons.id),
  youtubeId: varchar("youtube_id", { length: 20 }).notNull(),
  title: varchar("title", { length: 500 }).notNull(),
  description: text("description"),
  duration: varchar("duration", { length: 20 }),
  language: varchar("language", { length: 5 }).notNull().default("fr"),
  orderIndex: integer("order_index").notNull().default(0),
});
