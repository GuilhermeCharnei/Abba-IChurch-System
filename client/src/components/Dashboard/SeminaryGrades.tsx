import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GraduationCap, Plus, CheckCircle, XCircle, Calendar } from "lucide-react";

const gradeFormSchema = z.object({
  enrollmentId: z.string(),
  bimester: z.enum(["bim_1", "bim_2", "bim_3", "bim_4"]),
  grade: z.string().refine((val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num >= 0 && num <= 10;
  }, "Nota deve ser entre 0 e 10"),
  comments: z.string().optional(),
});

const enrollmentFormSchema = z.object({
  studentId: z.string().min(1, "Selecione um aluno"),
  subjectId: z.string().min(1, "Selecione uma disciplina"),
  classId: z.string().min(1, "Selecione uma turma"),
  year: z.number().min(2024).max(2050),
});

export default function SeminaryGrades() {
  const { toast } = useToast();
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [gradeDialogOpen, setGradeDialogOpen] = useState(false);
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);

  const { data: students } = useQuery({ queryKey: ["/api/seminary/students"] });
  const { data: subjects } = useQuery({ queryKey: ["/api/seminary/subjects"] });
  const { data: classes } = useQuery({ queryKey: ["/api/seminary/classes"] });

  const { data: enrollments, isLoading: enrollmentsLoading } = useQuery({
    queryKey: ["/api/seminary/enrollments/student", selectedStudent],
    queryFn: async () => {
      if (!selectedStudent) return [];
      const res = await fetch(`/api/seminary/enrollments/student/${selectedStudent}`);
      if (!res.ok) throw new Error("Failed to fetch enrollments");
      return res.json();
    },
    enabled: !!selectedStudent,
  });

  const gradeForm = useForm({
    resolver: zodResolver(gradeFormSchema),
    defaultValues: {
      enrollmentId: "",
      bimester: "bim_1" as const,
      grade: "",
      comments: "",
    },
  });

  const enrollForm = useForm({
    resolver: zodResolver(enrollmentFormSchema),
    defaultValues: {
      studentId: "",
      subjectId: "",
      classId: "",
      year: new Date().getFullYear(),
    },
  });

  const createGradeMutation = useMutation({
    mutationFn: async (data: z.infer<typeof gradeFormSchema>) => {
      return await apiRequest("/api/seminary/grades", "POST", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seminary/grades"] });
      toast({ title: "Nota lançada com sucesso!" });
      setGradeDialogOpen(false);
      gradeForm.reset();
    },
    onError: () => {
      toast({ title: "Erro ao lançar nota", variant: "destructive" });
    },
  });

  const createEnrollmentMutation = useMutation({
    mutationFn: async (data: z.infer<typeof enrollmentFormSchema>) => {
      return await apiRequest("/api/seminary/enrollments", "POST", data);
    },
    onSuccess: (_, variables) => {
      // Invalidate the correct query key with studentId
      queryClient.invalidateQueries({ queryKey: ["/api/seminary/enrollments/student", variables.studentId] });
      queryClient.invalidateQueries({ queryKey: ["/api/seminary/enrollments/student", selectedStudent] });
      toast({ title: "Matrícula realizada com sucesso!" });
      setEnrollDialogOpen(false);
      enrollForm.reset();
    },
    onError: () => {
      toast({ title: "Erro ao realizar matrícula", variant: "destructive" });
    },
  });

  const getSubjectName = (subjectId: string) => {
    return subjects?.find((s: any) => s.id === subjectId)?.name || "Disciplina não encontrada";
  };

  const getClassName = (classId: string) => {
    return classes?.find((c: any) => c.id === classId)?.name || "Turma não encontrada";
  };

  const getBimesterLabel = (bimester: string) => {
    const labels: Record<string, string> = {
      bim_1: "1º Bimestre",
      bim_2: "2º Bimestre",
      bim_3: "3º Bimestre",
      bim_4: "4º Bimestre",
    };
    return labels[bimester] || bimester;
  };

  const calculateAverage = (grades: any[]) => {
    if (grades.length === 0) return 0;
    const sum = grades.reduce((acc, g) => acc + parseFloat(g.grade || "0"), 0);
    return (sum / grades.length).toFixed(2);
  };

  const selectedStudentData = students?.find((s: any) => s.id === selectedStudent);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Notas e Presenças</h2>
          <p className="text-muted-foreground">Sistema de avaliação bimestral</p>
        </div>
        <Dialog open={enrollDialogOpen} onOpenChange={setEnrollDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-new-enrollment">
              <Plus className="w-4 h-4 mr-2" />
              Nova Matrícula
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Matricular Aluno em Disciplina</DialogTitle>
            </DialogHeader>
            <Form {...enrollForm}>
              <form onSubmit={enrollForm.handleSubmit((data) => createEnrollmentMutation.mutate(data))} className="space-y-4">
                <FormField
                  control={enrollForm.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Aluno *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-enroll-student">
                            <SelectValue placeholder="Selecione o aluno" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {students?.filter((s: any) => s.status === 'active').map((student: any) => (
                            <SelectItem key={student.id} value={student.id}>
                              {student.fullName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={enrollForm.control}
                  name="subjectId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Disciplina *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-enroll-subject">
                            <SelectValue placeholder="Selecione a disciplina" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {subjects?.map((subject: any) => (
                            <SelectItem key={subject.id} value={subject.id}>
                              {subject.name} ({subject.code})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={enrollForm.control}
                  name="classId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Turma *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-enroll-class">
                            <SelectValue placeholder="Selecione a turma" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {classes?.filter((c: any) => c.isActive).map((semClass: any) => (
                            <SelectItem key={semClass.id} value={semClass.id}>
                              {semClass.name} - {semClass.year}/{semClass.semester}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={enrollForm.control}
                  name="year"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ano *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="number" 
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                          data-testid="input-enroll-year" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setEnrollDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={createEnrollmentMutation.isPending} data-testid="button-submit-enrollment">
                    {createEnrollmentMutation.isPending ? "Salvando..." : "Matricular"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Selecionar Aluno</CardTitle>
        </CardHeader>
        <CardContent>
          <Select onValueChange={setSelectedStudent} value={selectedStudent}>
            <SelectTrigger className="w-full" data-testid="select-student-grades">
              <SelectValue placeholder="Selecione um aluno para visualizar notas" />
            </SelectTrigger>
            <SelectContent>
              {students?.filter((s: any) => s.status === 'active').map((student: any) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.fullName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedStudent && selectedStudentData && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{selectedStudentData.fullName}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Matrícula: {new Date(selectedStudentData.enrollmentDate).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <Dialog open={gradeDialogOpen} onOpenChange={setGradeDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" data-testid="button-add-grade">
                    <Plus className="w-4 h-4 mr-2" />
                    Lançar Nota
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Lançar Nota Bimestral</DialogTitle>
                  </DialogHeader>
                  <Form {...gradeForm}>
                    <form onSubmit={gradeForm.handleSubmit((data) => createGradeMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={gradeForm.control}
                        name="enrollmentId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Matrícula/Disciplina *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-grade-enrollment">
                                  <SelectValue placeholder="Selecione a matrícula" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {enrollments?.map((enrollment: any) => (
                                  <SelectItem key={enrollment.id} value={enrollment.id}>
                                    {getSubjectName(enrollment.subjectId)} - {getClassName(enrollment.classId)}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={gradeForm.control}
                        name="bimester"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bimestre *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-grade-bimester">
                                  <SelectValue placeholder="Selecione o bimestre" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="bim_1">1º Bimestre</SelectItem>
                                <SelectItem value="bim_2">2º Bimestre</SelectItem>
                                <SelectItem value="bim_3">3º Bimestre</SelectItem>
                                <SelectItem value="bim_4">4º Bimestre</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={gradeForm.control}
                        name="grade"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nota (0-10) *</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                type="number" 
                                step="0.1" 
                                min="0" 
                                max="10" 
                                placeholder="Ex: 8.5"
                                data-testid="input-grade-value" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={gradeForm.control}
                        name="comments"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Observações</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-grade-comments" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setGradeDialogOpen(false)}>
                          Cancelar
                        </Button>
                        <Button type="submit" disabled={createGradeMutation.isPending} data-testid="button-submit-grade">
                          {createGradeMutation.isPending ? "Salvando..." : "Salvar"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {enrollmentsLoading ? (
              <div className="text-center py-8">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Carregando disciplinas...</p>
              </div>
            ) : enrollments?.length > 0 ? (
              <div className="space-y-4">
                {enrollments.map((enrollment: any) => (
                  <EnrollmentCard 
                    key={enrollment.id} 
                    enrollment={enrollment}
                    subjectName={getSubjectName(enrollment.subjectId)}
                    className={getClassName(enrollment.classId)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <GraduationCap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Nenhuma disciplina matriculada</p>
                <p className="text-sm text-muted-foreground">Clique em "Nova Matrícula" para matricular o aluno</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function EnrollmentCard({ enrollment, subjectName, className }: { enrollment: any; subjectName: string; className: string }) {
  const { data: grades } = useQuery({
    queryKey: ["/api/seminary/grades/enrollment", enrollment.id],
    queryFn: async () => {
      const res = await fetch(`/api/seminary/grades/enrollment/${enrollment.id}`);
      if (!res.ok) return [];
      return res.json();
    },
  });

  const getBimesterLabel = (bimester: string) => {
    const labels: Record<string, string> = {
      bim_1: "1º Bim",
      bim_2: "2º Bim",
      bim_3: "3º Bim",
      bim_4: "4º Bim",
    };
    return labels[bimester] || bimester;
  };

  const calculateAverage = () => {
    if (!grades || grades.length === 0) return 0;
    const sum = grades.reduce((acc: number, g: any) => acc + parseFloat(g.grade || "0"), 0);
    return (sum / grades.length).toFixed(2);
  };

  const average = parseFloat(calculateAverage());
  const isPassing = average >= 7.0;

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{subjectName}</h3>
            <p className="text-sm text-muted-foreground">{className} - {enrollment.year}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground">{average.toFixed(1)}</span>
              {isPassing ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
            </div>
            <Badge variant={isPassing ? "default" : "destructive"} className="mt-1">
              {isPassing ? "Aprovado" : "Reprovado"}
            </Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          {["bim_1", "bim_2", "bim_3", "bim_4"].map((bimester) => {
            const grade = grades?.find((g: any) => g.bimester === bimester);
            return (
              <div key={bimester} className="text-center p-2 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground">{getBimesterLabel(bimester)}</p>
                <p className="text-lg font-semibold text-foreground">
                  {grade ? parseFloat(grade.grade).toFixed(1) : "-"}
                </p>
              </div>
            );
          })}
        </div>

        {grades && grades.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Média mínima para aprovação: <span className="font-semibold">7.0</span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
