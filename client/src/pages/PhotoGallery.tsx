import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export default function PhotoGallery() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const { data: mediaItems } = useQuery({
    queryKey: ["/api/media", { public_only: true }],
    queryFn: async () => {
      const response = await fetch("/api/media?public_only=true");
      return response.json();
    },
  });

  const publicPhotos = mediaItems?.filter((item: any) => item.type === "photo" && item.isPublic) || [];

  // Fallback images if no media items are available
  const fallbackImages = [
    {
      url: "https://images.unsplash.com/photo-1537806817607-45d08e8291bc?auto=format&fit=crop&w=800&h=600",
      alt: "Bíblia aberta com João 3:16 destacado",
      title: "Palavra Sagrada"
    },
    {
      url: "https://images.unsplash.com/photo-1692027860526-40d8477c8d74?auto=format&fit=crop&w=800&h=600",
      alt: "App YouVersion da Bíblia mostrando impacto digital",
      title: "Tecnologia Sagrada"
    },
    {
      url: "https://images.unsplash.com/photo-1645306180236-b7f65d1de407?auto=format&fit=crop&w=800&h=600",
      alt: "Bíblia aberta mostrando as Bem-aventuranças",
      title: "Ensinamentos"
    },
    {
      url: "https://images.unsplash.com/photo-1692690999890-26943b5533ed?auto=format&fit=crop&w=800&h=600",
      alt: "Passagem bíblica de Ezequiel",
      title: "Profecia"
    },
    {
      url: "https://images.unsplash.com/photo-1696927832616-b60e7dbdb0b1?auto=format&fit=crop&w=800&h=600",
      alt: "Texto bíblico de Ezequiel",
      title: "Escrituras"
    },
    {
      url: "https://images.unsplash.com/photo-1686628114632-3e56013d967b?auto=format&fit=crop&w=800&h=600",
      alt: "Cruz formada com letras sobre Bíblia aberta",
      title: "Boas Novas"
    }
  ];

  const imagesToShow = publicPhotos.length > 0 ? publicPhotos : fallbackImages;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="relative bg-gradient-to-br from-muted to-background py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 tech-grid opacity-5"></div>
        
        <div className="relative container mx-auto px-4">
          {/* Header */}
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
              Galeria de Fotos
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore imagens que celebram a divulgação da Bíblia Sagrada e nossa missão institucional
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {imagesToShow.map((item: any, index: number) => (
              <div
                key={item.id || index}
                className={`glass-effect rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={publicPhotos.length > 0 ? item.url : item.url}
                    alt={publicPhotos.length > 0 ? item.title : item.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="font-bold text-lg mb-2">
                      {publicPhotos.length > 0 ? item.title : item.title}
                    </h3>
                    {publicPhotos.length > 0 && item.description && (
                      <p className="text-sm text-white/90">{item.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {publicPhotos.length === 0 && (
            <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{animationDelay: '1s'}}>
              <div className="glass-effect rounded-xl px-6 py-4 inline-block border border-white/20">
                <p className="text-muted-foreground">
                  Explore imagens que celebram a divulgação da Bíblia Sagrada.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}