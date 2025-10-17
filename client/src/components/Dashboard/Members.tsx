import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Users, Plus, Edit, Eye, Search, Upload, UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const memberSchema = z.object({
  firstName: z.string().min(1, "Nome é obrigatório"),
  lastName: z.string().min(1, "Sobrenome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  address: z.string().optional(),
  birthDate: z.string().optional(),
});

type MemberForm = z.infer<typeof memberSchema>;

const roleColors = {
  admin: "bg-red-100 text-red-800",
  financial: "bg-blue-100 text-blue-800",
  secretary: "bg-purple-100 text-purple-800",
  leader: "bg-indigo-100 text-indigo-800",
  media: "bg-green-100 text-green-800",
  youth: "bg-yellow-100 text-yellow-800",
  member: "bg-gray-100 text-gray-800",
};

const roleLabels = {
  admin: "Administrador",
  financial: "Financeiro",
  secretary: "Secretário",
  leader: "Líder",
  media: "Mídia Abba",
  youth: "Jovens Abba",
  member: "Membro",
};

export default function Members() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: members, isLoading } = useQuery({
    queryKey: ["/api/members"],
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<MemberForm>({
    resolver: zodResolver(memberSchema),
  });

  const createMemberMutation = useMutation({
    mutationFn: async (data: MemberForm) => {
      return await apiRequest("POST", "/api/members", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
      setCreateDialogOpen(false);
      reset();
      toast({
        title: "Membro cadastrado",
        description: "O membro foi cadastrado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao cadastrar membro.",
        variant: "destructive",
      });
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: string }) => {
      return await apiRequest("PUT", `/api/members/${userId}/role`, { role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/members"] });
      toast({
        title: "Cargo atualizado",
        description: "O cargo do membro foi atualizado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao atualizar o cargo do membro.",
        variant: "destructive",
      });
    },
  });

  const filteredMembers = members?.filter((member: any) => {
    const matchesSearch = 
      member.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = selectedRole === "all" || member.role === selectedRole;
    
    return matchesSearch && matchesRole;
  });

  const onSubmit = (data: MemberForm) => {
    createMemberMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando membros...</p>
        </div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Gestão de Membros
          </CardTitle>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => setUploadDialogOpen(true)}
              data-testid="button-upload-members"
            >
              <Upload className="w-4 h-4 mr-2" />
              Importar Excel
            </Button>
            <Button 
              onClick={() => setCreateDialogOpen(true)}
              data-testid="button-new-member"
            >
              <Plus className="w-4 h-4 mr-2" />
              Novo Membro
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="search"
                placeholder="Buscar membros..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-members"
              />
            </div>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-48" data-testid="select-role-filter">
                <SelectValue placeholder="Filtrar por cargo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Cargos</SelectItem>
                {Object.entries(roleLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        {/* Members Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b">
                <th className="pb-3 font-medium">Nome</th>
                <th className="pb-3 font-medium">E-mail</th>
                <th className="pb-3 font-medium">Cargo</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Membro desde</th>
                <th className="pb-3 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredMembers?.map((member: any) => (
                <tr key={member.id} className="border-b border-border/50" data-testid={`member-row-${member.id}`}>
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground text-xs font-semibold">
                          {member.firstName?.[0]}{member.lastName?.[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {member.firstName} {member.lastName}
                        </p>
                        <p className="text-muted-foreground text-xs">
                          {member.phone || 'Sem telefone'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-foreground">{member.email}</td>
                  <td className="py-4">
                    <Select
                      value={member.role || 'member'}
                      onValueChange={(role) => updateRoleMutation.mutate({ userId: member.id, role })}
                      disabled={updateRoleMutation.isPending}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(roleLabels).map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="py-4">
                    <Badge variant={member.isActive ? "default" : "secondary"}>
                      {member.isActive ? "Ativo" : "Inativo"}
                    </Badge>
                  </td>
                  <td className="py-4 text-muted-foreground">
                    {member.joinDate ? 
                      new Date(member.joinDate).toLocaleDateString('pt-BR') : 
                      'Não informado'
                    }
                  </td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        data-testid={`button-edit-${member.id}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        data-testid={`button-view-${member.id}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredMembers?.length === 0 && (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm || selectedRole !== "all" ? 
                  "Nenhum membro encontrado com os filtros aplicados." : 
                  "Nenhum membro cadastrado ainda."
                }
              </p>
            </div>
          )}
        </div>
      </CardContent>

      {/* Create Member Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Cadastrar Novo Membro
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Nome *</Label>
                <Input
                  id="firstName"
                  {...register("firstName")}
                  data-testid="input-first-name"
                />
                {errors.firstName && (
                  <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName">Sobrenome *</Label>
                <Input
                  id="lastName"
                  {...register("lastName")}
                  data-testid="input-last-name"
                />
                {errors.lastName && (
                  <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                data-testid="input-email"
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  {...register("phone")}
                  placeholder="(00) 00000-0000"
                  data-testid="input-phone"
                />
              </div>
              <div>
                <Label htmlFor="birthDate">Data de Nascimento</Label>
                <Input
                  id="birthDate"
                  type="date"
                  {...register("birthDate")}
                  data-testid="input-birth-date"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Endereço</Label>
              <Textarea
                id="address"
                {...register("address")}
                placeholder="Rua, número, bairro, cidade..."
                data-testid="input-address"
              />
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setCreateDialogOpen(false);
                  reset();
                }}
                data-testid="button-cancel"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={createMemberMutation.isPending}
                data-testid="button-submit"
              >
                {createMemberMutation.isPending ? "Cadastrando..." : "Cadastrar Membro"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Importar Membros via Excel
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Arraste e solte o arquivo Excel aqui ou clique para selecionar
              </p>
              <Input
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                id="excel-upload"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  const formData = new FormData();
                  formData.append('file', file);

                  try {
                    const response = await fetch('/api/members/import', {
                      method: 'POST',
                      body: formData,
                      credentials: 'include',
                    });

                    const result = await response.json();

                    if (response.ok) {
                      queryClient.invalidateQueries({ queryKey: ['/api/members'] });
                      setUploadDialogOpen(false);
                      toast({
                        title: "Importação concluída",
                        description: result.message,
                      });
                      if (result.errors.length > 0) {
                        console.error('Erros durante importação:', result.errors);
                      }
                    } else {
                      toast({
                        title: "Erro",
                        description: result.message || "Erro ao importar arquivo",
                        variant: "destructive",
                      });
                    }
                  } catch (error) {
                    toast({
                      title: "Erro",
                      description: "Erro ao processar arquivo",
                      variant: "destructive",
                    });
                  }

                  e.target.value = '';
                }}
              />
              <Button
                variant="outline"
                onClick={() => document.getElementById('excel-upload')?.click()}
                data-testid="button-select-file"
              >
                Selecionar Arquivo
              </Button>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm font-medium mb-2">Formato do arquivo:</p>
              <p className="text-xs text-muted-foreground">
                O arquivo Excel deve conter as colunas: Nome, Sobrenome, Email, Telefone, Endereço, Data de Nascimento
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
