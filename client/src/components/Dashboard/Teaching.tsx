import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Plus, File, Download, Edit, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import type { Teaching } from "@shared/schema";

const teachingSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().optional(),
  category: z.string().optional(),
  fileUrl: z.string().url("URL inválida").optional().or(z.literal('')),
  thumbnailUrl: z.string().url("URL inválida").optional().or(z.literal('')),
  tags: z.string().optional(), // Will be split into array
});

type TeachingFormData = z.infer<typeof teachingSchema>;

export default function Teaching() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTeaching, setEditingTeaching] = useState<Teaching | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<TeachingFormData>({
    resolver: zodResolver(teachingSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      fileUrl: "",
      thumbnailUrl: "",
      tags: "",
    },
  });

  const { data: teachings, isLoading } = useQuery<Teaching[]>({
    queryKey: ["/api/teachings"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/teachings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to create teaching');
      }
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Material criado com sucesso!",
        description: "O material de ensino foi adicionado.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/teachings"] });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao criar material",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await fetch(`/api/teachings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to update teaching');
      }
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Material atualizado!",
        description: "As alterações foram salvas.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/teachings"] });
      setIsDialogOpen(false);
      setEditingTeaching(null);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao atualizar material",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/teachings/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Failed to delete teaching' }));
        throw new Error(error.message || 'Failed to delete teaching');
      }
      // Handle both JSON and empty (204) responses
      if (res.status === 204 || res.headers.get('content-length') === '0') {
        return null;
      }
      return await res.json().catch(() => null);
    },
    onSuccess: () => {
      toast({
        title: "Material removido",
        description: "O material foi excluído com sucesso.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/teachings"] });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao remover material",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: TeachingFormData) => {
    const transformedData = {
      ...data,
      fileUrl: data.fileUrl || undefined,
      thumbnailUrl: data.thumbnailUrl || undefined,
      category: data.category || undefined,
      description: data.description || undefined,
      tags: data.tags ? data.tags.split(',').map(t => t.trim()).filter(Boolean) : undefined,
    };

    if (editingTeaching) {
      updateMutation.mutate({ id: editingTeaching.id, data: transformedData });
    } else {
      createMutation.mutate(transformedData);
    }
  };

  const openEditDialog = (teaching: Teaching) => {
    setEditingTeaching(teaching);
    form.reset({
      title: teaching.title,
      description: teaching.description || "",
      category: teaching.category || "",
      fileUrl: teaching.fileUrl || "",
      thumbnailUrl: teaching.thumbnailUrl || "",
      tags: teaching.tags?.join(', ') || "",
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingTeaching(null);
    form.reset();
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Tem certeza que deseja remover este material?")) {
      deleteMutation.mutate(id);
    }
  };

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
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openCreateDialog} data-testid="button-new-teaching">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Material
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>
                    {editingTeaching ? "Editar Material" : "Novo Material"}
                  </DialogTitle>
                </DialogHeader>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Título</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Título do material..."
                              data-testid="input-teaching-title"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição (Opcional)</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Descrição do material..."
                              className="min-h-24"
                              data-testid="textarea-teaching-description"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Categoria (Opcional)</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-teaching-category">
                                <SelectValue placeholder="Selecione uma categoria" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="cells">Células</SelectItem>
                              <SelectItem value="children">Infantil</SelectItem>
                              <SelectItem value="youth">Jovens</SelectItem>
                              <SelectItem value="adults">Adultos</SelectItem>
                              <SelectItem value="leadership">Liderança</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="fileUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>URL do Arquivo (Opcional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://exemplo.com/material.pdf"
                              data-testid="input-teaching-file"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="thumbnailUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>URL da Miniatura (Opcional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://exemplo.com/imagem.jpg"
                              data-testid="input-teaching-thumbnail"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="tags"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tags (Opcional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Separadas por vírgula: ensino, discipulado, célula"
                              data-testid="input-teaching-tags"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end space-x-2 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsDialogOpen(false)}
                        data-testid="button-cancel-teaching"
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="submit"
                        disabled={createMutation.isPending || updateMutation.isPending}
                        data-testid="button-save-teaching"
                      >
                        {createMutation.isPending || updateMutation.isPending
                          ? "Salvando..."
                          : editingTeaching
                          ? "Atualizar"
                          : "Criar Material"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {teachings?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teachings.map((teaching: Teaching) => (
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
                    
                    {teaching.tags?.length && (teaching.tags.length > 0) && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {teaching.tags.map((tag: string, index: number) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between gap-2 border-t pt-4">
                      <div className="text-xs text-muted-foreground">
                        {new Date(teaching.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="flex gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => openEditDialog(teaching)}
                          data-testid={`button-edit-teaching-${teaching.id}`}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        {teaching.fileUrl && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => window.open(teaching.fileUrl!, '_blank')}
                            data-testid={`button-download-${teaching.id}`}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(teaching.id)}
                          data-testid={`button-delete-teaching-${teaching.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum material de ensino cadastrado ainda.</p>
              <Button className="mt-4" onClick={openCreateDialog} data-testid="button-create-first-teaching">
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
