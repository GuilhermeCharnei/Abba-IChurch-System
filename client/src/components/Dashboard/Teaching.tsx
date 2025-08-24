import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Plus, File, Download } from "lucide-react";

export default function Teaching() {
  const { data: teachings, isLoading } = useQuery({
    queryKey: ["/api/teachings"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando materiais de ensino...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Ensino e Discipulado
            </CardTitle>
            <Button data-testid="button-new-teaching">
              <Plus className="w-4 h-4 mr-2" />
              Novo Material
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {teachings?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teachings.map((teaching: any) => (
                <Card key={teaching.id} className="border" data-testid={`teaching-card-${teaching.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-2">{teaching.title}</h3>
                        {teaching.category && (
                          <Badge variant="outline" className="mb-2">{teaching.category}</Badge>
                        )}
                      </div>
                      {teaching.fileUrl && (
                        <File className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    
                    {teaching.description && (
                      <p className="text-sm text-muted-foreground mb-4">
                        {teaching.description}
                      </p>
                    )}
                    
                    {teaching.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {teaching.tags.map((tag: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">
                        {new Date(teaching.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                      {teaching.fileUrl && (
                        <Button size="sm" variant="outline" data-testid={`button-download-${teaching.id}`}>
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum material de ensino cadastrado ainda.</p>
              <Button className="mt-4" data-testid="button-create-first-teaching">
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Primeiro Material
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
