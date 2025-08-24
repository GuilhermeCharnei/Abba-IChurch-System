import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";

export default function Gallery() {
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
      url: "https://images.unsplash.com/photo-1537806817607-45d08e8291bc?auto=format&fit=crop&w=500&h=300",
      alt: "Bíblia aberta com João 3:16 destacado",
    },
    {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&h=300",
      alt: "Congregação durante culto de adoração",
    },
    {
      url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&h=300",
      alt: "Grupo de estudo bíblico em comunhão",
    },
  ];

  const imagesToShow = publicPhotos.length > 0 ? publicPhotos.slice(0, 6) : fallbackImages;

  return (
    <section id="gallery" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Galeria</h2>
          <p className="text-muted-foreground text-lg">Momentos especiais da nossa comunidade</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {imagesToShow.map((item: any, index: number) => (
            <Card 
              key={item.id || index} 
              className="relative overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={publicPhotos.length > 0 ? item.url : item.url}
                  alt={publicPhotos.length > 0 ? item.title : item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              {publicPhotos.length > 0 && item.title && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  {item.description && (
                    <p className="text-white/90 text-sm mt-1">{item.description}</p>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>
        
        {publicPhotos.length === 0 && (
          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Explore imagens que celebram a divulgação da Bíblia Sagrada.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
