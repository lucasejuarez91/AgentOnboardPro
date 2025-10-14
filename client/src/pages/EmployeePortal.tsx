import { CourseCard } from "@/components/CourseCard";
import { CertificateCard } from "@/components/CertificateCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, Target, Trophy } from "lucide-react";

export default function EmployeePortal() {
  //todo: remove mock functionality
  const assignedCourses = [
    {
      id: "1",
      title: "Seguridad Industrial Básica",
      description: "Fundamentos de seguridad en el entorno laboral y normativas vigentes.",
      progress: 65,
      totalDuration: "2h 30min",
      videosCount: 8,
      materialsCount: 4,
      status: "in_progress" as const,
    },
    {
      id: "2",
      title: "Prevención de Riesgos Laborales",
      description: "Identificación y prevención de riesgos en el ambiente de trabajo.",
      progress: 0,
      totalDuration: "3h 00min",
      videosCount: 10,
      materialsCount: 5,
      status: "not_started" as const,
    },
  ];

  //todo: remove mock functionality
  const completedCourses = [
    {
      id: "3",
      title: "Gestión de Calidad ISO 9001",
      description: "Introducción a los sistemas de gestión de calidad según norma ISO 9001.",
      progress: 100,
      totalDuration: "4h 15min",
      videosCount: 12,
      materialsCount: 7,
      status: "completed" as const,
    },
  ];

  //todo: remove mock functionality
  const certificates = [
    {
      courseTitle: "Gestión de Calidad ISO 9001",
      completionDate: "15 de Marzo, 2024",
      score: 95,
      certificateId: "CERT-2024-ISO-00847",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mi Portal de Aprendizaje</h1>
        <p className="text-muted-foreground mt-2">
          Bienvenido de nuevo, continúa con tu capacitación
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cursos en Progreso
            </CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-value-in-progress">2</div>
            <p className="text-xs text-muted-foreground mt-1">Continúa aprendiendo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Horas Completadas
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-value-hours">12.5</div>
            <p className="text-xs text-muted-foreground mt-1">De capacitación</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Certificados
            </CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="stat-value-certificates">1</div>
            <p className="text-xs text-muted-foreground mt-1">Obtenidos</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Progreso General</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Completitud de Cursos</span>
              <span className="text-sm font-bold">33%</span>
            </div>
            <Progress value={33} className="h-3" />
          </div>
          <p className="text-sm text-muted-foreground">
            Has completado 1 de 3 cursos asignados. ¡Sigue así!
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="assigned" className="space-y-4">
        <TabsList>
          <TabsTrigger value="assigned" data-testid="tab-assigned-courses">
            Cursos Asignados
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed-courses">
            Completados
          </TabsTrigger>
          <TabsTrigger value="certificates" data-testid="tab-certificates">
            Certificados
          </TabsTrigger>
        </TabsList>

        <TabsContent value="assigned" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {assignedCourses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
                onStart={() => console.log("Start course:", course.id)}
                onContinue={() => console.log("Continue course:", course.id)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="certificates" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, index) => (
              <CertificateCard
                key={index}
                {...cert}
                onDownload={() => console.log("Download certificate:", cert.certificateId)}
                onShare={() => console.log("Share certificate:", cert.certificateId)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
