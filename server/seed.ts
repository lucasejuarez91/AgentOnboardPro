import { storage } from "./storage";
import bcrypt from "bcrypt";

export async function seedDatabase() {
  try {
    // Crear categorías
    const adminCategory = await storage.createUserCategory({
      name: "Administradores",
      description: "Personal administrativo",
      daysToComplete: 15,
      approvalPercentage: 90,
    });

    const employeeCategory = await storage.createUserCategory({
      name: "Empleados",
      description: "Empleados de planta",
      daysToComplete: 30,
      approvalPercentage: 80,
    });

    const contractorCategory = await storage.createUserCategory({
      name: "Contratistas",
      description: "Personal contratista",
      daysToComplete: 20,
      approvalPercentage: 85,
    });

    // Crear usuarios
    const adminPassword = await bcrypt.hash("admin123", 10);
    const adminUser = await storage.createUser({
      username: "admin",
      email: "admin@nxg.com",
      password: adminPassword,
      fullName: "Administrador Principal",
      role: "admin",
      categoryId: adminCategory.id,
    });

    const employeePassword = await bcrypt.hash("empleado123", 10);
    const employeeUser = await storage.createUser({
      username: "empleado1",
      email: "empleado@nxg.com",
      password: employeePassword,
      fullName: "Juan Pérez",
      role: "employee",
      categoryId: employeeCategory.id,
    });

    // Crear cursos
    const course1 = await storage.createCourse({
      title: "Seguridad Industrial Básica",
      description: "Fundamentos de seguridad en el entorno laboral, normativas vigentes y procedimientos de emergencia.",
      totalDuration: "2h 30min",
      createdBy: adminUser.id,
    });

    const course2 = await storage.createCourse({
      title: "Gestión de Calidad ISO 9001",
      description: "Introducción a los sistemas de gestión de calidad según norma ISO 9001.",
      totalDuration: "4h 15min",
      createdBy: adminUser.id,
    });

    const course3 = await storage.createCourse({
      title: "Prevención de Riesgos Laborales",
      description: "Identificación y prevención de riesgos en el ambiente de trabajo.",
      totalDuration: "3h 00min",
      createdBy: adminUser.id,
    });

    // Agregar videos a curso 1
    await storage.createCourseVideo({
      courseId: course1.id,
      title: "Introducción a la Seguridad Industrial",
      videoUrl: "https://example.com/video1.mp4",
      duration: "15min",
      orderIndex: 0,
    });

    await storage.createCourseVideo({
      courseId: course1.id,
      title: "Equipos de Protección Personal",
      videoUrl: "https://example.com/video2.mp4",
      duration: "20min",
      orderIndex: 1,
    });

    // Agregar materiales a curso 1
    await storage.createCourseMaterial({
      courseId: course1.id,
      title: "Manual de Seguridad Industrial",
      fileUrl: "https://example.com/manual.pdf",
      fileSize: 2048000,
      orderIndex: 0,
    });

    // Agregar preguntas de quiz al curso 1
    await storage.createQuizQuestion({
      courseId: course1.id,
      question: "¿Cuál es el equipo de protección personal (EPP) obligatorio en zonas de construcción?",
      options: [
        "Casco, guantes y zapatos de seguridad",
        "Solo casco",
        "Chaleco reflectante únicamente",
        "No es necesario usar EPP"
      ],
      correctAnswer: 0,
      orderIndex: 0,
    });

    await storage.createQuizQuestion({
      courseId: course1.id,
      question: "¿Qué hacer en caso de detectar un riesgo en el área de trabajo?",
      options: [
        "Ignorarlo si no me afecta directamente",
        "Reportarlo inmediatamente al supervisor",
        "Esperar a que alguien más lo reporte",
        "Intentar solucionarlo sin avisar"
      ],
      correctAnswer: 1,
      orderIndex: 1,
    });

    await storage.createQuizQuestion({
      courseId: course1.id,
      question: "¿Con qué frecuencia se deben revisar los equipos de seguridad?",
      options: [
        "Una vez al año",
        "Solo cuando se dañan",
        "Antes de cada uso",
        "Nunca, están siempre listos"
      ],
      correctAnswer: 2,
      orderIndex: 2,
    });

    // Asignar cursos a categorías
    await storage.createCourseAssignment({
      courseId: course1.id,
      categoryId: employeeCategory.id,
      assignedBy: adminUser.id,
    });

    await storage.createCourseAssignment({
      courseId: course2.id,
      categoryId: employeeCategory.id,
      assignedBy: adminUser.id,
    });

    await storage.createCourseAssignment({
      courseId: course3.id,
      categoryId: contractorCategory.id,
      assignedBy: adminUser.id,
    });

    // Crear progreso para el empleado
    const dueDate = new Date(Date.now() + employeeCategory.daysToComplete * 24 * 60 * 60 * 1000);
    
    await storage.createUserProgress({
      userId: employeeUser.id,
      courseId: course1.id,
      status: "in_progress",
      progressPercentage: 65,
      startedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Empezó hace 7 días
      dueDate: dueDate,
      videosWatched: [],
    });

    await storage.createUserProgress({
      userId: employeeUser.id,
      courseId: course2.id,
      status: "not_started",
      progressPercentage: 0,
      dueDate: dueDate,
      videosWatched: [],
    });

    console.log("✅ Base de datos poblada con datos de ejemplo");
    console.log("\nCredenciales de acceso:");
    console.log("Admin:");
    console.log("  Email: admin@nxg.com");
    console.log("  Password: admin123");
    console.log("\nEmpleado:");
    console.log("  Email: empleado@nxg.com");
    console.log("  Password: empleado123");

  } catch (error) {
    console.error("Error al poblar la base de datos:", error);
  }
}
