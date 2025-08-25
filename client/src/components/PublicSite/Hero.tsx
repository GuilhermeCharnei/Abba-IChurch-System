import { Button } from "@/components/ui/button";
import { Users, BookOpen, MessageCircle, Sparkles, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleLogin = () => {
    window.location.href = "/api/login";
  };


  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center justify-center"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 animate-gradient">
        <div className="absolute inset-0 tech-grid opacity-30"></div>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Main Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center parallax"
        style={{
          backgroundImage: "url('/bible-hero.png')",
          filter: "brightness(0.4)"
        }}
      />
      
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60"></div>
      
      <div className="relative container mx-auto px-4 text-center z-10 max-w-6xl">
        {/* Logo Animation */}
        <div className={`mb-8 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full glass-effect animate-glow mb-6">
            <img src="/abba-logo.png" alt="Abba International Church" className="w-16 h-16 object-cover rounded-full" />
          </div>
        </div>

        {/* Main Heading */}
        <div className={`${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-white leading-tight">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Abba International
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-white bg-clip-text text-transparent">
              Church
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
          <p className="text-xl md:text-2xl lg:text-3xl mb-12 max-w-4xl mx-auto text-white/90 font-light leading-relaxed">
            Divulgando a Bíblia Sagrada para
            <span className="font-semibold text-white"> todos os povos </span>
            através da fé e tecnologia
          </p>
        </div>

        {/* Action Buttons */}
        <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} 
             style={{animationDelay: '0.6s'}}>
          <Button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            size="lg"
            className="group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-12 py-4 text-xl rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            data-testid="button-mission"
          >
            <BookOpen className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
            Nossa Missão
            <Sparkles className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
          </Button>
          
          <Button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            variant="outline"
            size="lg"
            className="group bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 font-semibold px-12 py-4 text-xl rounded-2xl transition-all duration-300 hover:scale-105"
            data-testid="button-contact"
          >
            <MessageCircle className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
            Entre em Contato
            <ChevronDown className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
             style={{animationDelay: '1s'}}>
          <div className="flex flex-col items-center text-white/60">
            <span className="text-sm mb-2 font-light">Role para explorar</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full animate-bounce mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
