import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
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
      description: "Uma noite especial de preparação espiritual para as mulheres"
    },
    {
      id: 2,
      title: "Clamor da Meia-noite",
      date: "19 de Setembro",
      time: "23:30h",
      location: "Igreja ABBA",
      description: "Vigília de oração e busca pela presença de Deus"
    },
    {
      id: 3,
      title: "Conferência dos Jovens",
      date: "5 de Outubro",
      time: "18:00h",
      location: "Auditório Principal",
      description: "Encontro especial para jovens com louvor e palavra"
    },
    {
      id: 4,
      title: "Seminário de Casais",
      date: "12 de Outubro",
      time: "19:30h",
      location: "Salão de Eventos",
      description: "Fortalecendo relacionamentos através da Palavra de Deus"
    },
    {
      id: 5,
      title: "Culto de Ação de Graças",
      date: "20 de Outubro",
      time: "10:00h",
      location: "Templo Central",
      description: "Celebrando as bênçãos de Deus em nossas vidas"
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
    <div className="p-4 sm:p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20" data-testid="event-carousel-section">
      {/* Header */}
      <div className="flex items-center justify-center mb-4">
        <Calendar className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-blue-300" />
        <h3 className="text-lg sm:text-xl font-semibold text-white">Próximos Eventos</h3>
      </div>

      {/* Event Content */}
      <div className="text-center">
        <div className="mb-4">
          <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {events[currentSlide].title}
          </h4>
          <p className="text-blue-100 text-sm sm:text-base opacity-90">
            {events[currentSlide].description}
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-sm mb-4">
          <div className="text-center">
            <div className="font-semibold text-blue-200">Data</div>
            <div className="text-white/90">{events[currentSlide].date}</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-blue-200">Horário</div>
            <div className="text-white/90">{events[currentSlide].time}</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-blue-200">Local</div>
            <div className="text-white/90 text-xs">{events[currentSlide].location}</div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevSlide}
            className="bg-white/20 hover:bg-white/30 p-1.5 rounded-full transition-colors"
            data-testid="prev-button"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex space-x-1">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? 'bg-white scale-110' : 'bg-white/40'
                }`}
                data-testid={`dot-${index}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="bg-white/20 hover:bg-white/30 p-1.5 rounded-full transition-colors"
            data-testid="next-button"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}