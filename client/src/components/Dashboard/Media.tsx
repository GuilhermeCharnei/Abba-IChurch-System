import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ObjectUploader } from "@/components/ObjectUploader";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Image, Plus, Video, File, Eye, Trash2, Upload } from "lucide-react";
import type { UploadResult } from "@uppy/core";

const mediaSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().optional(),
  type: z.enum(["photo", "video", "document"]),
  isPublic: z.boolean(),
  albumId: z.string().optional(),
});

type MediaForm = z.infer<typeof mediaSchema>;

export default function Media() {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string>("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: mediaItems, isLoading } = useQuery({
    queryKey: ["/api/media"],
  });

  const createMediaMutation = useMutation({
    mutationFn: async (data: MediaForm & { mediaURL: string }) => {
      return await apiRequest("PUT", "/api/media", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/media"] });
      setUploadDialogOpen(false);
      reset();
      setUploadedFileUrl("");
      toast({
        title: "Mídia adicionada",
        description: "A mídia foi adicionada com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao adicionar mídia.",
        variant: "destructive",
      });
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<MediaForm>({
    resolver: zodResolver(mediaSchema),
    defaultValues: {
      type: "photo",
      isPublic: true,
    },
  });

  const handleGetUploadParameters = async () => {
    try {
      const response = await apiRequest("POST", "/api/objects/upload");
      const data = await response.json();
      return {
        method: "PUT" as const,
        url: data.uploadURL,
      };
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao obter URL de upload.",
        variant: "destructive",
      });
      throw error;
    }
  };

  const handleUploadComplete = (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful.length > 0) {
      const uploadedFile = result.successful[0];
      setUploadedFileUrl(uploadedFile.uploadURL as string);
      toast({
        title: "Upload concluído",
        description: "Arquivo enviado com sucesso. Preencha as informações abaixo.",
      });
    }
  };

  const onSubmit = (data: MediaForm) => {
    if (!uploadedFileUrl) {
      toast({
        title: "Erro",
        description: "Por favor, faça upload de um arquivo primeiro.",
        variant: "destructive",
      });
      return;
    }

    createMediaMutation.mutate({
      ...data,
      mediaURL: uploadedFileUrl,
    });
  };

  const getMediaIcon = (type: string) => {
    switch (type) {
      case "photo":
        return <Image className="w-5 h-5" />;
      case "video":
        return <Video className="w-5 h-5" />;
      case "document":
        return <File className="w-5 h-5" />;
      default:
        return <File className="w-5 h-5" />;
    }
  };

  const getMediaTypeLabel = (type: string) => {
    switch (type) {
      case "photo":
        return "Foto";
      case "video":
        return "Vídeo";
      case "document":
        return "Documento";
      default:
        return "Arquivo";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando mídias...</p>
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
              <Image className="w-5 h-5" />
              Gestão de Mídias
            </CardTitle>
            <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-upload-media">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Mídia
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Adicionar Nova Mídia</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="type">Tipo de Mídia</Label>
                    <Select
                      value={watch("type")}
                      onValueChange={(value: "photo" | "video" | "document") => setValue("type", value)}
                    >
                      <SelectTrigger data-testid="select-media-type">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="photo">Foto</SelectItem>
                        <SelectItem value="video">Vídeo</SelectItem>
                        <SelectItem value="document">Documento</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.type && (
                      <p className="text-sm text-destructive mt-1">{errors.type.message}</p>
                    )}
                  </div>

                  <div className="border-2 border-dashed border-border rounded-lg p-4">
                    <div className="text-center">
                      {uploadedFileUrl ? (
                        <div className="text-green-600">
                          <Upload className="w-8 h-8 mx-auto mb-2" />
                          <p className="text-sm">Arquivo enviado com sucesso!</p>
                        </div>
                      ) : (
                        <div>
                          <ObjectUploader
                            maxNumberOfFiles={1}
                            maxFileSize={50 * 1024 * 1024} // 50MB
                            onGetUploadParameters={handleGetUploadParameters}
                            onComplete={handleUploadComplete}
                          >
                            <div className="flex items-center gap-2">
                              <Upload className="w-4 h-4" />
                              Fazer Upload
                            </div>
                          </ObjectUploader>
                          <p className="text-xs text-muted-foreground mt-2">
                            Máximo 50MB - Formatos suportados: JPG, PNG, MP4, PDF, DOC
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="title">Título</Label>
                    <Input
                      id="title"
                      placeholder="Digite o título da mídia"
                      {...register("title")}
                      data-testid="input-media-title"
                    />
                    {errors.title && (
                      <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva a mídia (opcional)"
                      {...register("description")}
                      data-testid="textarea-media-description"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isPublic"
                      {...register("isPublic")}
                      className="rounded border-gray-300"
                      data-testid="checkbox-media-public"
                    />
                    <Label htmlFor="isPublic">Tornar público no site</Label>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={createMediaMutation.isPending || !uploadedFileUrl}
                      data-testid="button-save-media"
                    >
                      {createMediaMutation.isPending ? "Salvando..." : "Salvar Mídia"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setUploadDialogOpen(false);
                        reset();
                        setUploadedFileUrl("");
                      }}
                      data-testid="button-cancel-media"
                    >
                      Cancelar
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {mediaItems?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mediaItems.map((item: any) => (
                <Card key={item.id} className="border group" data-testid={`media-card-${item.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {getMediaIcon(item.type)}
                        <Badge variant="outline">{getMediaTypeLabel(item.type)}</Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.isPublic && (
                          <Badge variant="secondary" className="text-xs">Público</Badge>
                        )}
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{item.title}</h3>
                    
                    {item.description && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                        {item.description}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">
                        {new Date(item.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          size="sm"
                          variant="ghost"
                          data-testid={`button-view-${item.id}`}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          data-testid={`button-delete-${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Image className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Nenhuma mídia adicionada ainda.</p>
              <Button
                onClick={() => setUploadDialogOpen(true)}
                data-testid="button-upload-first-media"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Primeira Mídia
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
