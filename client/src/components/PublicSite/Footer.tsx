import { Heart, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      icon: Facebook,
      url: "https://www.facebook.com/abbainternationalfl",
      name: "Facebook",
      color: "hover:text-blue-600"
    },
    {
      icon: Instagram,
      url: "https://www.instagram.com/abbaichurch",
      name: "Instagram",
      color: "hover:text-pink-500"
    },
    {
      icon: Youtube,
      url: "https://www.youtube.com/@AbbaiChurch",
      name: "YouTube",
      color: "hover:text-red-600"
    }
  ];

  const quickLinks = [
    { label: "Sobre Nós", href: "/sobre" },
    { label: "Programação", href: "/culto" },
    { label: "Eventos", href: "/eventos" },
    { label: "Galeria", href: "/galeria" },
    { label: "Contato", href: "/contato" }
  ];

  return (
    <footer className="bg-slate-800 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Church Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 sm:gap-4 mb-6">
              <img
                src="/abba-logo.png"
                alt="Abba International Church"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-blue-400"
              />
              <div>
                <h3 className="text-lg sm:text-2xl font-bold text-white">Abba International Church</h3>
                <p className="text-blue-200 text-sm sm:text-base">Divulgando a Bíblia Sagrada</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6 text-sm sm:text-base">
              Nossa missão é divulgar a Bíblia Sagrada para todas as nações, 
              compartilhando a palavra de Deus através de conteúdo digital 
              inspirador que toca corações e transforma vidas.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-8 h-8 sm:w-10 sm:h-10 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 ${social.color} transition-all duration-300 hover:scale-110`}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:contato@abbaichurch.com" className="text-slate-300 hover:text-blue-400 transition-colors">
                  contato@abbaichurch.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-slate-300">Em breve</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5" />
                <div className="text-slate-300">
                  <div>4171 W Hillsboro Blvd, Suite 5</div>
                  <div>Coconut Creek, FL 33073</div>
                </div>
              </div>
            </div>

            {/* Schedule */}
            <div className="mt-8">
              <h5 className="text-lg font-semibold mb-4 text-white">Programação</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Domingo</span>
                  <span className="text-slate-300">9:30am • 11:30am</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Quarta-feira</span>
                  <span className="text-slate-300">8:00pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sexta-feira</span>
                  <span className="text-slate-300">8:30pm</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm mb-4 md:mb-0">
            © 2025 Abba International Church. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-red-500" />
            <span>para a glória de Deus</span>
          </div>
        </div>
      </div>
    </footer>
  );
}