import { StatsWidget } from "@/components/StatsWidget";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, TrendingUp, Award, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function AdminDashboard() {
  //todo: remove mock functionality
  const mockCourses = [
    {
      id: "1",
      title: "Seguridad Industrial Básica",
      description: "Fundamentos de seguridad en el entorno laboral y normativas vigentes.",
      progress: 0,
      totalDuration: "2h 30min",
      videosCount: 8,
      materialsCount: 4,
      status: "not_started" as const,
    },
    {
      id: "2",
      title: "Gestión de Calidad ISO 9001",
      description: "Introducción a los sistemas de gestión de calidad según norma ISO 9001.",
      progress: 100,
      totalDuration: "4h 15min",
      videosCount: 12,
      materialsCount: 7,
      status: "completed" as const,
    },
    {
      id: "3",
      title: "Prevención de Riesgos Laborales",
      description: "Identificación y prevención de riesgos en el ambiente de trabajo.",
      progress: 45,
      totalDuration: "3h 00min",
      videosCount: 10,
      materialsCount: 5,
      status: "in_progress" as const,
    },
  ];

  //todo: remove mock functionality
  const recentActivity = [
    { user: "María González", action: "completó", course: "Seguridad Industrial", time: "Hace 2 horas" },
    { user: "Carlos Ramírez", action: "inició", course: "ISO 9001", time: "Hace 4 horas" },
    { user: "Ana Martínez", action: "obtuvo certificado", course: "Prevención de Riesgos", time: "Hace 6 horas" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Vista general de la plataforma de capacitación
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsWidget
          title="Cursos Activos"
          value="24"
          description="Disponibles en la plataforma"
          icon={BookOpen}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsWidget
          title="Usuarios Registrados"
          value="2,847"
          description="Empleados y contratistas"
          icon={Users}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsWidget
          title="Tasa de Completitud"
          value="87%"
          description="Promedio de cursos completados"
          icon={TrendingUp}
          trend={{ value: 5, isPositive: true }}
        />
        <StatsWidget
          title="Certificados Emitidos"
          value="1,524"
          description="Este mes"
          icon={Award}
          trend={{ value: 15, isPositive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Cursos Disponibles</h2>
            <div className="flex gap-2">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar cursos..."
                  className="pl-9"
                  data-testid="input-search-courses"
                />
              </div>
              <Button data-testid="button-create-course">
                <Plus className="h-4 w-4 mr-2" />
                Crear Curso
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {mockCourses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
                onStart={() => console.log("Start course:", course.id)}
                onContinue={() => console.log("Continue course:", course.id)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Actividad Reciente</h2>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Últimas Acciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex gap-3 pb-4 border-b last:border-0 last:pb-0">
                  <div className="flex-1 space-y-1">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">{activity.action}</span>{" "}
                      <span className="font-medium">{activity.course}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
