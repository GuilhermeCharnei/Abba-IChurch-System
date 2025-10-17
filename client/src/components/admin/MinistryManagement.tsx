import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMinistrySchema } from "@shared/schema";
import type { Ministry } from "@shared/schema";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Users, Heart, Globe, Music, Video, Image, BookOpen, Settings, X } from "lucide-react";

type FormData = z.infer<typeof insertMinistrySchema>;

const iconOptions = [
  { value: "Users", label: "Pessoas", icon: Users },
  { value: "Heart", label: "Coração", icon: Heart },
  { value: "Globe", label: "Globo", icon: Globe },
  { value: "Music", label: "Música", icon: Music },
  { value: "Video", label: "Vídeo", icon: Video },
  { value: "Image", label: "Imagem", icon: Image },
  { value: "BookOpen", label: "Livro", icon: BookOpen },
];

const defaultCategories = [
  "Educação",
  "Social", 
  "Faixa Etária",
  "Cerimônias",
  "Familiar",
  "Discipulado",
  "Liderança",
  "Arte",
  "Evangelismo",
  "Comunicação",
  "Mídia",
  "Missões",
  "Específico",
  "Acolhimento",
  "Oração"
];

export default function MinistryManagement() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editingMinistry, setEditingMinistry] = useState<Ministry | null>(null);
  const [editingCategory, setEditingCategory] = useState<{ id: string; name: string } | null>(null);
  const [newCategory, setNewCategory] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: ministries = [], isLoading } = useQuery<Ministry[]>({
    queryKey: ["/api/admin/ministries"],
  });

  const { data: categories = [] } = useQuery<{ id: string; name: string }[]>({
    queryKey: ["/api/ministry-categories"],
  });

  const categoryOptions = categories.map(c => c.name);

  const form = useForm<FormData>({
    resolver: zodResolver(insertMinistrySchema),
    defaultValues: {
      title: "",
      description: "",
      coordinator: "",
      contact: "",
      category: "",
      icon: "Users",
      isActive: true,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      await apiRequest("POST", "/api/ministries", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/ministries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/ministries"] });
      setDialogOpen(false);
      setEditingMinistry(null);
      form.reset();
      toast({
        title: "Sucesso",
        description: "Ministério criado com sucesso!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao criar ministério",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: FormData & { id: string }) => {
      const { id, ...updateData } = data;
      await apiRequest("PUT", `/api/ministries/${id}`, updateData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/ministries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/ministries"] });
      setDialogOpen(false);
      setEditingMinistry(null);
      form.reset();
      toast({
        title: "Sucesso",
        description: "Ministério atualizado com sucesso!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao atualizar ministério",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/ministries/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/ministries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/ministries"] });
      toast({
        title: "Sucesso",
        description: "Ministério removido com sucesso!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao remover ministério",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: FormData) => {
    if (editingMinistry) {
      updateMutation.mutate({ ...data, id: editingMinistry.id });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (ministry: Ministry) => {
    setEditingMinistry(ministry);
    form.reset({
      title: ministry.title,
      description: ministry.description,
      coordinator: ministry.coordinator,
      contact: ministry.contact || "",
      category: ministry.category,
      icon: ministry.icon,
      isActive: ministry.isActive,
    });
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const getIcon = (iconName: string) => {
    const iconOption = iconOptions.find(opt => opt.value === iconName);
    return iconOption ? iconOption.icon : Users;
  };

  const createCategoryMutation = useMutation({
    mutationFn: async (name: string) => {
      return await apiRequest("POST", "/api/ministry-categories", { name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ministry-categories"] });
      setNewCategory("");
      toast({
        title: "Categoria adicionada",
        description: "A categoria foi adicionada com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao adicionar categoria",
        variant: "destructive",
      });
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      return await apiRequest("PUT", `/api/ministry-categories/${id}`, { name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ministry-categories"] });
      setEditingCategory(null);
      toast({
        title: "Categoria atualizada",
        description: "A categoria foi atualizada com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao atualizar categoria",
        variant: "destructive",
      });
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/ministry-categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ministry-categories"] });
      toast({
        title: "Categoria removida",
        description: "A categoria foi removida com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao remover categoria",
        variant: "destructive",
      });
    },
  });

  const addCategory = () => {
    if (newCategory.trim()) {
      createCategoryMutation.mutate(newCategory.trim());
    }
  };

  const removeCategory = (id: string) => {
    deleteCategoryMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Gestão de Ministérios</h2>
          <p className="text-muted-foreground">
            Gerencie os ministérios da igreja
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-ministry-settings">
                <Settings className="w-4 h-4 mr-2" />
                Configurar Categorias
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Configurar Categorias</DialogTitle>
                <DialogDescription>
                  Adicione ou remova categorias personalizadas para os ministérios.
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Nova categoria"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCategory()}
                    data-testid="input-new-category"
                  />
                  <Button onClick={addCategory} data-testid="button-add-category">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="flex items-center justify-between p-2 border rounded-md"
                    >
                      {editingCategory?.id === category.id ? (
                        <Input
                          value={editingCategory.name}
                          onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              updateCategoryMutation.mutate(editingCategory);
                            }
                          }}
                          className="flex-1 mr-2"
                          autoFocus
                        />
                      ) : (
                        <span>{category.name}</span>
                      )}
                      <div className="flex gap-1">
                        {editingCategory?.id === category.id ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => updateCategoryMutation.mutate(editingCategory)}
                            disabled={updateCategoryMutation.isPending}
                          >
                            Salvar
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingCategory(category)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeCategory(category.id)}
                          data-testid={`button-remove-category-${category.name}`}
                          disabled={deleteCategoryMutation.isPending}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <DialogFooter>
                <Button onClick={() => setSettingsOpen(false)}>
                  Fechar
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setEditingMinistry(null);
                form.reset();
              }}>
                <Plus className="w-4 h-4 mr-2" />
                Novo Ministério
              </Button>
            </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <form onSubmit={form.handleSubmit(handleSubmit)}>
              <DialogHeader>
                <DialogTitle>
                  {editingMinistry ? "Editar Ministério" : "Novo Ministério"}
                </DialogTitle>
                <DialogDescription>
                  {editingMinistry 
                    ? "Edite as informações do ministério abaixo." 
                    : "Preencha as informações do novo ministério."
                  }
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título</Label>
                  <Input
                    id="title"
                    {...form.register("title")}
                    placeholder="Nome do ministério"
                  />
                  {form.formState.errors.title && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.title.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    {...form.register("description")}
                    placeholder="Descrição das atividades do ministério"
                    rows={3}
                  />
                  {form.formState.errors.description && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.description.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coordinator">Coordenador</Label>
                  <Input
                    id="coordinator"
                    {...form.register("coordinator")}
                    placeholder="Nome do coordenador"
                  />
                  {form.formState.errors.coordinator && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.coordinator.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">Contato</Label>
                  <Input
                    id="contact"
                    {...form.register("contact")}
                    placeholder="Email, telefone ou outras formas de contato"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoria</Label>
                    <Select onValueChange={(value) => form.setValue("category", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione uma categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        {categoryOptions.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="icon">Ícone</Label>
                    <Select onValueChange={(value) => form.setValue("icon", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um ícone" />
                      </SelectTrigger>
                      <SelectContent>
                        {iconOptions.map((option) => {
                          const IconComponent = option.icon;
                          return (
                            <SelectItem key={option.value} value={option.value}>
                              <div className="flex items-center gap-2">
                                <IconComponent className="w-4 h-4" />
                                {option.label}
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button 
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                >
                  {editingMinistry ? "Atualizar" : "Criar"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      <div className="grid gap-4">
        {ministries.map((ministry) => {
          const IconComponent = getIcon(ministry.icon);
          return (
            <div
              key={ministry.id}
              className={`flex items-center justify-between p-4 border rounded-lg ${
                ministry.isActive ? "bg-background" : "bg-muted opacity-60"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{ministry.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      ministry.isActive 
                        ? "bg-green-100 text-green-700" 
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      {ministry.isActive ? "Ativo" : "Inativo"}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {ministry.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>Coordenador: {ministry.coordinator}</span>
                    <span>Categoria: {ministry.category}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEdit(ministry)}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirmar exclusão</AlertDialogTitle>
                      <AlertDialogDescription>
                        Tem certeza que deseja remover o ministério "{ministry.title}"?
                        Esta ação não pode ser desfeita.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(ministry.id)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        Remover
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          );
        })}

        {ministries.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              Nenhum ministério encontrado. Crie o primeiro ministério!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}