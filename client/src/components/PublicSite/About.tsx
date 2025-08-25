import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Heart, Users, Globe, Calendar, Sparkles } from "lucide-react";

export default function About() {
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

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: "Conteúdo Inspirador",
      description: "Vídeos que trazem ensinamentos e reflexões sobre a Bíblia Sagrada",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: Globe,
      title: "Acessibilidade Total", 
      description: "Facilitamos o acesso à Palavra de Deus para todos os públicos e culturas",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: Users,
      title: "Comunidade de Fé",
      description: "Conecte-se com outros que compartilham o amor pela Bíblia Sagrada",
      gradient: "from-pink-500 to-red-600"
    }
  ];

  return (
    <section id="about" className="relative bg-gradient-to-br from-background to-muted py-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 tech-grid opacity-5"></div>
      
      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
            Conheça a Abba International Church
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Um canal dedicado a compartilhar a Bíblia Sagrada com todos os povos, 
            promovendo a mensagem de amor e esperança através da tecnologia moderna
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
            <div className="glass-effect rounded-2xl p-8 border border-white/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Nossa Missão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Divulgar a Bíblia Sagrada para todas as nações, compartilhando a palavra de Deus 
                através de conteúdo digital inspirador que toca corações e transforma vidas ao redor do mundo.
              </p>
            </div>

            <Button
              onClick={() => document.getElementById('schedule')?.scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              className="group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Calendar className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
              Conheça Nossa Programação
              <Sparkles className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
            </Button>
          </div>

          {/* Visual Element */}
          <div className={`${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
            <div className="relative">
              <div className="glass-effect rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-all duration-300">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
                      <BookOpen className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-muted-foreground font-medium">
                      Experiência Digital Imersiva
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                style={{animationDelay: `${0.6 + index * 0.2}s`}}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}