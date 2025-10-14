import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuizCard } from "@/components/QuizCard";
import { Plus, Video, FileText, HelpCircle, Save, Eye } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function CourseBuilder() {
  const [courseTitle, setCourseTitle] = useState("");
  const [courseDescription, setCourseDescription] = useState("");

  //todo: remove mock functionality
  const sampleQuestion = {
    id: "q1",
    question: "¿Cuál es el equipo de protección personal (EPP) obligatorio?",
    options: [
      "Casco, guantes y zapatos de seguridad",
      "Solo casco",
      "Chaleco reflectante únicamente",
      "No es necesario usar EPP"
    ],
    correctAnswer: 0
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Constructor de Cursos</h1>
          <p className="text-muted-foreground mt-2">
            Crea y gestiona el contenido de tus cursos
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-preview-course">
            <Eye className="h-4 w-4 mr-2" />
            Vista Previa
          </Button>
          <Button data-testid="button-save-course">
            <Save className="h-4 w-4 mr-2" />
            Guardar Curso
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Estructura del Curso</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="intro">
                  <AccordionTrigger className="text-sm">Introducción</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 p-2 rounded hover-elevate">
                        <Video className="h-4 w-4" />
                        <span>Video de bienvenida</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded hover-elevate">
                        <FileText className="h-4 w-4" />
                        <span>Material.pdf</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="module1">
                  <AccordionTrigger className="text-sm">Módulo 1</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 p-2 rounded hover-elevate">
                        <Video className="h-4 w-4" />
                        <span>Lección 1</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 rounded hover-elevate">
                        <HelpCircle className="h-4 w-4" />
                        <span>Quiz 1</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Button variant="outline" size="sm" className="w-full mt-4" data-testid="button-add-module">
                <Plus className="h-4 w-4 mr-2" />
                Agregar Módulo
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Información del Curso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título del Curso</Label>
                <Input
                  id="title"
                  placeholder="Ej: Seguridad Industrial Básica"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  data-testid="input-course-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Describe el contenido y objetivos del curso..."
                  value={courseDescription}
                  onChange={(e) => setCourseDescription(e.target.value)}
                  rows={4}
                  data-testid="input-course-description"
                />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="content" className="space-y-4">
            <TabsList>
              <TabsTrigger value="content" data-testid="tab-content">
                Contenido
              </TabsTrigger>
              <TabsTrigger value="videos" data-testid="tab-videos">
                Videos
              </TabsTrigger>
              <TabsTrigger value="materials" data-testid="tab-materials">
                Materiales
              </TabsTrigger>
              <TabsTrigger value="quiz" data-testid="tab-quiz">
                Evaluaciones
              </TabsTrigger>
            </TabsList>

            <TabsContent value="content">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Editor de Contenido</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="Escribe el contenido del módulo..."
                    rows={10}
                    data-testid="input-module-content"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="videos">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Videos del Curso</CardTitle>
                    <Button size="sm" data-testid="button-add-video">
                      <Plus className="h-4 w-4 mr-2" />
                      Agregar Video
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <Video className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground">
                      No hay videos agregados. Haz clic en "Agregar Video" para comenzar.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="materials">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Materiales PDF</CardTitle>
                    <Button size="sm" data-testid="button-upload-pdf">
                      <Plus className="h-4 w-4 mr-2" />
                      Subir PDF
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground">
                      No hay materiales cargados. Sube archivos PDF para complementar el curso.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="quiz">
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">Preguntas de Evaluación</CardTitle>
                      <Button size="sm" data-testid="button-add-question">
                        <Plus className="h-4 w-4 mr-2" />
                        Nueva Pregunta
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <QuizCard
                      question={sampleQuestion}
                      onAnswer={(isCorrect) => console.log("Answer:", isCorrect)}
                      showFeedback={true}
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
