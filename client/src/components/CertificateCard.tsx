import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Download, Share2, Calendar } from "lucide-react";

interface CertificateCardProps {
  courseTitle: string;
  completionDate: string;
  score: number;
  certificateId: string;
  onDownload?: () => void;
  onShare?: () => void;
}

export function CertificateCard({
  courseTitle,
  completionDate,
  score,
  certificateId,
  onDownload,
  onShare,
}: CertificateCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-200">
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary/10">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="font-semibold text-lg leading-tight">{courseTitle}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Completado: {completionDate}</span>
            </div>
          </div>
          <Badge variant="default" className="shrink-0">
            {score}% aprobado
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="pb-4">
        <div className="p-4 rounded-md bg-muted/50 border border-border">
          <p className="text-xs text-muted-foreground mb-1">ID de Certificado</p>
          <p className="font-mono text-sm" data-testid="text-certificate-id">{certificateId}</p>
        </div>
      </CardContent>
      
      <CardFooter className="flex gap-2">
        <Button
          variant="default"
          className="flex-1"
          onClick={onDownload}
          data-testid="button-download-certificate"
        >
          <Download className="h-4 w-4 mr-2" />
          Descargar PDF
        </Button>
        <Button
          variant="outline"
          onClick={onShare}
          data-testid="button-share-certificate"
        >
          <Share2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
