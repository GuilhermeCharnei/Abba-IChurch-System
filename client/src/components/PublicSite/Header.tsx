import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, LogIn, ChevronDown } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Menu as HeadlessMenu } from "@headlessui/react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const menuItems = [
    { label: "HOME", href: "/" },
    { label: "Quem Somos", href: "/sobre" },
    { label: "Agenda", href: "/agenda" },
    { label: "Biblioteca", href: "/biblioteca" },
    { label: "Galeria", href: "/galeria" },
    { 
      label: "MAIS", 
      href: "#", 
      hasDropdown: true,
      submenu: [
        { label: "Ministérios", href: "/ministerios" },
        { label: "Mural de Oração", href: "/oracao" },
        { label: "Transmissão Ao Vivo", href: "/live" }
      ]
    },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <>
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3 hover:opacity-90 transition-opacity">
              <img
                src="/abba-logo.png"
                alt="Abba International Church"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-blue-100"
              />
              <div className="min-w-0">
                <h1 className="text-sm sm:text-lg lg:text-xl font-bold text-slate-800 truncate">Abba International Church</h1>
                <p className="text-xs sm:text-sm text-blue-600">Portal Oficial</p>
              </div>
            </Link>
            
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => (
                item.hasDropdown ? (
                  <HeadlessMenu key={item.label} as="div" className="relative inline-block text-left">
                    <div>
                      <HeadlessMenu.Button className="inline-flex w-full justify-center items-center text-slate-700 hover:text-blue-600 font-medium transition-colors">
                        {item.label}
                        <ChevronDown className="ml-1 h-4 w-4" aria-hidden="true" />
                      </HeadlessMenu.Button>
                    </div>
                    <HeadlessMenu.Items className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1">
                        {item.submenu?.map((subitem) => (
                          <HeadlessMenu.Item key={subitem.label}>
                            {({ active }) => (
                              <Link
                                href={subitem.href}
                                className={`${active ? 'bg-blue-50 text-blue-600' : 'text-slate-700'} group flex items-center px-4 py-2 text-sm font-medium transition-colors`}
                              >
                                {subitem.label}
                              </Link>
                            )}
                          </HeadlessMenu.Item>
                        ))}
                      </div>
                    </HeadlessMenu.Items>
                  </HeadlessMenu>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
                    data-testid={`nav-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </Link>
                )
              ))}
              <Button
                onClick={handleLogin}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold"
                data-testid="button-entrar"
              >
                <LogIn className="w-4 h-4 mr-2" />
                ENTRAR
              </Button>
            </nav>
            
            <button
              className="lg:hidden text-slate-700 hover:text-blue-600 p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg absolute top-full left-0 right-0 z-40">
            <div className="container mx-auto px-4 py-4 space-y-4 max-h-screen overflow-y-auto">
              {menuItems.map((item) => (
                item.hasDropdown ? (
                  <div key={item.label} className="space-y-2">
                    <div className="font-medium text-slate-800 py-2">{item.label}</div>
                    <div className="ml-4 space-y-1">
                      {item.submenu?.map((subitem) => (
                        <Link
                          key={subitem.label}
                          href={subitem.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-slate-600 hover:text-blue-600 py-1 text-sm transition-colors"
                        >
                          {subitem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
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
                )
              ))}
              <Button
                onClick={handleLogin}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4"
                data-testid="mobile-button-entrar"
              >
                <LogIn className="w-4 h-4 mr-2" />
                ENTRAR
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}