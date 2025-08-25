import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, ArrowRight, Calendar, MapPin, Music, Video, Image, BookOpen } from "lucide-react";

export default function Ministerios() {
  const ministerios = [
    {
      title: "Abba Christian Academy",
      description: "Academia cristã com ensino bíblico e formação educacional",
      icon: BookOpen,
      coordenador: "Pr. Clewson Oliveira",
      contato: "",
      categoria: "Educação"
    },
    {
      title: "Ação Social",
      description: "Ministério dedicado ao apoio e assistência às famílias necessitadas",
      icon: Heart,
      coordenador: "Adelaide",
      contato: "adelaidemarinho@hotmail.com | (516) 633-3805",
      categoria: "Social"
    },
    {
      title: "Adolescentes",
      description: "Ministério focado no crescimento espiritual dos adolescentes",
      icon: Users,
      coordenador: "Wanessa",
      contato: "(781) 521-2171",
      categoria: "Faixa Etária"
    },
    {
      title: "Batismo",
      description: "Preparação e realização dos batismos na igreja",
      icon: Globe,
      coordenador: "Gustavo",
      contato: "lgmartins@outlook.com | (954) 993-7828",
      categoria: "Cerimônias"
    },
    {
      title: "Casais",
      description: "Ministério dedicado ao fortalecimento dos casamentos cristãos",
      icon: Heart,
      coordenador: "Pr. Eduardo Ramos e Pra. Renata",
      contato: "",
      categoria: "Familiar"
    },
    {
      title: "Consolidação",
      description: "Acompanhamento e fortalecimento de novos convertidos",
      icon: Users,
      coordenador: "Pr. Eberval",
      contato: "eberchef29@hotmail.com | (754) 235-2734",
      categoria: "Discipulado"
    },
    {
      title: "Crianças",
      description: "Ministério infantil com ensino bíblico lúdico e educativo",
      icon: Heart,
      coordenador: "Marta e Ricardo Martins",
      contato: "martarmg@gmail.com | (561) 674-5596",
      categoria: "Faixa Etária"
    },
    {
      title: "Diáconos",
      description: "Ministério de serviço e apoio às atividades da igreja",
      icon: Users,
      coordenador: "Judson",
      contato: "Judsonmt@yahoo.com.br | (516) 263-4878",
      categoria: "Liderança"
    },
    {
      title: "Diretor de Música e Arte",
      description: "Coordenação musical e artística dos cultos e eventos",
      icon: Music,
      coordenador: "Gilmar",
      contato: "gilmar.moraes1@hotmail.com | (561) 929-1403",
      categoria: "Arte"
    },
    {
      title: "Evangelismo e Discipulado",
      description: "Alcançar vidas perdidas e formar discípulos de Cristo",
      icon: Globe,
      coordenador: "Pastor José Soares",
      contato: "bostonjsl@hotmail.com | (617) 606-2916",
      categoria: "Evangelismo"
    },
    {
      title: "Fotografia",
      description: "Registro fotográfico dos eventos e atividades da igreja",
      icon: Image,
      coordenador: "Patrícia",
      contato: "patriciafarina@live.com | (954) 734-3427",
      categoria: "Mídia"
    },
    {
      title: "Homens",
      description: "Ministério masculino com foco no crescimento espiritual dos homens",
      icon: Users,
      coordenador: "Pr. Rúben",
      contato: "nossacasita2@hotmail.com | (954) 663-7690",
      categoria: "Específico"
    },
    {
      title: "Jovens",
      description: "Ministério jovem com atividades e discipulado específico",
      icon: Users,
      coordenador: "Alessandro e Priscila",
      contato: "alessandrojordao02@gmail.com | (561) 674-5036",
      categoria: "Faixa Etária"
    },
    {
      title: "Junta Diaconal e Recepção",
      description: "Recepção e acolhimento dos membros e visitantes",
      icon: Heart,
      coordenador: "Pr. Paulo e Carla",
      contato: "wanessalula@hotmail.com | (781) 521-2171",
      categoria: "Acolhimento"
    },
    {
      title: "Mídia Social",
      description: "Gestão das redes sociais e comunicação digital da igreja",
      icon: Globe,
      coordenador: "Zal",
      contato: "zal_dantas28@hotmail.com | (561)350-2372",
      categoria: "Comunicação"
    },
    {
      title: "Missões",
      description: "Ministério missionário para alcançar outras nações",
      icon: Globe,
      coordenador: "Pr. Clésio e Vânia",
      contato: "(561) 403-8421",
      categoria: "Missões"
    },
    {
      title: "Mulheres",
      description: "Ministério feminino com foco no crescimento espiritual das mulheres",
      icon: Heart,
      coordenador: "Pra. Gisele",
      contato: "gidental@yahoo.com | (561) 376-5839",
      categoria: "Específico"
    },
    {
      title: "Oração e Intercessão",
      description: "Ministério dedicado à oração e intercessão pela igreja e nações",
      icon: Heart,
      coordenador: "Pr. Jeozadaque e Pra. Rose",
      contato: "jeozadaquerj@gmail.com | (561) 257-7663",
      categoria: "Oração"
    },
    {
      title: "Produção Audiovisual",
      description: "Produção de conteúdo audiovisual para transmissões e eventos",
      icon: Video,
      coordenador: "Eddie",
      contato: "(561) 507-4752",
      categoria: "Mídia"
    },
    {
      title: "Teatro",
      description: "Ministério de artes cênicas e apresentações teatrais",
      icon: Users,
      coordenador: "Kathleen Benevides",
      contato: "kathleen_benevides@hotmail.com | +1 (561) 618-5961",
      categoria: "Arte"
    }
  ];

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
              20 ministérios ativos servindo com excelência. Cada membro é um ministro. 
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
                20 Ministérios Ativos
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                "E ele mesmo deu uns para apóstolos, e outros para profetas, e outros para evangelistas, 
                e outros para pastores e doutores" - Efésios 4:11
              </p>
              
              {/* Estatísticas */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">20</div>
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
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">
                          {ministerio.title}
                        </h3>
                        <p className="text-slate-600">
                          {ministerio.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="bg-slate-50 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span className="text-sm font-semibold text-blue-600">{ministerio.categoria}</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-start gap-2">
                            <Users className="w-4 h-4 text-slate-500 mt-1 flex-shrink-0" />
                            <div>
                              <div className="text-sm font-medium text-slate-800">Coordenação</div>
                              <div className="text-sm text-slate-600">{ministerio.coordenador}</div>
                            </div>
                          </div>
                          
                          {ministerio.contato && (
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-slate-500 mt-1 flex-shrink-0" />
                              <div>
                                <div className="text-sm font-medium text-slate-800">Contato</div>
                                <div className="text-xs text-slate-600">{ministerio.contato}</div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      Participar deste Ministério
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Grupos de Células */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Grupos de Crescimento
              </h2>
              <p className="text-xl text-slate-600">
                "Cada casa uma extensão da igreja" - Participe de uma célula perto de você
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gruposCelulas.map((grupo, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">
                    {grupo.nome}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{grupo.lider}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{grupo.endereco}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{grupo.dia}, {grupo.horario}</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button 
                      size="sm"
                      className="w-full bg-blue-600 text-white hover:bg-blue-700 text-sm"
                    >
                      Participar desta Célula
                    </Button>
                    <p className="text-xs text-slate-500 mt-2">
                      Contato: {grupo.contato}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Servir?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              "Cada um administre aos outros o dom que recebeu, como bons despenseiros da multiforme graça de Deus" - 1 Pedro 4:10
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Falar com um Líder
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Ver Todos os Ministérios
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}