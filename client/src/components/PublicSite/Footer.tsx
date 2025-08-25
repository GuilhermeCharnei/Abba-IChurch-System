import { Heart, Sparkles, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-primary via-secondary to-accent text-white py-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 tech-grid opacity-10"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-4">
        <div className="text-center">
          {/* Logo Section */}
          <div className="animate-fade-in mb-8">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center overflow-hidden glass-effect border border-white/20 hover:scale-110 transition-transform duration-300 animate-glow">
                <img src="/abba-logo.png" alt="Abba International Church" className="w-12 h-12 object-cover rounded-xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                  Abba International Church
                </h3>
                <p className="text-white/70 text-sm">Portal Digital Oficial</p>
              </div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="animate-slide-up mb-8" style={{animationDelay: '0.2s'}}>
            <p className="text-xl text-white/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Divulgando a Bíblia Sagrada para todos os povos através da tecnologia moderna
            </p>
            
            {/* Tech Features */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="glass-effect rounded-xl px-4 py-2 border border-white/20 hover:border-white/40 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span className="text-sm font-medium">Alcance Global</span>
                </div>
              </div>
              <div className="glass-effect rounded-xl px-4 py-2 border border-white/20 hover:border-white/40 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Tecnologia Avançada</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="animate-fade-in border-t border-white/20 pt-8" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center justify-center gap-2 text-white/80">
              <span>© 2025 by Abba International Church.</span>
              <span>Desenvolvido com</span>
              <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
              <span>para a glória de Deus</span>
            </div>
            <p className="text-white/60 text-sm mt-2">
              Todos os direitos reservados - Plataforma digital de evangelização
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
