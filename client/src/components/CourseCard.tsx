import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, PlayCircle, CheckCircle2, FileText } from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  progress: number;
  totalDuration: string;
  videosCount: number;
  materialsCount: number;
  status: "not_started" | "in_progress" | "completed";
  thumbnail?: string;
  onStart?: () => void;
  onContinue?: () => void;
}

export function CourseCard({
  title,
  description,
  progress,
  totalDuration,
  videosCount,
  materialsCount,
  status,
  thumbnail,
  onStart,
  onContinue,
}: CourseCardProps) {
  const statusConfig = {
    not_started: { label: "No iniciado", variant: "secondary" as const },
    in_progress: { label: "En progreso", variant: "default" as const },
    completed: { label: "Completado", variant: "outline" as const },
  };

  return (
    <Card className="hover-elevate transition-all duration-200">
      <CardHeader className="space-y-4 pb-4">
        {thumbnail && (
          <div className="aspect-video rounded-md bg-muted overflow-hidden">
            <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-lg leading-tight">{title}</h3>
            <Badge variant={statusConfig[status].variant} className="shrink-0">
              {statusConfig[status].label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4 pb-4">
        {status !== "not_started" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progreso</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{totalDuration}</span>
          </div>
          <div className="flex items-center gap-1">
            <PlayCircle className="h-4 w-4" />
            <span>{videosCount} videos</span>
          </div>
          <div className="flex items-center gap-1">
            <FileText className="h-4 w-4" />
            <span>{materialsCount} PDFs</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        {status === "completed" ? (
          <Button variant="outline" className="w-full" data-testid="button-review-course">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Revisar curso
          </Button>
        ) : status === "in_progress" ? (
          <Button 
            className="w-full" 
            onClick={onContinue}
            data-testid="button-continue-course"
          >
            Continuar
          </Button>
        ) : (
          <Button 
            variant="default" 
            className="w-full"
            onClick={onStart}
            data-testid="button-start-course"
          >
            Comenzar curso
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
