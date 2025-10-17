import Header from "@/components/PublicSite/Header";
import Hero from "@/components/PublicSite/Hero";
import CallToAction from "@/components/PublicSite/CallToAction";
import Footer from "@/components/PublicSite/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CalendarDays, Video, Building2, ImageIcon, MessageCircleHeart, Smartphone, Shield } from "lucide-react";

export default function Landing() {
  const quickLinks = [
    {
      title: "Quem Somos",
      description: "Conheça nossa história, missão e valores",
      href: "/sobre",
      icon: Building2,
      color: "from-slate-600 to-slate-800"
    },
    {
      title: "Agenda de Eventos",
      description: "Confira nossos próximos cultos e eventos",
      href: "/agenda",
      icon: CalendarDays,
      color: "from-amber-600 to-orange-700"
    },
    {
      title: "Biblioteca de Vídeos",
      description: "Acesse nossas séries bíblicas e ensinamentos",
      href: "/biblioteca",
      icon: Video,
      color: "from-emerald-600 to-teal-700"
    },
    {
      title: "Galeria",
      description: "Veja fotos dos nossos eventos e atividades",
      href: "/galeria",
      icon: ImageIcon,
      color: "from-violet-600 to-purple-700"
    },
    {
      title: "Mural de Oração",
      description: "Compartilhe seus pedidos de oração",
      href: "/oracao",
      icon: MessageCircleHeart,
      color: "from-rose-600 to-pink-700"
    },
    {
      title: "Baixe o App",
      description: "Tenha a igreja sempre com você",
      href: "/app",
      icon: Smartphone,
      color: "from-blue-600 to-indigo-700"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Quick Access Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Explore Nossa Igreja
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto px-4">
                Descubra tudo o que a ABBA International Church tem para oferecer
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {quickLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <Link key={index} href={link.href}>
                    <div className="group bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                      <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r ${link.color} rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-slate-600 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
                        {link.description}
                      </p>
                      <div className="flex items-center text-blue-600 group-hover:text-blue-700 font-medium text-sm sm:text-base">
                        <span>Explorar</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      
      <CallToAction />
      <Footer />
      
      {/* Admin Login Link - Fixed Position */}
      <a href="/academyabba">
        <div className="fixed bottom-4 right-4 z-50">
          <Button
            variant="outline"
            size="sm"
            className="shadow-lg bg-white/90 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-all"
            data-testid="button-admin-login"
          >
            <Shield className="w-4 h-4 mr-2" />
            Admin Login
          </Button>
        </div>
      </a>
    </div>
  );
}