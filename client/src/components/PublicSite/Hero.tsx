import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, BookOpen, DollarSign, Image, UserCheck, ExternalLink } from "lucide-react";

export default function Hero() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleYouTubeClick = () => {
    window.open("https://www.youtube.com/@abbainternationalchurch", "_blank");
  };

  const features = [
    {
      icon: Calendar,
      title: "Mural e Agenda",
      description: "Mural de avisos destacado e agenda completa de eventos"
    },
    {
      icon: DollarSign,
      title: "Controle de Dízimos",
      description: "Organize as entradas vinculadas aos membros"
    },
    {
      icon: BookOpen,
      title: "Estudos Bíblicos",
      description: "Organize estudos por categorias (Células, Grupos, Adultos)"
    },
    {
      icon: Users,
      title: "Aniversariantes",
      description: "Mostre os aniversariantes do mês"
    },
    {
      icon: UserCheck,
      title: "Frequências de Grupos",
      description: "Líderes podem enviar frequência semanal"
    },
    {
      icon: Image,
      title: "Gestão de Mídias",
      description: "Galeria de fotos e vídeos da igreja"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-primary to-secondary text-primary-foreground py-20 min-h-[80vh] flex items-center"
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
          }}
        />
        
        <div className="relative container mx-auto px-4 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
                Sua igreja merece uma organização eficaz!
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90 drop-shadow">
                Comece a <strong>PÔR SUA IGREJA</strong> em ordem com nosso sistema de gestão facilitada para qualquer tipo de igreja.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={handleLogin}
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 text-lg"
                  data-testid="button-sistema"
                >
                  COMECE A USAR. É GRATUITO
                </Button>
                <Button
                  onClick={handleYouTubeClick}
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-3 text-lg"
                  data-testid="button-youtube"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Assista no YouTube
                </Button>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 max-w-md">
                <div className="bg-white rounded-2xl p-6 shadow-2xl">
                  <div className="text-center mb-4">
                    <img src="/abba-logo.png" alt="Abba International Church" className="w-16 h-16 mx-auto mb-4 rounded-lg object-cover" />
                    <h3 className="text-lg font-bold text-gray-800">Sistema de Gestão</h3>
                    <p className="text-sm text-gray-600">Abba International Church</p>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-gray-700">Próximo Evento</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Culto Dominical - Dom 9:30</p>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-secondary" />
                        <span className="text-sm font-medium text-gray-700">Membros Ativos</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Gestão completa de membros</p>
                    </div>
                    <div className="bg-accent/10 p-3 rounded-lg">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium text-gray-700">Estudos Bíblicos</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Organização por categorias</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Quais módulos temos no Sistema?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tudo que sua igreja precisa para uma gestão eficiente e organizada
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Button
              onClick={handleLogin}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-lg"
              data-testid="features-login-button"
            >
              COMECE A USAR. É GRATUITO
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}