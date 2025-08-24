import { Button } from "@/components/ui/button";
import { ExternalLink, Users } from "lucide-react";

export default function Hero() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleYouTubeClick = () => {
    window.open("https://www.youtube.com/@abbainternationalchurch", "_blank");
  };

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-primary to-secondary text-primary-foreground py-20 min-h-[80vh] flex items-center"
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
        }}
      />
      
      <div className="relative container mx-auto px-4 text-center z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
          Divulgando a Bíblia Sagrada<br />
          para todos os povos
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 drop-shadow">
          Um canal dedicado a compartilhar a mensagem de amor e esperança através da Palavra de Deus
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={handleYouTubeClick}
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 text-lg"
            data-testid="button-youtube"
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            Assista no YouTube
          </Button>
          <Button
            onClick={handleLogin}
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3 text-lg"
            data-testid="button-area-membros"
          >
            <Users className="w-5 h-5 mr-2" />
            Área de Membros
          </Button>
        </div>
      </div>
    </section>
  );
}
