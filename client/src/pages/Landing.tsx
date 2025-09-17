import Header from "@/components/PublicSite/Header";
import EventCarousel from "@/components/PublicSite/EventCarousel";
import Footer from "@/components/PublicSite/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CalendarDays, Video, Building2, ImageIcon, MessageCircleHeart, Smartphone, Heart, Users, Play, ExternalLink, DollarSign, BookOpen, Globe } from "lucide-react";

export default function Landing() {
  const quickAccessCards = [
    {
      title: "Central do Membro",
      description: "Acesse sua área pessoal",
      href: "/login",
      icon: Users,
      color: "from-blue-600 to-blue-800"
    },
    {
      title: "Contribuições",
      description: "Dízimos e ofertas online", 
      href: "/contribuicoes",
      icon: DollarSign,
      color: "from-green-600 to-green-800"
    },
    {
      title: "Materiais",
      description: "Download de estudos bíblicos",
      href: "/materiais",
      icon: BookOpen,
      color: "from-purple-600 to-purple-800"
    },
    {
      title: "Missões",
      description: "Invista em missões mundiais",
      href: "/missoes", 
      icon: Globe,
      color: "from-orange-600 to-orange-800"
    },
    {
      title: "Galeria de Fotos",
      description: "Fotos dos nossos eventos",
      href: "/galeria",
      icon: ImageIcon,
      color: "from-pink-600 to-pink-800"
    },
    {
      title: "Central de Ajuda", 
      description: "Tire suas dúvidas",
      href: "/ajuda",
      icon: Heart,
      color: "from-red-600 to-red-800"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <EventCarousel />
      
      {/* Conheça nossa Igreja - Com background escuro */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:50px_50px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Conheça Nossa Igreja
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Descubra aqui os seus primeiros passos com a gente!
              Venha fazer parte da família Abba International Church.
            </p>
            <Button 
              size="lg"
              className="bg-white/20 border-2 border-white/50 text-white hover:bg-white hover:text-slate-900 px-8 py-4 text-lg rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-xl backdrop-blur-sm"
              onClick={() => window.location.href = '/sobre'}
              data-testid="button-conhecer-igreja"
            >
              Acesse Aqui
              <ExternalLink className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Cards de Acesso Rápido - Estilo PIB */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
              {quickAccessCards.map((card, index) => {
                const IconComponent = card.icon;
                return (
                  <Link key={index} href={card.href}>
                    <div className="group bg-white rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center cursor-pointer hover:-translate-y-1">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${card.color} rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-800 mb-1 sm:mb-2 group-hover:text-blue-600 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Seção YouTube/Spotify - Similar ao PIB */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                  Você sabia que pode acompanhar as mensagens da ABBA no YouTube?
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Toda semana novas mensagens são publicadas. Siga a Abba International Church no YouTube 
                  ou clique no link abaixo para conferir nossa biblioteca de ensinamentos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg"
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                    onClick={() => window.open('https://www.youtube.com/@AbbaiChurch', '_blank')}
                    data-testid="button-youtube"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Ver no YouTube
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-2 border-slate-300 hover:bg-slate-50 px-8 py-3 rounded-xl font-semibold transition-all duration-300"
                    onClick={() => window.location.href = '/biblioteca'}
                    data-testid="button-biblioteca"
                  >
                    Ver Biblioteca
                  </Button>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-80 h-80 bg-gradient-to-br from-red-500 to-red-700 rounded-3xl flex items-center justify-center shadow-2xl">
                  <Play className="w-24 h-24 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Quer receber TODAS AS NOVIDADES da Abba International Church?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Cadastre-se e fique por dentro de tudo que acontece em nossa igreja
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  className="flex-1 px-4 py-3 rounded-xl border-0 text-slate-800 placeholder-slate-500"
                  data-testid="input-newsletter-email"
                />
                <Button 
                  className="bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                  data-testid="button-newsletter-submit"
                >
                  Cadastrar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}