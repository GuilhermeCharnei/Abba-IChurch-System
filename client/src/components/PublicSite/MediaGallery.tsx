import { Button } from "@/components/ui/button";
import { Play, Youtube } from "lucide-react";

export default function MediaGallery() {
  const latestServices = [
    {
      title: "Culto da Família - Domingo",
      date: "Janeiro 2025",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      type: "live",
      duration: "1:20:45"
    },
    {
      title: "Culto da Palavra - Gênesis",
      date: "Esta semana",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      type: "study",
      duration: "45:30"
    },
    {
      title: "Culto dos Jovens",
      date: "Sexta passada",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      type: "youth",
      duration: "52:15"
    },
    {
      title: "Conferência Especial",
      date: "Dezembro 2024",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      type: "special",
      duration: "2:10:30"
    },
    {
      title: "Culto da Família - Natal",
      date: "Dezembro 2024",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      type: "live",
      duration: "1:35:20"
    },
    {
      title: "Série João - Capítulo 3",
      date: "Dezembro 2024",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      type: "study",
      duration: "48:12"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'live': return 'from-red-500 to-pink-500';
      case 'study': return 'from-blue-500 to-purple-500';
      case 'youth': return 'from-green-500 to-teal-500';
      case 'special': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'live': return 'Culto ao Vivo';
      case 'study': return 'Estudo Bíblico';
      case 'youth': return 'Culto Jovem';
      case 'special': return 'Evento Especial';
      default: return 'Culto';
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Galeria dos Últimos Cultos
            </h2>
            <p className="text-xl text-slate-600">
              Reviva os momentos especiais dos nossos cultos transmitidos
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestServices.map((service, index) => (
              <div 
                key={index}
                className="group relative aspect-video bg-slate-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* Thumbnail */}
                <img 
                  src={service.thumbnail}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
                
                {/* Type Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getTypeColor(service.type)}`}>
                    {getTypeLabel(service.type)}
                  </span>
                </div>
                
                {/* Duration */}
                <div className="absolute top-4 right-4">
                  <span className="px-2 py-1 bg-black/70 text-white text-xs rounded">
                    {service.duration}
                  </span>
                </div>
                
                {/* Content */}
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="font-semibold mb-1 text-sm">{service.title}</h3>
                  <p className="text-xs text-white/80">{service.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
              onClick={() => window.open('https://www.youtube.com/@abbainternationalchurch', '_blank')}
            >
              <Youtube className="w-5 h-5 mr-2" />
              Ver Todos no YouTube
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}