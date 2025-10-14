import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, TrendingUp, Users, Award, BookOpen } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, Line, LineChart } from "recharts";

export default function ReportsPage() {
  //todo: remove mock functionality
  const completionData = [
    { month: "Ene", completed: 45, inProgress: 23, notStarted: 12 },
    { month: "Feb", completed: 52, inProgress: 28, notStarted: 10 },
    { month: "Mar", completed: 61, inProgress: 19, notStarted: 8 },
    { month: "Abr", completed: 68, inProgress: 22, notStarted: 6 },
    { month: "May", completed: 74, inProgress: 18, notStarted: 5 },
    { month: "Jun", completed: 82, inProgress: 15, notStarted: 3 },
  ];

  //todo: remove mock functionality
  const enrollmentData = [
    { month: "Ene", usuarios: 2400 },
    { month: "Feb", usuarios: 2580 },
    { month: "Mar", usuarios: 2680 },
    { month: "Abr", usuarios: 2750 },
    { month: "May", usuarios: 2820 },
    { month: "Jun", usuarios: 2847 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reportes y Análisis</h1>
          <p className="text-muted-foreground mt-2">
            Visualiza estadísticas y métricas de la plataforma
          </p>
        </div>
        <Button data-testid="button-export-report">
          <Download className="h-4 w-4 mr-2" />
          Exportar Reporte
        </Button>
      </div>

      <div className="flex gap-4">
        <Select defaultValue="last-6-months">
          <SelectTrigger className="w-[200px]" data-testid="select-period">
            <SelectValue placeholder="Seleccionar período" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="last-week">Última semana</SelectItem>
            <SelectItem value="last-month">Último mes</SelectItem>
            <SelectItem value="last-3-months">Últimos 3 meses</SelectItem>
            <SelectItem value="last-6-months">Últimos 6 meses</SelectItem>
            <SelectItem value="last-year">Último año</SelectItem>
          </SelectContent>
        </Select>

        <Select defaultValue="all-courses">
          <SelectTrigger className="w-[200px]" data-testid="select-course">
            <SelectValue placeholder="Filtrar por curso" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-courses">Todos los cursos</SelectItem>
            <SelectItem value="security">Seguridad Industrial</SelectItem>
            <SelectItem value="quality">Gestión de Calidad</SelectItem>
            <SelectItem value="risks">Prevención de Riesgos</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tasa de Completitud
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-chart-3 mt-1">↑ 5% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Usuarios Activos
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-chart-3 mt-1">↑ 12% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Certificados Emitidos
            </CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,524</div>
            <p className="text-xs text-chart-3 mt-1">↑ 15% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Cursos Disponibles
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-chart-3 mt-1">↑ 8% vs mes anterior</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="completion" className="space-y-4">
        <TabsList>
          <TabsTrigger value="completion" data-testid="tab-completion">
            Completitud de Cursos
          </TabsTrigger>
          <TabsTrigger value="enrollment" data-testid="tab-enrollment">
            Inscripciones
          </TabsTrigger>
          <TabsTrigger value="performance" data-testid="tab-performance">
            Rendimiento
          </TabsTrigger>
        </TabsList>

        <TabsContent value="completion">
          <Card>
            <CardHeader>
              <CardTitle>Estado de Cursos por Mes</CardTitle>
              <CardDescription>
                Distribución de cursos completados, en progreso y no iniciados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={completionData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="month"
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="completed" fill="hsl(var(--chart-3))" name="Completados" />
                  <Bar dataKey="inProgress" fill="hsl(var(--chart-1))" name="En Progreso" />
                  <Bar dataKey="notStarted" fill="hsl(var(--chart-4))" name="No Iniciados" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="enrollment">
          <Card>
            <CardHeader>
              <CardTitle>Crecimiento de Usuarios</CardTitle>
              <CardDescription>
                Evolución del número de usuarios registrados en la plataforma
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={enrollmentData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis
                    dataKey="month"
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="usuarios"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    name="Usuarios Registrados"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Rendimiento</CardTitle>
              <CardDescription>
                Métricas de desempeño y calificaciones promedio
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Calificación Promedio</span>
                  <span className="text-2xl font-bold">92%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-chart-3" style={{ width: "92%" }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Tasa de Aprobación</span>
                  <span className="text-2xl font-bold">95%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-chart-1" style={{ width: "95%" }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Tiempo Promedio de Completitud</span>
                  <span className="text-2xl font-bold">3.2h</span>
                </div>
                <p className="text-xs text-muted-foreground">Por curso</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
