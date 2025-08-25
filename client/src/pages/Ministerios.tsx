import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, ArrowRight, Calendar, MapPin, Music, Video, Image, BookOpen } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Ministry } from "@shared/schema";

export default function Ministerios() {
  const { data: ministriesData = [], isLoading } = useQuery<Ministry[]>({
    queryKey: ["/api/ministries"],
  });

  // Map database data to display format
  const ministerios = ministriesData.map(ministry => {
    // Map icon names to actual icon components
    const getIcon = (iconName: string) => {
      const iconMap: { [key: string]: any } = {
        BookOpen,
        Heart,
        Globe,
        Users,
        Music,
        Video,
        Image,
      };
      return iconMap[iconName] || Users;
    };

    return {
      title: ministry.title,
      description: ministry.description,
      icon: getIcon(ministry.icon),
      coordenador: ministry.coordinator,
      contato: ministry.contact || "",
      categoria: ministry.category
    };
  });

  const gruposCelulas = [
    {
      nome: "Célula Centro",
      lider: "Pr. João Silva",
      endereco: "Rua das Flores, 123 - Centro",
      dia: "Quarta-feira",
      horario: "19:30h",
      contato: "(11) 98765-4321"
    },
    {
      nome: "Célula Zona Norte",
      lider: "Líder Maria Santos",
      endereco: "Av. Paulista, 456 - Zona Norte",
      dia: "Sábado",
      horario: "19:00h",
      contato: "(11) 91234-5678"
    },
    {
      nome: "Célula Online",
      lider: "Líder Pedro Costa",
      endereco: "Plataforma Digital",
      dia: "Sexta-feira",
      horario: "20:00h",
      contato: "online@abbaichurch.com"
    }
  ];

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Ministérios Abba International
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              {ministerios.length} ministérios ativos servindo com excelência. Cada membro é um ministro. 
              Descubra como você pode servir e crescer espiritualmente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
              >
                Ver Todos os Ministérios
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3"
              >
                Como Participar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Ministérios Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                {ministerios.length} Ministérios Ativos
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                "E ele mesmo deu uns para apóstolos, e outros para profetas, e outros para evangelistas, 
                e outros para pastores e doutores" - Efésios 4:11
              </p>
              
              {/* Estatísticas */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{ministerios.length}</div>
                  <div className="text-sm text-slate-600">Ministérios</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">150+</div>
                  <div className="text-sm text-slate-600">Voluntários</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-indigo-600">8</div>
                  <div className="text-sm text-slate-600">Categorias</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">100%</div>
                  <div className="text-sm text-slate-600">Dedicação</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {ministerios.map((ministerio, index) => {
                const IconComponent = ministerio.icon;
                return (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-slate-800 mb-1">
                          {ministerio.title}
                        </h3>
                        <div className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full mb-3">
                          {ministerio.categoria}
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                      {ministerio.description}
                    </p>

                    <div className="space-y-2 border-t pt-4">
                      <div className="flex items-center text-sm">
                        <span className="font-medium text-slate-700 min-w-0 flex-1">
                          Coordenador:
                        </span>
                        <span className="text-slate-600 ml-2 text-right">
                          {ministerio.coordenador}
                        </span>
                      </div>
                      {ministerio.contato && (
                        <div className="flex items-start text-sm">
                          <span className="font-medium text-slate-700 min-w-0 flex-shrink-0">
                            Contato:
                          </span>
                          <span className="text-slate-600 ml-2 text-right break-all">
                            {ministerio.contato}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {ministerios.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-medium text-slate-600 mb-2">
                  Ministérios em carregamento
                </h3>
                <p className="text-slate-500">
                  Os ministérios estão sendo carregados...
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Grupos de Células */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Grupos de Crescimento
              </h2>
              <p className="text-xl text-slate-600">
                Participe de um dos nossos grupos e cresça na fé junto com outros irmãos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {gruposCelulas.map((grupo, index) => (
                <div key={index} className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border border-slate-200">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {grupo.nome}
                  </h3>
                  <div className="space-y-2 text-sm text-slate-600 mb-4">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-blue-600" />
                      {grupo.lider}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                      {grupo.endereco}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                      {grupo.dia} às {grupo.horario}
                    </div>
                  </div>
                  <div className="text-sm font-medium text-blue-600">
                    {grupo.contato}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                Participar de um Grupo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Servir?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Deus tem um propósito especial para sua vida. Descubra como você pode 
              usar seus dons e talentos para abençoar outras pessoas através dos ministérios da nossa igreja.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
              >
                Quero Me Voluntariar
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}