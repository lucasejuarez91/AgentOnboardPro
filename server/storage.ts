import {
  type User,
  type InsertUser,
  type UserCategory,
  type InsertUserCategory,
  type Course,
  type InsertCourse,
  type CourseVideo,
  type InsertCourseVideo,
  type CourseMaterial,
  type InsertCourseMaterial,
  type QuizQuestion,
  type InsertQuizQuestion,
  type CourseAssignment,
  type InsertCourseAssignment,
  type UserProgress,
  type InsertUserProgress,
  type QuizResponse,
  type InsertQuizResponse,
  type Certificate,
  type InsertCertificate,
  users,
  userCategories,
  courses,
  courseVideos,
  courseMaterials,
  quizQuestions,
  courseAssignments,
  userProgress,
  quizResponses,
  certificates,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;
  listUsers(): Promise<User[]>;

  // User Categories
  createUserCategory(category: InsertUserCategory): Promise<UserCategory>;
  getUserCategory(id: string): Promise<UserCategory | undefined>;
  listUserCategories(): Promise<UserCategory[]>;
  updateUserCategory(id: string, category: Partial<InsertUserCategory>): Promise<UserCategory | undefined>;

  // Courses
  createCourse(course: InsertCourse): Promise<Course>;
  getCourse(id: string): Promise<Course | undefined>;
  listCourses(): Promise<Course[]>;
  updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined>;
  deleteCourse(id: string): Promise<boolean>;

  // Course Videos
  createCourseVideo(video: InsertCourseVideo): Promise<CourseVideo>;
  getCourseVideos(courseId: string): Promise<CourseVideo[]>;
  deleteCourseVideo(id: string): Promise<boolean>;

  // Course Materials
  createCourseMaterial(material: InsertCourseMaterial): Promise<CourseMaterial>;
  getCourseMaterials(courseId: string): Promise<CourseMaterial[]>;
  deleteCourseMaterial(id: string): Promise<boolean>;

  // Quiz Questions
  createQuizQuestion(question: InsertQuizQuestion): Promise<QuizQuestion>;
  getQuizQuestions(courseId: string): Promise<QuizQuestion[]>;
  deleteQuizQuestion(id: string): Promise<boolean>;

  // Course Assignments
  createCourseAssignment(assignment: InsertCourseAssignment): Promise<CourseAssignment>;
  getCourseAssignments(categoryId: string): Promise<CourseAssignment[]>;
  getAssignedCourses(categoryId: string): Promise<Course[]>;

  // User Progress
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgress(userId: string, courseId: string): Promise<UserProgress | undefined>;
  getUserCourseProgress(userId: string): Promise<UserProgress[]>;
  updateUserProgress(id: string, progress: Partial<InsertUserProgress>): Promise<UserProgress | undefined>;

  // Quiz Responses
  createQuizResponse(response: InsertQuizResponse): Promise<QuizResponse>;
  getUserQuizResponses(userId: string, courseId: string): Promise<QuizResponse[]>;
  calculateCourseScore(userId: string, courseId: string): Promise<number>;

  // Certificates
  createCertificate(certificate: InsertCertificate): Promise<Certificate>;
  getUserCertificates(userId: string): Promise<Certificate[]>;
  getCertificate(certificateId: string): Promise<Certificate | undefined>;
  updateCertificate(id: string, certificate: Partial<InsertCertificate>): Promise<Certificate | undefined>;
}

export class DbStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined> {
    const result = await db.update(users).set(user).where(eq(users.id, id)).returning();
    return result[0];
  }

  async listUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  // User Categories
  async createUserCategory(category: InsertUserCategory): Promise<UserCategory> {
    const result = await db.insert(userCategories).values(category).returning();
    return result[0];
  }

  async getUserCategory(id: string): Promise<UserCategory | undefined> {
    const result = await db.select().from(userCategories).where(eq(userCategories.id, id)).limit(1);
    return result[0];
  }

  async listUserCategories(): Promise<UserCategory[]> {
    return await db.select().from(userCategories);
  }

  async updateUserCategory(id: string, category: Partial<InsertUserCategory>): Promise<UserCategory | undefined> {
    const result = await db.update(userCategories).set(category).where(eq(userCategories.id, id)).returning();
    return result[0];
  }

  // Courses
  async createCourse(course: InsertCourse): Promise<Course> {
    const result = await db.insert(courses).values(course).returning();
    return result[0];
  }

  async getCourse(id: string): Promise<Course | undefined> {
    const result = await db.select().from(courses).where(eq(courses.id, id)).limit(1);
    return result[0];
  }

  async listCourses(): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.isActive, true)).orderBy(desc(courses.createdAt));
  }

  async updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined> {
    const result = await db.update(courses)
      .set({ ...course, updatedAt: new Date() })
      .where(eq(courses.id, id))
      .returning();
    return result[0];
  }

  async deleteCourse(id: string): Promise<boolean> {
    await db.update(courses).set({ isActive: false }).where(eq(courses.id, id));
    return true;
  }

  // Course Videos
  async createCourseVideo(video: InsertCourseVideo): Promise<CourseVideo> {
    const result = await db.insert(courseVideos).values(video).returning();
    return result[0];
  }

  async getCourseVideos(courseId: string): Promise<CourseVideo[]> {
    return await db.select().from(courseVideos).where(eq(courseVideos.courseId, courseId)).orderBy(courseVideos.orderIndex);
  }

  async deleteCourseVideo(id: string): Promise<boolean> {
    await db.delete(courseVideos).where(eq(courseVideos.id, id));
    return true;
  }

  // Course Materials
  async createCourseMaterial(material: InsertCourseMaterial): Promise<CourseMaterial> {
    const result = await db.insert(courseMaterials).values(material).returning();
    return result[0];
  }

  async getCourseMaterials(courseId: string): Promise<CourseMaterial[]> {
    return await db.select().from(courseMaterials).where(eq(courseMaterials.courseId, courseId)).orderBy(courseMaterials.orderIndex);
  }

  async deleteCourseMaterial(id: string): Promise<boolean> {
    await db.delete(courseMaterials).where(eq(courseMaterials.id, id));
    return true;
  }

  // Quiz Questions
  async createQuizQuestion(question: InsertQuizQuestion): Promise<QuizQuestion> {
    const result = await db.insert(quizQuestions).values(question).returning();
    return result[0];
  }

  async getQuizQuestions(courseId: string): Promise<QuizQuestion[]> {
    return await db.select().from(quizQuestions).where(eq(quizQuestions.courseId, courseId)).orderBy(quizQuestions.orderIndex);
  }

  async deleteQuizQuestion(id: string): Promise<boolean> {
    await db.delete(quizQuestions).where(eq(quizQuestions.id, id));
    return true;
  }

  // Course Assignments
  async createCourseAssignment(assignment: InsertCourseAssignment): Promise<CourseAssignment> {
    const result = await db.insert(courseAssignments).values(assignment).returning();
    return result[0];
  }

  async getCourseAssignments(categoryId: string): Promise<CourseAssignment[]> {
    return await db.select().from(courseAssignments).where(eq(courseAssignments.categoryId, categoryId));
  }

  async getAssignedCourses(categoryId: string): Promise<Course[]> {
    const assignments = await db
      .select({ course: courses })
      .from(courseAssignments)
      .innerJoin(courses, eq(courseAssignments.courseId, courses.id))
      .where(eq(courseAssignments.categoryId, categoryId));
    return assignments.map((a: { course: Course }) => a.course);
  }

  // User Progress
  async createUserProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const result = await db.insert(userProgress).values(progress).returning();
    return result[0];
  }

  async getUserProgress(userId: string, courseId: string): Promise<UserProgress | undefined> {
    const result = await db
      .select()
      .from(userProgress)
      .where(and(eq(userProgress.userId, userId), eq(userProgress.courseId, courseId)))
      .limit(1);
    return result[0];
  }

  async getUserCourseProgress(userId: string): Promise<UserProgress[]> {
    return await db.select().from(userProgress).where(eq(userProgress.userId, userId));
  }

  async updateUserProgress(id: string, progress: Partial<InsertUserProgress>): Promise<UserProgress | undefined> {
    const result = await db.update(userProgress).set(progress).where(eq(userProgress.id, id)).returning();
    return result[0];
  }

  // Quiz Responses
  async createQuizResponse(response: InsertQuizResponse): Promise<QuizResponse> {
    const result = await db.insert(quizResponses).values(response).returning();
    return result[0];
  }

  async getUserQuizResponses(userId: string, courseId: string): Promise<QuizResponse[]> {
    return await db
      .select()
      .from(quizResponses)
      .where(and(eq(quizResponses.userId, userId), eq(quizResponses.courseId, courseId)));
  }

  async calculateCourseScore(userId: string, courseId: string): Promise<number> {
    const responses = await this.getUserQuizResponses(userId, courseId);
    if (responses.length === 0) return 0;
    
    const correctCount = responses.filter(r => r.isCorrect).length;
    return Math.round((correctCount / responses.length) * 100);
  }

  // Certificates
  async createCertificate(certificate: InsertCertificate): Promise<Certificate> {
    const result = await db.insert(certificates).values(certificate).returning();
    return result[0];
  }

  async getUserCertificates(userId: string): Promise<Certificate[]> {
    return await db.select().from(certificates).where(eq(certificates.userId, userId)).orderBy(desc(certificates.issuedAt));
  }

  async getCertificate(certificateId: string): Promise<Certificate | undefined> {
    const result = await db.select().from(certificates).where(eq(certificates.certificateId, certificateId)).limit(1);
    return result[0];
  }

  async updateCertificate(id: string, certificate: Partial<InsertCertificate>): Promise<Certificate | undefined> {
    const result = await db.update(certificates).set(certificate).where(eq(certificates.id, id)).returning();
    return result[0];
  }
}

export const storage = new DbStorage();
