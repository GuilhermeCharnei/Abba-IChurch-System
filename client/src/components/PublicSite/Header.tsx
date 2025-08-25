import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const menuItems = [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Galeria de Fotos", href: "/galeria" },
    { label: "Culto da Palavra", href: "/culto" },
    { label: "Evento", href: "/eventos" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <>
      <header className="glass-effect sticky top-0 z-40 border-b border-white/10 backdrop-blur-lg animate-slide-down">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-18">
            <Link href="/" className="flex items-center space-x-4 animate-fade-in hover:opacity-90 transition-opacity">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden bg-white/10 border border-white/20 hover:scale-105 transition-transform duration-300">
                <img src="/abba-logo.png" alt="Abba International Church" className="w-10 h-10 object-cover rounded-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Abba International Church</h1>
                <p className="text-xs text-white/60">Portal Oficial</p>
              </div>
            </Link>
            
            <nav className="hidden lg:flex items-center space-x-6">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-white/80 hover:text-white font-medium transition-all duration-300 group py-2 ${
                    location === item.href ? 'text-white' : ''
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 ${
                    location === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </Link>
              ))}
              <Button
                onClick={handleLogin}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg border border-white/20"
                data-testid="button-area-restrita"
              >
                Área Restrita
              </Button>
            </nav>
            
            <button
              className="lg:hidden text-white"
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
        <div className="lg:hidden glass-effect border-b border-white/10">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left text-white/80 hover:text-white font-medium py-2 transition-colors ${
                  location === item.href ? 'text-white font-semibold' : ''
                }`}
                data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </Link>
            ))}
            <Button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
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