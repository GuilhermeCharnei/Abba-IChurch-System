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
      <header className="bg-card shadow-sm sticky top-0 z-40 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
                <img src="/abba-logo.png" alt="Abba International Church" className="w-10 h-10 object-cover" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Abba International Church</h1>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection('home')}
                className="text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="nav-inicio"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="nav-quem-somos"
              >
                Quem Somos
              </button>
              <button
                onClick={() => scrollToSection('schedule')}
                className="text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="nav-programacao"
              >
                Programação
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="nav-contato"
              >
                Contato
              </button>
              <Button
                onClick={handleLogin}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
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
