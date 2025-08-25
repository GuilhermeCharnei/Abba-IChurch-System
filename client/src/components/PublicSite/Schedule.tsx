import { Calendar, Users, BookOpen, Clock, MapPin, Tv, Globe } from "lucide-react";
import { useEffect, useState } from "react";

export default function Schedule() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('schedule');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const events = [
    {
      day: "Domingo",
      time: "9:30am e 11:30am",
      title: "Culto da Família",
      description: "Momentos especiais de adoração e pregação da Palavra",
      icon: Calendar,
      gradient: "from-blue-500 to-purple-600",
    },
    {
      day: "Quarta-feira", 
      time: "8:00pm",
      title: "Culto da Palavra",
      description: "Estudo bíblico aprofundado e ensinamento",
      icon: BookOpen,
      gradient: "from-purple-500 to-pink-600",
    },
    {
      day: "Sexta-feira",
      time: "8:30pm", 
      title: "Culto dos Jovens",
      description: "Encontro dinâmico com adoração contemporânea",
      icon: Users,
      gradient: "from-pink-500 to-red-600",
    },
  ];

  return (
    <section id="schedule" className="relative bg-gradient-to-br from-muted to-background py-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 tech-grid opacity-5"></div>
      
      <div className="relative container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
            Programação Semanal
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Venha fazer parte da nossa família e seja transformado pela Palavra de Deus através de experiências digitais imersivas
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={index}
                className={`glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                style={{animationDelay: `${index * 0.2}s`}}
                data-testid={`event-${index}`}
              >
                <div className="text-center">
                  <div className={`w-20 h-20 bg-gradient-to-br ${event.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 animate-glow mx-auto mb-6`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <div className="mb-4">
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold text-xl">
                      {event.day}
                    </span>
                    <div className="flex items-center justify-center text-muted-foreground font-medium mt-2">
                      <Clock className="w-5 h-5 mr-2" />
                      {event.time}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{animationDelay: '0.8s'}}>
          <div className="inline-flex items-center glass-effect rounded-2xl px-8 py-6 border border-white/20 hover:border-primary/30 transition-all duration-300 group">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Tv className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <div className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">
                  Transmissões ao vivo pelo YouTube
                </div>
                <div className="text-muted-foreground text-sm">
                  Acompanhe de qualquer lugar do mundo
                </div>
              </div>
              <Globe className="w-6 h-6 text-primary animate-pulse-slow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
