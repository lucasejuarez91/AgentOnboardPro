import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertCourseSchema,
  insertCourseVideoSchema,
  insertCourseMaterialSchema,
  insertQuizQuestionSchema,
  insertUserCategorySchema,
  insertCourseAssignmentSchema,
  insertUserProgressSchema,
  insertQuizResponseSchema,
  insertCertificateSchema,
  insertUserSchema,
} from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcrypt";
import { generateCertificatePDF, formatCertificateId } from "./certificate-generator";
import { requireAuth, requireRole, requireOwnership } from "./auth-middleware";

export async function registerRoutes(app: Express): Promise<Server> {
  // ============ AUTHENTICATION ============
  app.post("/api/auth/register", requireAuth, requireRole("admin"), async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      const hashedPassword = await bcrypt.hash(data.password, 10);
      
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      res.json({ success: true, user: { ...user, password: undefined } });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ error: "Credenciales inválidas" });
      }

      // Set session
      req.session.userId = user.id;
      
      const { password: _, ...userWithoutPassword } = user;
      res.json({ success: true, user: userWithoutPassword });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Error al cerrar sesión" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", requireAuth, (req, res) => {
    res.json(req.user);
  });

  // ============ USER CATEGORIES ============
  app.post("/api/categories", requireAuth, requireRole("admin"), async (req, res) => {
    try {
      const data = insertUserCategorySchema.parse(req.body);
      const category = await storage.createUserCategory(data);
      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/categories", requireAuth, async (req, res) => {
    try {
      const categories = await storage.listUserCategories();
      res.json(categories);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/categories/:id", requireAuth, async (req, res) => {
    try {
      const category = await storage.getUserCategory(req.params.id);
      if (!category) {
        return res.status(404).json({ error: "Categoría no encontrada" });
      }
      res.json(category);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/categories/:id", requireAuth, requireRole("admin"), async (req, res) => {
    try {
      const data = insertUserCategorySchema.partial().parse(req.body);
      const category = await storage.updateUserCategory(req.params.id, data);
      if (!category) {
        return res.status(404).json({ error: "Categoría no encontrada" });
      }
      res.json(category);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // ============ COURSES ============
  app.post("/api/courses", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const data = insertCourseSchema.parse({
        ...req.body,
        createdBy: req.user!.id,
      });
      const course = await storage.createCourse(data);
      res.json(course);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/courses", requireAuth, async (req, res) => {
    try {
      const courses = await storage.listCourses();
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/courses/:id", requireAuth, async (req, res) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ error: "Curso no encontrado" });
      }
      res.json(course);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/courses/:id", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const data = insertCourseSchema.partial().parse(req.body);
      const course = await storage.updateCourse(req.params.id, data);
      if (!course) {
        return res.status(404).json({ error: "Curso no encontrado" });
      }
      res.json(course);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.delete("/api/courses/:id", requireAuth, requireRole("admin"), async (req, res) => {
    try {
      await storage.deleteCourse(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ COURSE VIDEOS ============
  app.post("/api/courses/:courseId/videos", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const data = insertCourseVideoSchema.parse({
        ...req.body,
        courseId: req.params.courseId,
      });
      const video = await storage.createCourseVideo(data);
      res.json(video);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/courses/:courseId/videos", requireAuth, async (req, res) => {
    try {
      const videos = await storage.getCourseVideos(req.params.courseId);
      res.json(videos);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/videos/:id", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      await storage.deleteCourseVideo(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ COURSE MATERIALS ============
  app.post("/api/courses/:courseId/materials", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const data = insertCourseMaterialSchema.parse({
        ...req.body,
        courseId: req.params.courseId,
      });
      const material = await storage.createCourseMaterial(data);
      res.json(material);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/courses/:courseId/materials", requireAuth, async (req, res) => {
    try {
      const materials = await storage.getCourseMaterials(req.params.courseId);
      res.json(materials);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/materials/:id", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      await storage.deleteCourseMaterial(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ QUIZ QUESTIONS ============
  app.post("/api/courses/:courseId/questions", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const data = insertQuizQuestionSchema.parse({
        ...req.body,
        courseId: req.params.courseId,
      });
      const question = await storage.createQuizQuestion(data);
      res.json(question);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/courses/:courseId/questions", requireAuth, async (req, res) => {
    try {
      const questions = await storage.getQuizQuestions(req.params.courseId);
      res.json(questions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/questions/:id", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      await storage.deleteQuizQuestion(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ COURSE ASSIGNMENTS ============
  app.post("/api/assignments", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const data = insertCourseAssignmentSchema.parse({
        ...req.body,
        assignedBy: req.user!.id,
      });
      const assignment = await storage.createCourseAssignment(data);
      
      // Crear progreso para todos los usuarios de la categoría
      const users = await storage.listUsers();
      const categoryUsers = users.filter(u => u.categoryId === data.categoryId);
      
      // Obtener la categoría para calcular la fecha de vencimiento
      const category = await storage.getUserCategory(data.categoryId);
      const dueDate = category ? new Date(Date.now() + category.daysToComplete * 24 * 60 * 60 * 1000) : null;
      
      for (const user of categoryUsers) {
        const existingProgress = await storage.getUserProgress(user.id, data.courseId);
        if (!existingProgress) {
          await storage.createUserProgress({
            userId: user.id,
            courseId: data.courseId,
            status: "not_started",
            progressPercentage: 0,
            dueDate: dueDate,
            videosWatched: [],
          });
        }
      }
      
      res.json(assignment);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/categories/:categoryId/assignments", requireAuth, async (req, res) => {
    try {
      const assignments = await storage.getCourseAssignments(req.params.categoryId);
      res.json(assignments);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/categories/:categoryId/courses", requireAuth, async (req, res) => {
    try {
      const courses = await storage.getAssignedCourses(req.params.categoryId);
      res.json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ USER PROGRESS ============
  app.post("/api/progress", requireAuth, async (req, res) => {
    try {
      const data = insertUserProgressSchema.parse({
        ...req.body,
        userId: req.user!.id,
      });
      const progress = await storage.createUserProgress(data);
      res.json(progress);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/users/:userId/progress", requireAuth, requireOwnership(), async (req, res) => {
    try {
      const progress = await storage.getUserCourseProgress(req.params.userId);
      res.json(progress);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/users/:userId/courses/:courseId/progress", requireAuth, requireOwnership(), async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.params.userId, req.params.courseId);
      if (!progress) {
        return res.status(404).json({ error: "Progreso no encontrado" });
      }
      res.json(progress);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.patch("/api/progress/:id", requireAuth, async (req, res) => {
    try {
      const data = insertUserProgressSchema.partial().parse(req.body);
      const progress = await storage.updateUserProgress(req.params.id, data);
      if (!progress) {
        return res.status(404).json({ error: "Progreso no encontrado" });
      }
      res.json(progress);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // ============ QUIZ RESPONSES ============
  app.post("/api/quiz/responses", requireAuth, async (req, res) => {
    try {
      const data = insertQuizResponseSchema.parse({
        ...req.body,
        userId: req.user!.id,
      });
      const response = await storage.createQuizResponse(data);
      
      // Verificar si el curso está completo y generar certificado si aplica
      const questions = await storage.getQuizQuestions(data.courseId);
      const responses = await storage.getUserQuizResponses(data.userId, data.courseId);
      
      if (responses.length === questions.length) {
        const score = await storage.calculateCourseScore(data.userId, data.courseId);
        
        // Obtener la categoría del usuario para verificar el porcentaje de aprobación
        const user = await storage.getUser(data.userId);
        const category = user?.categoryId ? await storage.getUserCategory(user.categoryId) : null;
        const approvalPercentage = category?.approvalPercentage || 80;
        
        if (score >= approvalPercentage) {
          // Actualizar progreso
          const progress = await storage.getUserProgress(data.userId, data.courseId);
          if (progress) {
            await storage.updateUserProgress(progress.id, {
              status: "completed",
              progressPercentage: 100,
              completedAt: new Date(),
            });
          }
          
          // Generar certificado
          const certificateId = formatCertificateId(data.courseId, data.userId);
          const certificate = await storage.createCertificate({
            userId: data.userId,
            courseId: data.courseId,
            certificateId,
            score,
          });
          
          // Generar PDF del certificado
          const course = await storage.getCourse(data.courseId);
          if (course && user) {
            const pdfUrl = await generateCertificatePDF({ certificate, user, course });
            await storage.updateCertificate(certificate.id, { pdfUrl });
          }
        }
      }
      
      res.json(response);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/users/:userId/courses/:courseId/responses", requireAuth, requireOwnership(), async (req, res) => {
    try {
      const responses = await storage.getUserQuizResponses(req.params.userId, req.params.courseId);
      res.json(responses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/users/:userId/courses/:courseId/score", requireAuth, requireOwnership(), async (req, res) => {
    try {
      const score = await storage.calculateCourseScore(req.params.userId, req.params.courseId);
      res.json({ score });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ CERTIFICATES ============
  app.get("/api/users/:userId/certificates", requireAuth, requireOwnership(), async (req, res) => {
    try {
      const certificates = await storage.getUserCertificates(req.params.userId);
      res.json(certificates);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/certificates/:certificateId", requireAuth, async (req, res) => {
    try {
      const certificate = await storage.getCertificate(req.params.certificateId);
      if (!certificate) {
        return res.status(404).json({ error: "Certificado no encontrado" });
      }
      res.json(certificate);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ USERS ============
  app.get("/api/users", requireAuth, requireRole("admin", "supervisor"), async (req, res) => {
    try {
      const users = await storage.listUsers();
      const usersWithoutPassword = users.map(u => ({ ...u, password: undefined }));
      res.json(usersWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
