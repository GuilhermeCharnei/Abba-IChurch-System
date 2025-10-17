import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Users, Plus, Edit, ShieldAlert, Shield } from "lucide-react";

const roleInfo = {
  admin: {
    label: "Administrador",
    color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    description: "Acesso total ao sistema e configurações",
  },
  financial: {
    label: "Financeiro",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    description: "Acesso a finanças, seminários e relatórios de eventos",
  },
  secretary: {
    label: "Secretário",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    description: "Criação de membros, visão geral, seminário e ensino",
  },
  media: {
    label: "Mídia Abba",
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    description: "Eventos, ingressos, notícias e mídias (pode aprovar conteúdo)",
  },
  youth: {
    label: "Jovens Abba",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    description: "Eventos, ingressos, notícias e mídias (precisa de aprovação)",
  },
  member: {
    label: "Membro",
    color: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
    description: "Acesso básico ao sistema",
  },
};

export default function UserManagement() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "member" as keyof typeof roleInfo,
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: currentUser } = useQuery<any>({ queryKey: ["/api/user"] });
  const { data: users, isLoading } = useQuery<any[]>({
    queryKey: ["/api/users"],
    enabled: currentUser?.role === "admin",
  });

  const createUserMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/users", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setCreateDialogOpen(false);
      setFormData({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        role: "member",
      });
      toast({
        title: "Usuário criado",
        description: "O usuário foi criado com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao criar usuário.",
        variant: "destructive",
      });
    },
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: string }) => {
      return await apiRequest("PUT", `/api/users/${userId}/role`, { role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setEditDialogOpen(false);
      setSelectedUser(null);
      toast({
        title: "Cargo atualizado",
        description: "O cargo do usuário foi atualizado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao atualizar o cargo do usuário.",
        variant: "destructive",
      });
    },
  });

  // Access control
  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="flex items-center justify-center h-64">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <ShieldAlert className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Acesso Restrito</h3>
              <p className="text-muted-foreground">
                Apenas Administradores podem acessar o gerenciamento de usuários.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando usuários...</p>
        </div>
      </div>
    );
  }

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast({
        title: "Campos obrigatórios",
        description: "Email e senha são obrigatórios.",
        variant: "destructive",
      });
      return;
    }
    createUserMutation.mutate(formData);
  };

  const handleUpdateRole = (userId: string, role: string) => {
    updateRoleMutation.mutate({ userId, role });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Gerenciamento de Usuários
            </CardTitle>
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <Button onClick={() => setCreateDialogOpen(true)} data-testid="button-new-user">
                <Plus className="w-4 h-4 mr-2" />
                Novo Usuário
              </Button>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Criar Novo Usuário</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreate} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Nome</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        data-testid="input-first-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Sobrenome</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        data-testid="input-last-name"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      data-testid="input-email"
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Senha *</Label>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      data-testid="input-password"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Cargo e Permissões</Label>
                    <div className="space-y-2">
                      {Object.entries(roleInfo).map(([key, info]) => (
                        <label
                          key={key}
                          className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                        >
                          <input
                            type="radio"
                            name="role"
                            value={key}
                            checked={formData.role === key}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                            className="mt-1 mr-3"
                            data-testid={`radio-role-${key}`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{info.label}</span>
                              <Badge className={info.color}>{key}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{info.description}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCreateDialogOpen(false)}
                      data-testid="button-cancel"
                    >
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      disabled={createUserMutation.isPending}
                      data-testid="button-submit"
                    >
                      {createUserMutation.isPending ? "Criando..." : "Criar Usuário"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users?.map((user: any) => (
              <Card key={user.id} className="border" data-testid={`user-card-${user.id}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold">
                          {user.firstName} {user.lastName}
                        </h3>
                        <Badge className={roleInfo[user.role as keyof typeof roleInfo]?.color || roleInfo.member.color}>
                          {roleInfo[user.role as keyof typeof roleInfo]?.label || "Membro"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {roleInfo[user.role as keyof typeof roleInfo]?.description}
                      </p>
                    </div>
                    <Dialog
                      open={editDialogOpen && selectedUser?.id === user.id}
                      onOpenChange={(open) => {
                        setEditDialogOpen(open);
                        if (!open) setSelectedUser(null);
                      }}
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedUser(user);
                          setEditDialogOpen(true);
                        }}
                        data-testid={`button-edit-${user.id}`}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Editar Cargo
                      </Button>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Alterar Cargo</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-4">
                              Alterando cargo de: <strong>{user.firstName} {user.lastName}</strong>
                            </p>
                          </div>
                          <div className="space-y-2">
                            {Object.entries(roleInfo).map(([key, info]) => (
                              <label
                                key={key}
                                className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-accent transition-colors"
                              >
                                <input
                                  type="radio"
                                  name="editRole"
                                  value={key}
                                  defaultChecked={user.role === key}
                                  className="mt-1 mr-3"
                                  data-testid={`radio-edit-role-${key}`}
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-medium">{info.label}</span>
                                    <Badge className={info.color}>{key}</Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">{info.description}</p>
                                </div>
                              </label>
                            ))}
                          </div>
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              onClick={() => {
                                setEditDialogOpen(false);
                                setSelectedUser(null);
                              }}
                              data-testid="button-cancel-edit"
                            >
                              Cancelar
                            </Button>
                            <Button
                              onClick={() => {
                                const selected = document.querySelector('input[name="editRole"]:checked') as HTMLInputElement;
                                if (selected) {
                                  handleUpdateRole(user.id, selected.value);
                                }
                              }}
                              disabled={updateRoleMutation.isPending}
                              data-testid="button-submit-edit"
                            >
                              {updateRoleMutation.isPending ? "Atualizando..." : "Atualizar Cargo"}
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
