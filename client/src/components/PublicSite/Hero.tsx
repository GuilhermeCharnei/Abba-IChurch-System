import { Button } from "@/components/ui/button";
import { Play, MapPin, ArrowRight } from "lucide-react";
import EventCarousel from "./EventCarousel";
import { useLocation } from "wouter";

export default function Hero() {
  const [, navigate] = useLocation();

  return (
    <section className="bg-gray-50 dark:bg-gray-900">
      {/* Primeiro Banner - Conheça a Abba International Church */}
      <div 
        className="relative min-h-[50vh] md:min-h-[60vh] bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-[1.01]"
        onClick={() => navigate('/sobre')}
        data-testid="banner-conheca-abba"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate('/sobre');
          }
        }}
        aria-label="Clique para conhecer mais sobre a Abba International Church"
      >
        {/* Background overlay */}
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:60px_60px]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4">
          {/* Logo */}
          <div className="mb-6">
            <img
              src="/abba-logo.png"
              alt="Abba International Church"
              className="w-20 h-20 mx-auto rounded-full object-cover shadow-2xl border-4 border-white/30"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            CONHEÇA A <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">ABBA INTERNATIONAL CHURCH</span>
          </h1>
          
          <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
            Divulgando a Bíblia Sagrada para todos os povos
          </p>

          <Button 
            size="lg"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 shadow-xl"
            onClick={(e) => {
              e.stopPropagation();
              navigate('/sobre');
            }}
          >
            SEJA BEM-VINDO!
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      {/* Segundo Banner - Próximos Eventos */}
      <div className="bg-white dark:bg-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Próximos Eventos
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Confira nossa programação especial
            </p>
          </div>
          
          {/* Event Carousel - Ajustado para mostrar imagens completas */}
          <div className="max-w-6xl mx-auto">
            <EventCarousel />
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-xl font-semibold"
              onClick={() => window.open('https://www.youtube.com/@AbbaiChurch', '_blank')}
            >
              <Play className="w-6 h-6 mr-3" />
              Assistir ao Vivo
            </Button>
            <Button 
              size="lg"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-xl font-semibold"
              onClick={() => navigate('/oracao')}
            >
              <MapPin className="w-6 h-6 mr-3" />
              Fazer Pedido de Oração
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}