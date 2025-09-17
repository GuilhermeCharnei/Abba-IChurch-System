import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import banner images
import batismoImg from "@/assets/events/batismo-nas-aguas.jpg";
import clamorImg from "@/assets/events/clamor-meia-noite.jpg";
import cultoInfantilImg from "@/assets/events/culto-infantil.jpg";
import entreElasImg from "@/assets/events/entre-elas-your-story.jpg";
import casadosImg from "@/assets/events/casados-para-sempre.jpg";
import posRetiroImg from "@/assets/events/pos-retiro-jovens.jpg";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  speaker?: string;
}

export default function EventCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const events: Event[] = [
    {
      id: 1,
      title: "Clamor da Meia-noite",
      date: "19 de Setembro",
      time: "22:00h",
      location: "Igreja ABBA",
      description: "Vigília de oração e busca pela presença de Deus",
      speaker: "Pr. Jeozadaque Silva",
      image: clamorImg
    },
    {
      id: 2,
      title: "Pós-Retiro Jovens",
      date: "19 de Setembro",
      time: "20:00h",
      location: "ABBA Jovens",
      description: "Continuação do encontro especial para jovens",
      image: posRetiroImg
    },
    {
      id: 3,
      title: "Formatura Casados para Sempre",
      date: "4 de Outubro",
      time: "19:00h",
      location: "Igreja ABBA",
      description: "Celebração de formatura do curso para casais",
      image: casadosImg
    },
    {
      id: 4,
      title: "Conferência Entre Elas - Your Story",
      date: "11 de Outubro",
      time: "11:00h às 21:00h",
      location: "Igreja ABBA",
      description: "Conferência especial para mulheres 2025",
      image: entreElasImg
    },
    {
      id: 5,
      title: "Batismo nas Águas",
      date: "12 de Outubro",
      time: "A definir",
      location: "Igreja ABBA",
      description: "Batismo ministrado pelo Pr. José Soares e Gustavo Martins",
      image: batismoImg
    },
    {
      id: 6,
      title: "Culto Infantil Hallelujah",
      date: "31 de Outubro",
      time: "17:30h às 20:00h",
      location: "ABBA Kids",
      description: "Culto especial para crianças de 2 a 11 anos",
      image: cultoInfantilImg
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
    <div className="relative" data-testid="event-carousel-section">
      {/* Event Image - Mostrando imagem completa sem corte */}
      <div className="relative w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl">
        <img 
          src={events[currentSlide].image}
          alt={events[currentSlide].title}
          className="w-full h-auto object-contain max-h-[70vh] sm:max-h-[60vh]"
          loading="lazy"
          decoding="async"
        />
        
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        
        {/* Event Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4">
            <h4 className="text-xl sm:text-2xl font-bold mb-2 text-center">
              {events[currentSlide].title}
            </h4>
            {events[currentSlide].speaker && (
              <p className="text-yellow-300 text-sm font-semibold mb-2 text-center">
                {events[currentSlide].speaker}
              </p>
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
              <div className="text-center">
                <div className="font-semibold text-blue-200">📅 Data</div>
                <div className="text-white/90">{events[currentSlide].date}</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-blue-200">⏰ Horário</div>
                <div className="text-white/90">{events[currentSlide].time}</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-blue-200">📍 Local</div>
                <div className="text-white/90 text-xs">{events[currentSlide].location}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          data-testid="prev-button"
          aria-label="Evento anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          data-testid="next-button"
          aria-label="Próximo evento"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      
      {/* Dots Navigation */}
      <div className="flex justify-center mt-4 space-x-2">
        {events.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-blue-600 scale-125' 
                : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
            }`}
            aria-current={index === currentSlide ? 'true' : 'false'}
            aria-label={`Ir para evento ${index + 1}`}
            data-testid={`dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}