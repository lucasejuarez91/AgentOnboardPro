import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, real, json, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum("user_role", ["admin", "supervisor", "employee"]);
export const courseStatusEnum = pgEnum("course_status", ["not_started", "in_progress", "completed"]);

// Usuarios del sistema
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  role: userRoleEnum("role").notNull().default("employee"),
  categoryId: varchar("category_id"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Categorías de usuarios (ej: contratistas, empleados planta, supervisores)
export const userCategories = pgTable("user_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  daysToComplete: integer("days_to_complete").notNull().default(30),
  approvalPercentage: integer("approval_percentage").notNull().default(80),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Cursos
export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  totalDuration: text("total_duration"),
  isActive: boolean("is_active").notNull().default(true),
  createdBy: varchar("created_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Videos de cursos
export const courseVideos = pgTable("course_videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  courseId: varchar("course_id").notNull(),
  title: text("title").notNull(),
  videoUrl: text("video_url").notNull(),
  duration: text("duration"),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Materiales PDF
export const courseMaterials = pgTable("course_materials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  courseId: varchar("course_id").notNull(),
  title: text("title").notNull(),
  fileUrl: text("file_url").notNull(),
  fileSize: integer("file_size"),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Preguntas de quiz
export const quizQuestions = pgTable("quiz_questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  courseId: varchar("course_id").notNull(),
  question: text("question").notNull(),
  options: json("options").$type<string[]>().notNull(),
  correctAnswer: integer("correct_answer").notNull(),
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Asignación de cursos a categorías
export const courseAssignments = pgTable("course_assignments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  courseId: varchar("course_id").notNull(),
  categoryId: varchar("category_id").notNull(),
  assignedBy: varchar("assigned_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Progreso de usuarios en cursos
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  courseId: varchar("course_id").notNull(),
  status: courseStatusEnum("status").notNull().default("not_started"),
  progressPercentage: integer("progress_percentage").notNull().default(0),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  dueDate: timestamp("due_date"),
  videosWatched: json("videos_watched").$type<string[]>().default(sql`'[]'::json`),
});

// Respuestas a preguntas de quiz
export const quizResponses = pgTable("quiz_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  questionId: varchar("question_id").notNull(),
  courseId: varchar("course_id").notNull(),
  selectedAnswer: integer("selected_answer").notNull(),
  isCorrect: boolean("is_correct").notNull(),
  answeredAt: timestamp("answered_at").notNull().defaultNow(),
});

// Certificados generados
export const certificates = pgTable("certificates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  courseId: varchar("course_id").notNull(),
  certificateId: text("certificate_id").notNull().unique(),
  score: integer("score").notNull(),
  pdfUrl: text("pdf_url"),
  issuedAt: timestamp("issued_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
  fullName: true,
  role: true,
  categoryId: true,
});

export const insertUserCategorySchema = createInsertSchema(userCategories).pick({
  name: true,
  description: true,
  daysToComplete: true,
  approvalPercentage: true,
});

export const insertCourseSchema = createInsertSchema(courses).pick({
  title: true,
  description: true,
  thumbnailUrl: true,
  totalDuration: true,
  createdBy: true,
});

export const insertCourseVideoSchema = createInsertSchema(courseVideos).pick({
  courseId: true,
  title: true,
  videoUrl: true,
  duration: true,
  orderIndex: true,
});

export const insertCourseMaterialSchema = createInsertSchema(courseMaterials).pick({
  courseId: true,
  title: true,
  fileUrl: true,
  fileSize: true,
  orderIndex: true,
});

export const insertQuizQuestionSchema = createInsertSchema(quizQuestions).pick({
  courseId: true,
  question: true,
  options: true,
  correctAnswer: true,
  orderIndex: true,
});

export const insertCourseAssignmentSchema = createInsertSchema(courseAssignments).pick({
  courseId: true,
  categoryId: true,
  assignedBy: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).pick({
  userId: true,
  courseId: true,
  status: true,
  progressPercentage: true,
  startedAt: true,
  completedAt: true,
  dueDate: true,
  videosWatched: true,
});

export const insertQuizResponseSchema = createInsertSchema(quizResponses).pick({
  userId: true,
  questionId: true,
  courseId: true,
  selectedAnswer: true,
  isCorrect: true,
});

export const insertCertificateSchema = createInsertSchema(certificates).pick({
  userId: true,
  courseId: true,
  certificateId: true,
  score: true,
  pdfUrl: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type UserCategory = typeof userCategories.$inferSelect;
export type InsertUserCategory = z.infer<typeof insertUserCategorySchema>;

export type Course = typeof courses.$inferSelect;
export type InsertCourse = z.infer<typeof insertCourseSchema>;

export type CourseVideo = typeof courseVideos.$inferSelect;
export type InsertCourseVideo = z.infer<typeof insertCourseVideoSchema>;

export type CourseMaterial = typeof courseMaterials.$inferSelect;
export type InsertCourseMaterial = z.infer<typeof insertCourseMaterialSchema>;

export type QuizQuestion = typeof quizQuestions.$inferSelect;
export type InsertQuizQuestion = z.infer<typeof insertQuizQuestionSchema>;

export type CourseAssignment = typeof courseAssignments.$inferSelect;
export type InsertCourseAssignment = z.infer<typeof insertCourseAssignmentSchema>;

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;

export type QuizResponse = typeof quizResponses.$inferSelect;
export type InsertQuizResponse = z.infer<typeof insertQuizResponseSchema>;

export type Certificate = typeof certificates.$inferSelect;
export type InsertCertificate = z.infer<typeof insertCertificateSchema>;
