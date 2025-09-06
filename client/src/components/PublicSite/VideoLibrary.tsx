import { Button } from "@/components/ui/button";
import { Play, Youtube, BookOpen, Eye, X } from "lucide-react";
import { useState } from "react";

export default function VideoLibrary() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const videoSeries = [
    {
      title: "Efésios em Série: Teologia e Prática Cristã",
      description: "Mergulhe na carta aos Efésios e descubra a profundidade da teologia cristã aplicada à vida prática",
      thumbnail: "https://img.youtube.com/vi/zKOl7xc2pBY/maxresdefault.jpg",
      videoId: "zKOl7xc2pBY",
      episodes: 8,
      views: "1.2K"
    },
    {
      title: "Vivendo o Sobrenatural",
      description: "Descubra como viver uma vida sobrenatural no poder do Espírito Santo",
      thumbnail: "https://img.youtube.com/vi/imGaLSghGE0/maxresdefault.jpg", 
      videoId: "imGaLSghGE0",
      episodes: 6,
      views: "980"
    },
    {
      title: "O Fim dos Tempos",
      description: "Estudo profético sobre os últimos dias e a segunda vinda de Cristo",
      thumbnail: "https://img.youtube.com/vi/Buvl2bevJws/maxresdefault.jpg",
      videoId: "Buvl2bevJws", 
      episodes: 10,
      views: "1.5K"
    }
  ];

  const latestVideos = [
    {
      title: "Efésios em Série - Episódio Mais Recente",
      description: "Teologia e prática cristã fundamentada na Palavra",
      thumbnail: "https://img.youtube.com/vi/zKOl7xc2pBY/maxresdefault.jpg",
      videoId: "zKOl7xc2pBY",
      uploadDate: "2 dias atrás",
      duration: "45:30"
    },
    {
      title: "Vivendo o Sobrenatural - Novo Episódio",
      description: "Caminhando no poder do Espírito Santo",
      thumbnail: "https://img.youtube.com/vi/imGaLSghGE0/maxresdefault.jpg",
      videoId: "imGaLSghGE0",
      uploadDate: "5 dias atrás",
      duration: "38:45"
    },
    {
      title: "O Fim dos Tempos - Episódio Recente",
      description: "Compreendendo os sinais dos últimos dias",
      thumbnail: "https://img.youtube.com/vi/Buvl2bevJws/maxresdefault.jpg",
      videoId: "Buvl2bevJws",
      uploadDate: "1 semana atrás",
      duration: "52:15"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Youtube className="w-8 h-8 text-red-600 mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                Biblioteca de Vídeos
              </h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Acesse nossa coleção completa de estudos bíblicos, séries temáticas e cultos transmitidos
            </p>
          </div>

          {/* Nova Série Section */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center">
                <BookOpen className="w-6 h-6 text-blue-600 mr-2" />
                Nova Série
              </h3>
              <Button 
                variant="outline" 
                onClick={() => window.open('https://www.youtube.com/@abbainternationalchurch', '_blank')}
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                <Youtube className="w-4 h-4 mr-2" />
                Ver no YouTube
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {videoSeries.map((series, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-300"
                >
                  <div className="relative group cursor-pointer">
                    <img 
                      src={series.thumbnail}
                      alt={series.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-black/70 text-white text-sm px-2 py-1 rounded">
                      {series.episodes} episódios
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-slate-800 mb-2">{series.title}</h4>
                    <p className="text-slate-600 text-sm mb-4">{series.description}</p>
                    <div className="flex items-center justify-between text-sm text-slate-500">
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {series.views} visualizações
                      </div>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Assistir Série
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Últimos Cultos */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center">
              <Play className="w-6 h-6 text-purple-600 mr-2" />
              Últimos Cultos
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestVideos.map((video, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200"
                >
                  <div className="relative group cursor-pointer">
                    <img 
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="font-semibold text-slate-800 mb-1 text-sm">{video.title}</h4>
                    <p className="text-slate-600 text-xs mb-2">{video.description}</p>
                    <div className="text-xs text-slate-500">
                      {video.uploadDate}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Button 
              size="lg"
              onClick={() => window.open('https://www.youtube.com/@abbainternationalchurch', '_blank')}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4"
            >
              <Youtube className="w-6 h-6 mr-3" />
              Inscreva-se no Canal
            </Button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-bold text-slate-800">Assistir Vídeo</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSelectedVideo(null)}
                className="text-slate-500 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}