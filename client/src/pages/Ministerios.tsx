import { Button } from "@/components/ui/button";
import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { 
  Heart, Users, Globe, ArrowRight, Calendar, MapPin, Music, Video, Image, BookOpen,
  Baby, UserCheck, Droplets, GraduationCap, Camera, Megaphone, Handshake, Shield,
  Mic, Monitor, Drama, Cross, School, HandHeart
} from "lucide-react";

export default function Ministerios() {
  // Ministérios reais do site oficial da ABBA International Church
  const ministerios = [
    {
      title: "Abba Christian Academy",
      description: "Academia cristã com ensino de qualidade baseado em valores bíblicos",
      icon: School,
      coordenador: "Pr. Clewson Oliveira",
      contato: "",
      categoria: "Educação"
    },
    {
      title: "Ação Social", 
      description: "Ministério dedicado a ajudar os necessitados da comunidade",
      icon: HandHeart,
      coordenador: "Adelaide",
      contato: "adelaidemarinho@hotmail.com • (516) 633-3805",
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
      description: "Preparação e realização de batismos na igreja",
      icon: Droplets,
      coordenador: "Gustavo",
      contato: "lgmartins@outlook.com • (954) 993-7828",
      categoria: "Sacramento"
    },
    {
      title: "Casais",
      description: "Fortalecimento de relacionamentos matrimoniais segundo a Palavra",
      icon: Heart,
      coordenador: "Pr. Eduardo Ramos e Pra. Renata",
      contato: "",
      categoria: "Família"
    },
    {
      title: "Consolidação",
      description: "Acompanhamento e consolidação de novos convertidos",
      icon: UserCheck,
      coordenador: "Pr. Eberval",
      contato: "eberchef29@hotmail.com • (754) 235-2734",
      categoria: "Discipulado"
    },
    {
      title: "Crianças",
      description: "Ministério infantil com ensino bíblico adaptado para crianças",
      icon: Baby,
      coordenador: "Marta e Ricardo Martins",
      contato: "martarmg@gmail.com • (561) 674-5596",
      categoria: "Faixa Etária"
    },
    {
      title: "Diáconos",
      description: "Ministério diaconal servindo à igreja e comunidade",
      icon: Shield,
      coordenador: "Judson",
      contato: "Judsonmt@yahoo.com.br • (516) 263-4878",
      categoria: "Liderança"
    },
    {
      title: "Diretor de Música e Arte",
      description: "Coordenação de toda a parte musical e artística da igreja",
      icon: Music,
      coordenador: "Gilmar",
      contato: "gilmar.moraes1@hotmail.com • (561) 929-1403",
      categoria: "Arte"
    },
    {
      title: "Evangelismo e Discipulado",
      description: "Evangelização e formação de discípulos comprometidos",
      icon: Globe,
      coordenador: "Pastor José Soares",
      contato: "bostonjsl@hotmail.com • (617) 606-2916",
      categoria: "Evangelismo"
    },
    {
      title: "Fotografia",
      description: "Registro fotográfico dos eventos e atividades da igreja",
      icon: Camera,
      coordenador: "Patrícia",
      contato: "patriciafarina@live.com • (954) 734-3427",
      categoria: "Mídia"
    },
    {
      title: "Homens",
      description: "Ministério masculino focado no crescimento espiritual dos homens",
      icon: Users,
      coordenador: "Pr. Rúben",
      contato: "nossacasita2@hotmail.com • (954) 663-7690",
      categoria: "Específico"
    },
    {
      title: "Jovens",
      description: "Ministério jovem com atividades e ensino para juventude",
      icon: Users,
      coordenador: "Alessandro e Priscila",
      contato: "alessandrojordao02@gmail.com • (561) 674-5036",
      categoria: "Faixa Etária"
    },
    {
      title: "Junta Diaconal e Recepção",
      description: "Recepção e acolhimento dos visitantes e membros",
      icon: Handshake,
      coordenador: "Pr. Paulo e Carla",
      contato: "wanessalula@hotmail.com • (781) 521-2171",
      categoria: "Recepção"
    },
    {
      title: "Mídia Social",
      description: "Gestão das redes sociais e comunicação digital da igreja",
      icon: Megaphone,
      coordenador: "Zal",
      contato: "zal_dantas28@hotmail.com • (561) 350-2372",
      categoria: "Mídia"
    },
    {
      title: "Missões",
      description: "Trabalho missionário e evangelístico local e internacional",
      icon: Globe,
      coordenador: "Pr. Clésio e Vânia",
      contato: "(561) 403-8421",
      categoria: "Missões"
    },
    {
      title: "Mulheres",
      description: "Ministério feminino dedicado ao crescimento espiritual das mulheres",
      icon: Users,
      coordenador: "Pra. Gisele",
      contato: "gidental@yahoo.com • (561) 376-5839",
      categoria: "Específico"
    },
    {
      title: "Oração e Intercessão",
      description: "Ministério de oração e intercessão pela igreja e comunidade",
      icon: Heart,
      coordenador: "Pr. Jeozadaque e Pra. Rose",
      contato: "jeozadaquerj@gmail.com • (561) 257-7663",
      categoria: "Oração"
    },
    {
      title: "Produção Audiovisual",
      description: "Produção de conteúdo audiovisual para os cultos e eventos",
      icon: Video,
      coordenador: "Eddie",
      contato: "(561) 507-4752",
      categoria: "Mídia"
    },
    {
      title: "Teatro",
      description: "Ministério teatral com apresentações e dramatizações bíblicas",
      icon: Drama,
      coordenador: "Kathleen Benevides",
      contato: "kathleen_benevides@hotmail.com • +1 (561) 618-5961",
      categoria: "Arte"
    }
  ];


  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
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
      
      <Footer />
    </div>
  );
}