import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GraduationCap, Users, BookOpen, Plus, Pencil, Trash2, ShieldAlert, ClipboardList, FileText } from "lucide-react";
import SeminaryGrades from "./SeminaryGrades";
import SeminaryReports from "./SeminaryReports";

const studentFormSchema = z.object({
  fullName: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("Email inválido").optional().or(z.literal("")),
  phone: z.string().optional(),
  birthDate: z.string().optional(),
  address: z.string().optional(),
  status: z.enum(["active", "graduated", "dropped", "suspended"]).default("active"),
  enrollmentDate: z.string(),
  notes: z.string().optional(),
});

const classFormSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  year: z.number().min(2024).max(2050),
  semester: z.enum(["1", "2"]),
  isActive: z.boolean().default(true),
});

const subjectFormSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  code: z.string().min(2, "Código deve ter pelo menos 2 caracteres"),
  yearLevel: z.enum(["year_1", "year_2", "year_3"]),
  workload: z.number().min(1, "Carga horária mínima de 1 hora"),
  description: z.string().optional(),
});

export default function Seminary() {
  const { toast } = useToast();
  const [studentDialogOpen, setStudentDialogOpen] = useState(false);
  const [classDialogOpen, setClassDialogOpen] = useState(false);
  const [subjectDialogOpen, setSubjectDialogOpen] = useState(false);

  const { data: currentUser } = useQuery({ queryKey: ["/api/auth/user"] });
  const { data: students, isLoading: studentsLoading } = useQuery({
    queryKey: ["/api/seminary/students"],
    enabled: !!currentUser && ['admin', 'leader', 'secretary'].includes(currentUser.role),
  });

  const { data: classes, isLoading: classesLoading } = useQuery({
    queryKey: ["/api/seminary/classes"],
    enabled: !!currentUser && ['admin', 'leader', 'secretary'].includes(currentUser.role),
  });

  const { data: subjects, isLoading: subjectsLoading } = useQuery({
    queryKey: ["/api/seminary/subjects"],
    enabled: !!currentUser && ['admin', 'leader', 'secretary'].includes(currentUser.role),
  });

  const studentForm = useForm({
    resolver: zodResolver(studentFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      birthDate: "",
      address: "",
      status: "active" as const,
      enrollmentDate: new Date().toISOString().split('T')[0],
      notes: "",
    },
  });

  const classForm = useForm({
    resolver: zodResolver(classFormSchema),
    defaultValues: {
      name: "",
      year: new Date().getFullYear(),
      semester: "1" as const,
      isActive: true,
    },
  });

  const subjectForm = useForm({
    resolver: zodResolver(subjectFormSchema),
    defaultValues: {
      name: "",
      code: "",
      yearLevel: "year_1" as const,
      workload: 40,
      description: "",
    },
  });

  const createStudentMutation = useMutation({
    mutationFn: async (data: z.infer<typeof studentFormSchema>) => {
      return await apiRequest("/api/seminary/students", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seminary/students"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({ title: "Aluno cadastrado com sucesso!" });
      setStudentDialogOpen(false);
      studentForm.reset();
    },
    onError: () => {
      toast({ title: "Erro ao cadastrar aluno", variant: "destructive" });
    },
  });

  const createClassMutation = useMutation({
    mutationFn: async (data: z.infer<typeof classFormSchema>) => {
      return await apiRequest("/api/seminary/classes", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seminary/classes"] });
      toast({ title: "Turma criada com sucesso!" });
      setClassDialogOpen(false);
      classForm.reset();
    },
    onError: () => {
      toast({ title: "Erro ao criar turma", variant: "destructive" });
    },
  });

  const createSubjectMutation = useMutation({
    mutationFn: async (data: z.infer<typeof subjectFormSchema>) => {
      return await apiRequest("/api/seminary/subjects", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seminary/subjects"] });
      toast({ title: "Disciplina criada com sucesso!" });
      setSubjectDialogOpen(false);
      subjectForm.reset();
    },
    onError: () => {
      toast({ title: "Erro ao criar disciplina", variant: "destructive" });
    },
  });

  if (!currentUser || !['admin', 'leader', 'secretary'].includes(currentUser.role)) {
    return (
      <div className="flex items-center justify-center h-64">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <ShieldAlert className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Acesso Restrito</h3>
              <p className="text-muted-foreground">
                Apenas administradores, líderes e secretários podem acessar o módulo de Seminário.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
      active: { label: "Ativo", variant: "default" },
      graduated: { label: "Formado", variant: "secondary" },
      dropped: { label: "Desistente", variant: "destructive" },
      suspended: { label: "Suspenso", variant: "outline" },
    };
    const badge = badges[status] || badges.active;
    return <Badge variant={badge.variant}>{badge.label}</Badge>;
  };

  const getYearLevelLabel = (yearLevel: string) => {
    const labels: Record<string, string> = {
      year_1: "1º Ano",
      year_2: "2º Ano",
      year_3: "3º Ano (Parceria)",
    };
    return labels[yearLevel] || yearLevel;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Seminário Teológico</h2>
          <p className="text-muted-foreground">Gestão de alunos, turmas e disciplinas</p>
        </div>
      </div>

      <Tabs defaultValue="students" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="students" data-testid="tab-students">
            <Users className="w-4 h-4 mr-2" />
            Alunos
          </TabsTrigger>
          <TabsTrigger value="classes" data-testid="tab-classes">
            <GraduationCap className="w-4 h-4 mr-2" />
            Turmas
          </TabsTrigger>
          <TabsTrigger value="subjects" data-testid="tab-subjects">
            <BookOpen className="w-4 h-4 mr-2" />
            Disciplinas
          </TabsTrigger>
          <TabsTrigger value="grades" data-testid="tab-grades">
            <ClipboardList className="w-4 h-4 mr-2" />
            Notas
          </TabsTrigger>
          <TabsTrigger value="reports" data-testid="tab-reports">
            <FileText className="w-4 h-4 mr-2" />
            Boletins
          </TabsTrigger>
        </TabsList>

        {/* Students Tab */}
        <TabsContent value="students" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={studentDialogOpen} onOpenChange={setStudentDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-student">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Aluno
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Cadastrar Novo Aluno</DialogTitle>
                </DialogHeader>
                <Form {...studentForm}>
                  <form onSubmit={studentForm.handleSubmit((data) => createStudentMutation.mutate(data))} className="space-y-4">
                    <FormField
                      control={studentForm.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome Completo *</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-student-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={studentForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input {...field} type="email" data-testid="input-student-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={studentForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Telefone</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-student-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={studentForm.control}
                        name="birthDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data de Nascimento</FormLabel>
                            <FormControl>
                              <Input {...field} type="date" data-testid="input-student-birthdate" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={studentForm.control}
                        name="enrollmentDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data de Matrícula *</FormLabel>
                            <FormControl>
                              <Input {...field} type="date" data-testid="input-student-enrollment" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={studentForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Endereço</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-student-address" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={studentForm.control}
                      name="status"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Status</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-student-status">
                                <SelectValue placeholder="Selecione o status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="active">Ativo</SelectItem>
                              <SelectItem value="graduated">Formado</SelectItem>
                              <SelectItem value="dropped">Desistente</SelectItem>
                              <SelectItem value="suspended">Suspenso</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={studentForm.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Observações</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-student-notes" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setStudentDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit" disabled={createStudentMutation.isPending} data-testid="button-submit-student">
                        {createStudentMutation.isPending ? "Salvando..." : "Salvar"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {studentsLoading ? (
              <div className="col-span-full text-center py-8">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Carregando alunos...</p>
              </div>
            ) : students?.length > 0 ? (
              students.map((student: any) => (
                <Card key={student.id} data-testid={`card-student-${student.id}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{student.fullName}</h3>
                        <p className="text-sm text-muted-foreground">{student.email || "Sem email"}</p>
                      </div>
                      {getStatusBadge(student.status)}
                    </div>
                    <div className="space-y-2 text-sm">
                      {student.phone && (
                        <p className="text-muted-foreground">📱 {student.phone}</p>
                      )}
                      <p className="text-muted-foreground">
                        📅 Matrícula: {new Date(student.enrollmentDate).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <p className="text-muted-foreground">Nenhum aluno cadastrado</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Classes Tab */}
        <TabsContent value="classes" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={classDialogOpen} onOpenChange={setClassDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-class">
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Turma
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar Nova Turma</DialogTitle>
                </DialogHeader>
                <Form {...classForm}>
                  <form onSubmit={classForm.handleSubmit((data) => createClassMutation.mutate(data))} className="space-y-4">
                    <FormField
                      control={classForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome da Turma *</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Ex: Turma A" data-testid="input-class-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={classForm.control}
                        name="year"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ano *</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                type="number" 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                data-testid="input-class-year" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={classForm.control}
                        name="semester"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Semestre *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-class-semester">
                                  <SelectValue placeholder="Selecione" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1">1º Semestre</SelectItem>
                                <SelectItem value="2">2º Semestre</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setClassDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit" disabled={createClassMutation.isPending} data-testid="button-submit-class">
                        {createClassMutation.isPending ? "Salvando..." : "Salvar"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classesLoading ? (
              <div className="col-span-full text-center py-8">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Carregando turmas...</p>
              </div>
            ) : classes?.length > 0 ? (
              classes.map((semClass: any) => (
                <Card key={semClass.id} data-testid={`card-class-${semClass.id}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{semClass.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {semClass.year} - {semClass.semester}º Semestre
                        </p>
                      </div>
                      {semClass.isActive && <Badge variant="default">Ativa</Badge>}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <p className="text-muted-foreground">Nenhuma turma criada</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Subjects Tab */}
        <TabsContent value="subjects" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={subjectDialogOpen} onOpenChange={setSubjectDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-subject">
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Disciplina
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar Nova Disciplina</DialogTitle>
                </DialogHeader>
                <Form {...subjectForm}>
                  <form onSubmit={subjectForm.handleSubmit((data) => createSubjectMutation.mutate(data))} className="space-y-4">
                    <FormField
                      control={subjectForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome da Disciplina *</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Ex: Teologia Sistemática" data-testid="input-subject-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={subjectForm.control}
                        name="code"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Código *</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Ex: TS101" data-testid="input-subject-code" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={subjectForm.control}
                        name="workload"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Carga Horária *</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                type="number" 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                data-testid="input-subject-workload" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={subjectForm.control}
                      name="yearLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ano/Nível *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-subject-year">
                                <SelectValue placeholder="Selecione" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="year_1">1º Ano</SelectItem>
                              <SelectItem value="year_2">2º Ano</SelectItem>
                              <SelectItem value="year_3">3º Ano (Parceria)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={subjectForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-subject-description" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setSubjectDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button type="submit" disabled={createSubjectMutation.isPending} data-testid="button-submit-subject">
                        {createSubjectMutation.isPending ? "Salvando..." : "Salvar"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjectsLoading ? (
              <div className="col-span-full text-center py-8">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Carregando disciplinas...</p>
              </div>
            ) : subjects?.length > 0 ? (
              subjects.map((subject: any) => (
                <Card key={subject.id} data-testid={`card-subject-${subject.id}`}>
                  <CardContent className="pt-6">
                    <div className="mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-foreground">{subject.name}</h3>
                        <Badge variant="outline">{subject.code}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{getYearLevelLabel(subject.yearLevel)}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>📚 {subject.workload}h de carga horária</p>
                      {subject.description && (
                        <p className="mt-2">{subject.description}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-8">
                <p className="text-muted-foreground">Nenhuma disciplina cadastrada</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Grades Tab */}
        <TabsContent value="grades">
          <SeminaryGrades />
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports">
          <SeminaryReports />
        </TabsContent>
      </Tabs>
    </div>
  );
}
