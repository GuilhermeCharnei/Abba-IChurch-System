import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { useEffect, useState } from "react";
import { Calendar, MapPin, Clock, Users, Star } from "lucide-react";

export default function Events() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const upcomingEvents = [
    {
      title: "Conferência de Avivamento",
      date: "15 de Março, 2025",
      time: "19:00",
      location: "Templo Principal",
      description: "Uma noite especial de adoração e ministração da Palavra com foco no avivamento espiritual",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Retiro de Jovens",
      date: "22-24 de Março, 2025", 
      time: "Todo o dia",
      location: "Chácara Betel",
      description: "Fim de semana de comunhão, ensino e atividades especiais para a juventude",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Seminário de Casais",
      date: "5 de Abril, 2025",
      time: "14:00",
      location: "Salão da Igreja",
      description: "Ensinamentos bíblicos para fortalecimento do matrimônio e da família",
      gradient: "from-pink-500 to-red-600"
    }
  ];

  const weeklyServices = [
    {
      title: "Culto da Família",
      schedule: "Domingos - 9:30AM e 11:30AM",
      description: "1º Culto: 9:30AM (Presencial e Ao Vivo)\n2º Culto: 11:30AM (Presencial)",
      icon: Users,
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Culto da Palavra",
      schedule: "Quartas-feiras às 8:00PM",
      description: "Presencial - Estudo profundo da Palavra de Deus",
      icon: Star,
      gradient: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="relative bg-gradient-to-br from-muted to-background py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 tech-grid opacity-5"></div>
        
        <div className="relative container mx-auto px-4">
          {/* Header */}
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
              Eventos
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Confira nossa programação de cultos e eventos especiais da igreja
            </p>
          </div>

          {/* Weekly Services */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Cultos Semanais
              </h2>
              <p className="text-xl text-muted-foreground">
                Nossa programação regular de cultos
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
              {weeklyServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={index}
                    className={`glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                    style={{animationDelay: `${0.2 + index * 0.2}s`}}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <div className="text-lg font-semibold text-primary mb-3">
                      {service.schedule}
                    </div>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Special Events */}
          <div className="mb-20">
            <div className={`text-center mb-12 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Eventos Especiais
              </h2>
              <p className="text-xl text-muted-foreground">
                Programações especiais criadas pelo painel administrativo
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className={`glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                  style={{animationDelay: `${0.3 + index * 0.1}s`}}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${event.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow`}>
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 text-secondary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-pink-500" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>


          {/* Call to Action */}
          <div className={`text-center mt-16 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{animationDelay: '1s'}}>
            <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto border border-white/10">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Participe Conosco
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Todos são bem-vindos em nossos eventos. Venha fazer parte desta família 
                e crescer em comunhão e conhecimento da Palavra.
              </p>
              <div className="text-primary font-semibold">
                Para mais informações, entre em contato conosco
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}