import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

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
    <div className="relative rounded-2xl overflow-hidden border border-white/20" data-testid="event-carousel-section">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${events[currentSlide].image})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
      
      {/* Content */}
      <div className="relative z-10 p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-center mb-4">
          <Calendar className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-blue-300" />
          <h3 className="text-lg sm:text-xl font-semibold text-white">Próximos Eventos</h3>
        </div>

        {/* Event Content */}
        <div className="text-center">
          <div className="mb-4">
            <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2 drop-shadow-lg">
              {events[currentSlide].title}
            </h4>
            {events[currentSlide].speaker && (
              <p className="text-blue-200 text-sm sm:text-base font-semibold mb-1">
                {events[currentSlide].speaker}
              </p>
            )}
            <p className="text-blue-100 text-sm sm:text-base opacity-90 drop-shadow">
              {events[currentSlide].description}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-sm mb-4">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-2">
              <div className="font-semibold text-blue-200">Data</div>
              <div className="text-white/90 font-medium">{events[currentSlide].date}</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-2">
              <div className="font-semibold text-blue-200">Horário</div>
              <div className="text-white/90 font-medium">{events[currentSlide].time}</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-2">
              <div className="font-semibold text-blue-200">Local</div>
              <div className="text-white/90 font-medium text-xs">{events[currentSlide].location}</div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={prevSlide}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors backdrop-blur-sm"
              data-testid="prev-button"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
              {events.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/70'
                  }`}
                  data-testid={`dot-${index}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors backdrop-blur-sm"
              data-testid="next-button"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}