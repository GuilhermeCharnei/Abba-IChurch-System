import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Globe, Heart, Users, Star, Sparkles } from "lucide-react";

export default function Mission() {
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

    const element = document.getElementById('mission');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Heart,
      title: "Amor",
      description: "Compartilhamos o amor de Deus através da Palavra Sagrada",
      gradient: "from-red-500 to-pink-600"
    },
    {
      icon: Globe,
      title: "Alcance Global",
      description: "Levando a mensagem bíblica para todas as nações",
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      icon: Users,
      title: "Comunidade",
      description: "Unindo pessoas através da fé e ensinamentos",
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      icon: Star,
      title: "Excelência",
      description: "Compromisso com qualidade em tudo que fazemos",
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  return (
    <section id="mission" className="relative bg-gradient-to-br from-background to-muted py-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 tech-grid opacity-5"></div>
      
      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
            Nossos Valores
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Princípios que guiam nossa missão de divulgar a Bíblia Sagrada com tecnologia moderna
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={index}
                className={`glass-effect p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Central Message */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto border border-white/10">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center animate-glow">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Transformando Vidas através da Palavra
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nossa missão transcende fronteiras geográficas e culturais, 
              utilizando a tecnologia como ferramenta para aproximar as pessoas 
              da sabedoria eterna contida nas Sagradas Escrituras.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}