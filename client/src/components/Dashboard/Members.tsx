import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Users, Plus, Edit, Eye, Search } from "lucide-react";

const roleColors = {
  admin: "bg-red-100 text-red-800",
  financial: "bg-blue-100 text-blue-800",
  leader: "bg-purple-100 text-purple-800",
  media: "bg-green-100 text-green-800",
  member: "bg-gray-100 text-gray-800",
};

const roleLabels = {
  admin: "Administrador",
  financial: "Financeiro",
  leader: "Líder",
  media: "Mídia",
  member: "Membro",
};

export default function Members() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: members, isLoading } = useQuery({
    queryKey: ["/api/members"],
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
          <Button data-testid="button-new-member">
            <Plus className="w-4 h-4 mr-2" />
            Novo Membro
          </Button>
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
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="financial">Financeiro</SelectItem>
                <SelectItem value="leader">Líder</SelectItem>
                <SelectItem value="media">Mídia</SelectItem>
                <SelectItem value="member">Membro</SelectItem>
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
                        <p className="text-muted-foreground">
                          {member.joinDate ? 
                            `Membro desde ${new Date(member.joinDate).getFullYear()}` : 
                            'Data de entrada não informada'
                          }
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
                        <SelectItem value="admin">Administrador</SelectItem>
                        <SelectItem value="financial">Financeiro</SelectItem>
                        <SelectItem value="leader">Líder</SelectItem>
                        <SelectItem value="media">Mídia</SelectItem>
                        <SelectItem value="member">Membro</SelectItem>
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
    </Card>
  );
}
