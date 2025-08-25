import { Button } from "@/components/ui/button";
import { BookOpen, Users, Calendar, Download, Play, Clock, Award } from "lucide-react";

export default function EscolaBiblica() {
  const cursos = [
    {
      titulo: "Fundamentos da Fé Cristã",
      duracao: "8 semanas",
      nivel: "Iniciante",
      professor: "Pr. Clewson Oliveira",
      descricao: "Curso básico para novos convertidos e pessoas que desejam fortalecer os fundamentos bíblicos",
      modulos: [
        "Salvação e Nova Vida",
        "A Autoridade da Bíblia",
        "Oração e Jejum",
        "O Batismo e a Ceia",
        "A Igreja e Comunhão",
        "Dons Espirituais",
        "Evangelismo Pessoal",
        "Vida Cristã Prática"
      ]
    },
    {
      titulo: "Teologia Sistemática",
      duracao: "16 semanas",
      nivel: "Intermediário",
      professor: "Pr. Clewson Oliveira",
      descricao: "Estudo aprofundado das doutrinas fundamentais da fé cristã",
      modulos: [
        "Bibliologia - A Doutrina das Escrituras",
        "Teologia Própria - A Doutrina de Deus",
        "Cristologia - A Doutrina de Cristo",
        "Pneumatologia - A Doutrina do Espírito Santo",
        "Antropologia - A Doutrina do Homem",
        "Harmatiologia - A Doutrina do Pecado",
        "Soteriologia - A Doutrina da Salvação",
        "Eclesiologia - A Doutrina da Igreja"
      ]
    },
    {
      titulo: "Liderança Cristã",
      duracao: "12 semanas",
      nivel: "Avançado", 
      professor: "Equipe Pastoral",
      descricao: "Formação de líderes para ministérios e grupos de crescimento",
      modulos: [
        "O Chamado para Liderar",
        "Caráter do Líder Cristão",
        "Visão e Propósito",
        "Comunicação Eficaz",
        "Gestão de Conflitos",
        "Mentoria e Discipulado",
        "Administração Ministerial",
        "Prestação de Contas"
      ]
    }
  ];

  const recursos = [
    {
      titulo: "Apostilas Digitais",
      descricao: "Material completo de todos os cursos em formato PDF",
      icon: Download,
      tipo: "PDF"
    },
    {
      título: "Vídeo-aulas Gravadas",
      descricao: "Acesso às aulas gravadas para revisão e estudo",
      icon: Play,
      tipo: "Vídeo"
    },
    {
      titulo: "Áudios das Mensagens",
      descricao: "Pregações e ensinos em formato de áudio MP3",
      icon: Calendar,
      tipo: "Áudio"
    },
    {
      titulo: "Quiz e Avaliações",
      descricao: "Testes online para avaliação do aprendizado",
      icon: Award,
      tipo: "Interativo"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <BookOpen className="w-20 h-20 mx-auto mb-6 text-blue-200" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Escola Bíblica Abba
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              "Procura apresentar-te a Deus aprovado, como obreiro que não tem de que se envergonhar, 
              que maneja bem a palavra da verdade" - 2 Timóteo 2:15
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
            >
              Começar Agora
            </Button>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">150+</div>
                <div className="text-sm text-slate-600">Alunos Formados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">12</div>
                <div className="text-sm text-slate-600">Cursos Oferecidos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">5</div>
                <div className="text-sm text-slate-600">Professores</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">3</div>
                <div className="text-sm text-slate-600">Anos de Experiência</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cursos Disponíveis */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Cursos Disponíveis
              </h2>
              <p className="text-xl text-slate-600">
                Ensino sólido e prático da Palavra de Deus para todas as idades
              </p>
            </div>

            <div className="space-y-8">
              {cursos.map((curso, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Informações do Curso */}
                    <div className="lg:col-span-2">
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          curso.nivel === 'Iniciante' ? 'bg-green-100 text-green-700' :
                          curso.nivel === 'Intermediário' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {curso.nivel}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                          {curso.duracao}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-slate-800 mb-2">
                        {curso.titulo}
                      </h3>
                      <p className="text-slate-600 mb-4">
                        {curso.descricao}
                      </p>

                      <div className="flex items-center gap-4 text-sm text-slate-600 mb-6">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-blue-600" />
                          {curso.professor}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1 text-purple-600" />
                          {curso.duracao}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button className="bg-blue-600 text-white hover:bg-blue-700">
                          Inscrever-se
                        </Button>
                        <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                          Ver Grade Completa
                        </Button>
                      </div>
                    </div>

                    {/* Módulos do Curso */}
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                      <h4 className="font-bold text-slate-800 mb-4">Módulos do Curso:</h4>
                      <div className="space-y-2">
                        {curso.modulos.slice(0, 6).map((modulo, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                              {idx + 1}
                            </div>
                            <span className="text-sm text-slate-700">{modulo}</span>
                          </div>
                        ))}
                        {curso.modulos.length > 6 && (
                          <div className="text-sm text-blue-600 font-medium mt-2">
                            +{curso.modulos.length - 6} módulos adicionais
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recursos Disponíveis */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Recursos de Aprendizagem
              </h2>
              <p className="text-xl text-slate-600">
                Materiais didáticos completos para seu crescimento espiritual
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recursos.map((recurso, index) => {
                const IconComponent = recurso.icon;
                return (
                  <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">
                      {recurso.titulo}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      {recurso.descricao}
                    </p>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      {recurso.tipo}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Comece Sua Jornada de Aprendizado
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              "A fé vem pelo ouvir, e o ouvir pela palavra de Deus" - Romanos 10:17
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Fazer Inscrição
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Falar com Coordenador
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}