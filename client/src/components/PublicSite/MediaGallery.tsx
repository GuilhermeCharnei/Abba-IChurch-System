import { Button } from "@/components/ui/button";
import { Play, Image, Users, Heart } from "lucide-react";

export default function MediaGallery() {
  const mediaItems = [
    {
      type: "image",
      title: "Culto da Família",
      description: "Momentos especiais de adoração em família",
      category: "Cultos",
      icon: "🙏"
    },
    {
      type: "video", 
      title: "Batismo nas Águas",
      description: "Celebrando novas vidas em Cristo",
      category: "Eventos",
      icon: "💧"
    },
    {
      type: "image",
      title: "Campanha Solidária", 
      description: "Comunidade unida em ação social",
      category: "Social",
      icon: "❤️"
    },
    {
      type: "video",
      title: "Culto do Clamor",
      description: "Noite de oração e intercessão",
      category: "Cultos", 
      icon: "🔥"
    },
    {
      type: "image",
      title: "Conferência de Jovens",
      description: "Jovens apaixonados por Jesus",
      category: "Eventos",
      icon: "🎉"
    },
    {
      type: "image",
      title: "Escola Bíblica",
      description: "Crescendo no conhecimento da Palavra",
      category: "Ensino",
      icon: "📖"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Nossa Galeria
            </h2>
            <p className="text-xl text-slate-600">
              Veja os momentos especiais da nossa comunidade
            </p>
          </div>

          {/* Grid de Mídia */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {mediaItems.map((item, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 h-48 flex items-center justify-center">
                  <div className="text-6xl">{item.icon}</div>
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-all">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-slate-800 ml-1" />
                      </div>
                    </div>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 text-slate-700 text-sm font-medium px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                {/* Conteúdo */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg border border-blue-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Image className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                Galeria de Fotos
              </h3>
              <p className="text-slate-600 mb-6">
                Veja todas as fotos dos nossos eventos, cultos e atividades da comunidade.
              </p>
              <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                Ver Todas as Fotos
              </Button>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-lg border border-purple-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                Vídeos dos Cultos
              </h3>
              <p className="text-slate-600 mb-6">
                Assista novamente aos cultos anteriores e compartilhe com quem você ama.
              </p>
              <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white">
                Assistir Vídeos
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}