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
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
              Próximos Eventos
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Não perca nossos próximos encontros especiais
            </p>
          </div>

          {/* Carrossel */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {events.map((event) => (
                  <div 
                    key={event.id}
                    className={`w-full flex-shrink-0 bg-gradient-to-br ${event.bgGradient} relative overflow-hidden`}
                  >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:50px_50px]"></div>
                    </div>

                    <div className="relative z-10 p-8 sm:p-12 lg:p-16">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        {/* Content */}
                        <div className={`${event.textColor} space-y-6`}>
                          <div>
                            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                              {event.title}
                            </h3>
                            <p className="text-lg sm:text-xl opacity-90 leading-relaxed">
                              {event.description}
                            </p>
                          </div>

                          {/* Event Details */}
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <Calendar className="w-5 h-5 opacity-80" />
                              <span className="font-medium">{event.date}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <Clock className="w-5 h-5 opacity-80" />
                              <span className="font-medium">{event.time}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <MapPin className="w-5 h-5 opacity-80" />
                              <span className="font-medium">{event.location}</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button 
                              size="lg"
                              className="bg-white/20 hover:bg-white/30 text-white border border-white/50 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                              data-testid={`button-saiba-mais-${event.id}`}
                            >
                              Saiba Mais
                            </Button>
                            <Button 
                              size="lg"
                              className="bg-white text-slate-800 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                              data-testid={`button-inscricao-${event.id}`}
                            >
                              Fazer Inscrição
                            </Button>
                          </div>
                        </div>

                        {/* Visual Element */}
                        <div className="hidden lg:flex items-center justify-center">
                          <div className="w-80 h-80 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <div className="w-64 h-64 bg-white/20 rounded-full flex items-center justify-center">
                              <Calendar className="w-32 h-32 text-white/60" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all duration-300 text-white"
              data-testid="carousel-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all duration-300 text-white"
              data-testid="carousel-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Navigation */}
            <div className="flex justify-center space-x-2 mt-8">
              {events.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-blue-600 scale-110' 
                      : 'bg-gray-400 hover:bg-gray-500'
                  }`}
                  data-testid={`carousel-dot-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}