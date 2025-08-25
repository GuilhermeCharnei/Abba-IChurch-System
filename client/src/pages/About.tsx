import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Heart, Users, Globe, Calendar, Sparkles } from "lucide-react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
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
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="relative bg-gradient-to-br from-background to-muted py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 tech-grid opacity-5"></div>
        
        <div className="relative container mx-auto px-4">
          {/* Header */}
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
              Conheça a Abba International Church
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Uma Igreja estabelecida por Deus e que possui uma visão norteada pelo modelo eclesiástico bíblico, através do ensino da Palavra de Deus, trazendo no seu fundamento uma visão evangelística em cumprimento ao mandamento de Jesus.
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
                  <h2 className="text-2xl font-bold text-foreground">Nossa Missão</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  "Alcançar o mundo para Cristo, uma pessoa de cada vez."
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Esta é a nossa declaração e a vontade de Deus quando estabeleceu: que cada membro, depois de 
                  firmado na Palavra, possa trabalhar e ajudar outros a fazer parte desse propósito. Alcançar vidas 
                  na presença de Deus, requer algo muito especial de nós: o AMOR.
                </p>
              </div>

              <div className="glass-effect rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-secondary to-primary rounded-xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Nosso Propósito</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Ser uma referência global na divulgação da Bíblia Sagrada, utilizando a tecnologia 
                  para alcançar corações em todas as nações e idiomas.
                </p>
              </div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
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
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "2100+", label: "Visualizações", icon: "👁️" },
              { number: "102", label: "Inscritos", icon: "👥" },
              { number: "10k+", label: "Pessoas Alcançadas", icon: "🌍" }
            ].map((stat, index) => (
              <div key={index} className={`text-center ${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{animationDelay: `${0.8 + index * 0.1}s`}}>
                <div className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-300 border border-white/10 hover:border-primary/30">
                  <div className="text-4xl mb-4 animate-float" style={{animationDelay: `${index * 0.5}s`}}>
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}