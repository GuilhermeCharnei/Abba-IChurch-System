import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  bgGradient: string;
  textColor: string;
}

export default function EventCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Debug: Vou simplificar primeiro para garantir que aparece
  console.log("EventCarousel está renderizando");

  const events: Event[] = [
    {
      id: 1,
      title: "Pré Conferência das Mulheres",
      date: "26 de Setembro",
      time: "19:00h",
      location: "Santuário Principal",
      description: "Uma noite especial de preparação espiritual para as mulheres",
      bgGradient: "from-pink-500 via-rose-500 to-purple-600",
      textColor: "text-white"
    },
    {
      id: 2,
      title: "Clamor da Meia-noite",
      date: "19 de Setembro",
      time: "23:30h",
      location: "Igreja ABBA",
      description: "Vigília de oração e busca pela presença de Deus",
      bgGradient: "from-indigo-600 via-purple-600 to-blue-800",
      textColor: "text-white"
    },
    {
      id: 3,
      title: "Conferência dos Jovens",
      date: "5 de Outubro",
      time: "18:00h",
      location: "Auditório Principal",
      description: "Encontro especial para jovens com louvor e palavra",
      bgGradient: "from-orange-500 via-red-500 to-pink-600",
      textColor: "text-white"
    },
    {
      id: 4,
      title: "Seminário de Casais",
      date: "12 de Outubro",
      time: "19:30h",
      location: "Salão de Eventos",
      description: "Fortalecendo relacionamentos através da Palavra de Deus",
      bgGradient: "from-emerald-500 via-teal-500 to-cyan-600",
      textColor: "text-white"
    },
    {
      id: 5,
      title: "Culto de Ação de Graças",
      date: "20 de Outubro",
      time: "10:00h",
      location: "Templo Central",
      description: "Celebrando as bênçãos de Deus em nossas vidas",
      bgGradient: "from-amber-500 via-yellow-500 to-orange-600",
      textColor: "text-white"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);
  };

  // Auto-play carrossel
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50" data-testid="event-carousel-section">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-4" data-testid="eventos-titulo">
              Próximos Eventos
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Não perca nossos próximos encontros especiais
            </p>
          </div>

          {/* Carrossel Simplificado */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-white shadow-2xl min-h-[400px]" data-testid="carousel-simple">
            <div className="text-center">
              <h3 className="text-4xl font-bold mb-4">
                {events[currentSlide].title}
              </h3>
              <p className="text-xl mb-6 opacity-90">
                {events[currentSlide].description}
              </p>
              
              <div className="flex justify-center items-center space-x-8 mb-8">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>{events[currentSlide].date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{events[currentSlide].time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>{events[currentSlide].location}</span>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mb-8">
                <Button 
                  className="bg-white text-blue-700 hover:bg-gray-100 px-6 py-2"
                  data-testid="button-saiba-mais"
                >
                  Saiba Mais
                </Button>
                <Button 
                  className="bg-white/20 text-white border border-white/50 hover:bg-white/30 px-6 py-2"
                  data-testid="button-inscricao"
                >
                  Fazer Inscrição
                </Button>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <button
                  onClick={prevSlide}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full"
                  data-testid="prev-button"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                
                <div className="flex space-x-2">
                  {events.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full ${
                        index === currentSlide ? 'bg-white' : 'bg-white/40'
                      }`}
                      data-testid={`dot-${index}`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextSlide}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-full"
                  data-testid="next-button"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}