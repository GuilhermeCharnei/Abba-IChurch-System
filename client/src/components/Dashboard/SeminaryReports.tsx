import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Award, FileText, Download, CheckCircle, XCircle, Calendar } from "lucide-react";

export default function SeminaryReports() {
  const { toast } = useToast();
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>(new Date().getFullYear().toString());

  const { data: students } = useQuery({ queryKey: ["/api/seminary/students"] });
  const { data: subjects } = useQuery({ queryKey: ["/api/seminary/subjects"] });

  const { data: enrollments, isLoading: enrollmentsLoading } = useQuery({
    queryKey: ["/api/seminary/enrollments/student", selectedStudent],
    queryFn: async () => {
      if (!selectedStudent) return [];
      const res = await fetch(`/api/seminary/enrollments/student/${selectedStudent}`);
      if (!res.ok) return [];
      return res.json();
    },
    enabled: !!selectedStudent,
  });

  const selectedStudentData = students?.find((s: any) => s.id === selectedStudent);

  const getSubjectName = (subjectId: string) => {
    return subjects?.find((s: any) => s.id === subjectId)?.name || "Disciplina";
  };

  const getSubjectCode = (subjectId: string) => {
    return subjects?.find((s: any) => s.id === subjectId)?.code || "";
  };

  const getSubjectWorkload = (subjectId: string) => {
    return subjects?.find((s: any) => s.id === subjectId)?.workload || 0;
  };

  const getBimesterLabel = (bimester: string) => {
    const labels: Record<string, string> = {
      bim_1: "1º Bim",
      bim_2: "2º Bim",
      bim_3: "3º Bim",
      bim_4: "4º Bim",
    };
    return labels[bimester] || bimester;
  };

  const handleGenerateCertificate = () => {
    if (!selectedStudentData) return;

    // Check if student has completed Year 3
    const year3Enrollments = enrollments?.filter((e: any) => {
      const subject = subjects?.find((s: any) => s.id === e.subjectId);
      return subject?.yearLevel === 'year_3' && e.year === parseInt(selectedYear);
    });

    if (!year3Enrollments || year3Enrollments.length === 0) {
      toast({
        title: "Certificado não disponível",
        description: "Aluno não possui matrículas no 3º ano (parceria com faculdade)",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Certificado em processamento",
      description: "O certificado de Teólogo será gerado em breve",
    });
  };

  const handleDownloadReport = () => {
    toast({
      title: "Boletim em processamento",
      description: "O arquivo PDF está sendo gerado",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Boletins e Certificados</h2>
          <p className="text-muted-foreground">Histórico escolar e certificação</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Selecionar Aluno</CardTitle>
          </CardHeader>
          <CardContent>
            <Select onValueChange={setSelectedStudent} value={selectedStudent}>
              <SelectTrigger className="w-full" data-testid="select-student-report">
                <SelectValue placeholder="Selecione um aluno" />
              </SelectTrigger>
              <SelectContent>
                {students?.map((student: any) => (
                  <SelectItem key={student.id} value={student.id}>
                    {student.fullName} - {student.status === 'graduated' ? 'Formado' : 'Ativo'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ano Letivo</CardTitle>
          </CardHeader>
          <CardContent>
            <Select onValueChange={setSelectedYear} value={selectedYear}>
              <SelectTrigger className="w-full" data-testid="select-year-report">
                <SelectValue placeholder="Selecione o ano" />
              </SelectTrigger>
              <SelectContent>
                {[2024, 2025, 2026].map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {selectedStudent && selectedStudentData && (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedStudentData.fullName}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Status: {selectedStudentData.status === 'graduated' ? 'Formado' : 'Ativo'} • 
                    Matrícula: {new Date(selectedStudentData.enrollmentDate).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleDownloadReport} variant="outline" size="sm" data-testid="button-download-report">
                    <Download className="w-4 h-4 mr-2" />
                    Boletim PDF
                  </Button>
                  <Button onClick={handleGenerateCertificate} size="sm" data-testid="button-generate-certificate">
                    <Award className="w-4 h-4 mr-2" />
                    Gerar Certificado
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {enrollmentsLoading ? (
                <div className="text-center py-8">
                  <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-muted-foreground">Carregando histórico...</p>
                </div>
              ) : enrollments?.filter((e: any) => e.year === parseInt(selectedYear)).length > 0 ? (
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Histórico Escolar - {selectedYear}</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-4">Código</th>
                            <th className="text-left py-2 px-4">Disciplina</th>
                            <th className="text-center py-2 px-4">CH</th>
                            <th className="text-center py-2 px-4">1º Bim</th>
                            <th className="text-center py-2 px-4">2º Bim</th>
                            <th className="text-center py-2 px-4">3º Bim</th>
                            <th className="text-center py-2 px-4">4º Bim</th>
                            <th className="text-center py-2 px-4">Média</th>
                            <th className="text-center py-2 px-4">Situação</th>
                          </tr>
                        </thead>
                        <tbody>
                          {enrollments
                            ?.filter((e: any) => e.year === parseInt(selectedYear))
                            .map((enrollment: any) => (
                              <EnrollmentRow 
                                key={enrollment.id} 
                                enrollment={enrollment}
                                subjectCode={getSubjectCode(enrollment.subjectId)}
                                subjectName={getSubjectName(enrollment.subjectId)}
                                workload={getSubjectWorkload(enrollment.subjectId)}
                              />
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                      Sistema de Avaliação
                    </h4>
                    <div className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                      <p>• Escala de notas: 0,0 a 10,0</p>
                      <p>• Média mínima para aprovação: <strong>7,0</strong></p>
                      <p>• Avaliação bimestral (4 bimestres)</p>
                      <p>• Carga horária total: {
                        enrollments
                          ?.filter((e: any) => e.year === parseInt(selectedYear))
                          .reduce((total: number, e: any) => total + getSubjectWorkload(e.subjectId), 0)
                      }h</p>
                    </div>
                  </div>

                  {enrollments?.some((e: any) => {
                    const subject = subjects?.find((s: any) => s.id === e.subjectId);
                    return subject?.yearLevel === 'year_3' && e.year === parseInt(selectedYear);
                  }) && (
                    <div className="bg-purple-50 dark:bg-purple-950 p-4 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Award className="w-6 h-6 text-purple-600 dark:text-purple-400 mt-1" />
                        <div>
                          <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">
                            3º Ano - Parceria com Faculdade
                          </h4>
                          <p className="text-sm text-purple-700 dark:text-purple-300">
                            O 3º ano é realizado em parceria com instituição de ensino superior credenciada. 
                            Ao concluir com aprovação, o aluno recebe certificação de <strong>Teólogo</strong>.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Nenhuma matrícula encontrada para o ano de {selectedYear}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

function EnrollmentRow({ enrollment, subjectCode, subjectName, workload }: { 
  enrollment: any; 
  subjectCode: string; 
  subjectName: string;
  workload: number;
}) {
  const { data: grades } = useQuery({
    queryKey: ["/api/seminary/grades/enrollment", enrollment.id],
    queryFn: async () => {
      const res = await fetch(`/api/seminary/grades/enrollment/${enrollment.id}`);
      if (!res.ok) return [];
      return res.json();
    },
  });

  const calculateAverage = () => {
    if (!grades || grades.length === 0) return 0;
    const sum = grades.reduce((acc: number, g: any) => acc + parseFloat(g.grade || "0"), 0);
    return (sum / grades.length).toFixed(1);
  };

  const average = parseFloat(calculateAverage());
  const isPassing = average >= 7.0;

  return (
    <tr className="border-b hover:bg-muted/50">
      <td className="py-3 px-4 font-mono text-sm">{subjectCode}</td>
      <td className="py-3 px-4">{subjectName}</td>
      <td className="py-3 px-4 text-center">{workload}h</td>
      {["bim_1", "bim_2", "bim_3", "bim_4"].map((bimester) => {
        const grade = grades?.find((g: any) => g.bimester === bimester);
        return (
          <td key={bimester} className="py-3 px-4 text-center font-semibold">
            {grade ? parseFloat(grade.grade).toFixed(1) : "-"}
          </td>
        );
      })}
      <td className={`py-3 px-4 text-center font-bold ${isPassing ? 'text-green-600' : 'text-red-600'}`}>
        {average > 0 ? average.toFixed(1) : "-"}
      </td>
      <td className="py-3 px-4 text-center">
        {average > 0 ? (
          <Badge variant={isPassing ? "default" : "destructive"}>
            {isPassing ? <CheckCircle className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
            {isPassing ? "APR" : "REP"}
          </Badge>
        ) : (
          <Badge variant="outline">-</Badge>
        )}
      </td>
    </tr>
  );
}
