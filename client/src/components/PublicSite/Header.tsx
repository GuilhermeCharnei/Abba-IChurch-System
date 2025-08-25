import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="glass-effect sticky top-0 z-40 border-b border-white/10 backdrop-blur-lg animate-slide-down">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-18">
            <div className="flex items-center space-x-4 animate-fade-in">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden bg-white/10 border border-white/20 hover:scale-105 transition-transform duration-300">
                <img src="/abba-logo.png" alt="Abba International Church" className="w-10 h-10 object-cover rounded-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Abba International Church</h1>
                <p className="text-xs text-white/60">Portal Oficial</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="relative text-white/80 hover:text-white font-medium transition-all duration-300 group py-2"
                data-testid="nav-inicio"
              >
                Início
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="relative text-white/80 hover:text-white font-medium transition-all duration-300 group py-2"
                data-testid="nav-quem-somos"
              >
                Quem Somos
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('schedule')}
                className="relative text-white/80 hover:text-white font-medium transition-all duration-300 group py-2"
                data-testid="nav-programacao"
              >
                Programação
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="relative text-white/80 hover:text-white font-medium transition-all duration-300 group py-2"
                data-testid="nav-contato"
              >
                Contato
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></span>
              </button>
              <Button
                onClick={handleLogin}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg border border-white/20"
                data-testid="button-area-restrita"
              >
                Área Restrita
              </Button>
            </nav>
            
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-b shadow-lg">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-muted-foreground hover:text-primary font-medium py-2"
              data-testid="mobile-nav-inicio"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-muted-foreground hover:text-primary font-medium py-2"
              data-testid="mobile-nav-quem-somos"
            >
              Quem Somos
            </button>
            <button
              onClick={() => scrollToSection('schedule')}
              className="block w-full text-left text-muted-foreground hover:text-primary font-medium py-2"
              data-testid="mobile-nav-programacao"
            >
              Programação
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-muted-foreground hover:text-primary font-medium py-2"
              data-testid="mobile-nav-contato"
            >
              Contato
            </button>
            <Button
              onClick={handleLogin}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="mobile-button-area-restrita"
            >
              Área Restrita
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
