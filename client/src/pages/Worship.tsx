import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { useEffect, useState } from "react";
import { Calendar, BookOpen, Users, Clock } from "lucide-react";

export default function Worship() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const events = [
    {
      day: "Domingo",
      time: "9:30am e 11:30am",
      title: "Culto da Família",
      description: "Momentos especiais de adoração e pregação da Palavra para toda a família",
      icon: Calendar,
      gradient: "from-blue-500 to-purple-600",
    },
    {
      day: "Quarta-feira", 
      time: "8:00pm",
      title: "Culto da Palavra",
      description: "Estudo bíblico aprofundado e ensinamento para crescimento espiritual",
      icon: BookOpen,
      gradient: "from-purple-500 to-pink-600",
    },
    {
      day: "Sexta-feira",
      time: "8:30pm", 
      title: "Culto dos Jovens",
      description: "Encontro dinâmico com adoração contemporânea para a juventude",
      icon: Users,
      gradient: "from-pink-500 to-red-600",
    },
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
              Culto da Palavra
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Junte-se a nós em nossos cultos e encontros semanais para adoração, 
              estudo da Palavra e comunhão fraterna
            </p>
          </div>

          {/* Schedule Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {events.map((event, index) => {
              const Icon = event.icon;
              return (
                <div
                  key={index}
                  className={`glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${event.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="text-lg font-semibold text-primary">
                      {event.day}
                    </div>
                    <div className="w-2 h-2 bg-primary/60 rounded-full"></div>
                    <div className="text-lg font-semibold text-secondary flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{animationDelay: '0.8s'}}>
            <div className="glass-effect rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Estudo da Palavra</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Nossos cultos são centrados no estudo profundo das Escrituras Sagradas, 
                proporcionando crescimento espiritual e entendimento da vontade de Deus.
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-secondary to-primary rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Comunhão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Valorizamos a comunhão fraterna e o relacionamento genuíno entre os irmãos, 
                criando um ambiente acolhedor para todos.
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className={`text-center mt-16 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{animationDelay: '1s'}}>
            <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto border border-white/10">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Venha nos Visitar
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Todos são bem-vindos em nossos cultos. Venha experimentar a presença de Deus 
                e a comunhão com irmãos em Cristo.
              </p>
              <div className="text-primary font-semibold">
                Endereço e mais informações na página de Contato
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}