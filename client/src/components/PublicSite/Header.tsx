import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Users } from "lucide-react";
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
    { label: "Galeria", href: "/galeria" },
    { label: "Cultos", href: "/culto" },
    { label: "Eventos", href: "/eventos" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <>
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center space-x-4 hover:opacity-90 transition-opacity">
              <img
                src="/abba-logo.png"
                alt="Abba International Church"
                className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
              />
              <div>
                <h1 className="text-xl font-bold text-slate-800">Abba International Church</h1>
                <p className="text-sm text-blue-600">Portal Oficial</p>
              </div>
            </Link>
            
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-slate-700 hover:text-blue-600 font-medium transition-all duration-300 py-2 ${
                    location === item.href ? 'text-blue-600 font-semibold' : ''
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${
                    location === item.href ? 'w-full' : 'w-0 hover:w-full'
                  }`}></span>
                </Link>
              ))}
              <Button
                onClick={handleLogin}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105"
                data-testid="button-area-restrita"
              >
                <Users className="w-4 h-4 mr-2" />
                Área de Membros
              </Button>
            </nav>
            
            <button
              className="lg:hidden text-slate-700 hover:text-blue-600"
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="container mx-auto px-4 py-4 space-y-4">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full text-left text-slate-700 hover:text-blue-600 font-medium py-2 transition-colors ${
                    location === item.href ? 'text-blue-600 font-semibold' : ''
                  }`}
                  data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                onClick={handleLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4"
                data-testid="mobile-button-area-restrita"
              >
                <Users className="w-4 h-4 mr-2" />
                Área de Membros
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}