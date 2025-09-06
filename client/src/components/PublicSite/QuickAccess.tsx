import { useState, useEffect, useRef } from "react";
import { Calendar, MapPin, Mail, BookOpen, Users, Heart, Play, Camera, ChevronRight, X, Building2, CalendarDays, Video, ImageIcon, MessageCircleHeart, Smartphone } from "lucide-react";

export default function QuickAccess() {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const quickLinks = [
    {
      icon: Building2,
      title: "Quem Somos",
      description: "Conheça nossa história, missão e valores",
      href: "/sobre",
      color: "from-slate-600 to-slate-800",
      gradient: "bg-gradient-to-br from-slate-50 to-slate-100",
      expandedContent: {
        subtitle: "Nossa História",
        details: "Descubra a jornada da Abba International Church e como Deus tem nos guiado ao longo dos anos.",
        features: ["Missão e Visão", "Liderança", "História da Igreja", "Nossos Valores"]
      }
    },
    {
      icon: CalendarDays,
      title: "Agenda de Eventos",
      description: "Confira nossos próximos cultos e eventos",
      href: "/culto",
      color: "from-amber-600 to-orange-700",
      gradient: "bg-gradient-to-br from-amber-50 to-orange-100",
      expandedContent: {
        subtitle: "Programação Semanal",
        details: "Confira todos os nossos cultos, eventos especiais e atividades programadas.",
        features: ["Cultos Semanais", "Eventos Especiais", "Conferências", "Retiros"]
      }
    },
    {
      icon: Video,
      title: "Biblioteca de Vídeos",
      description: "Acesse nossas séries bíblicas e ensinamentos",
      href: "/live",
      color: "from-emerald-600 to-teal-700",
      gradient: "bg-gradient-to-br from-emerald-50 to-teal-100",
      expandedContent: {
        subtitle: "Conteúdo Digital",
        details: "Acesse nossa biblioteca de cultos, ensinamentos e transmissões ao vivo.",
        features: ["Cultos ao Vivo", "Mensagens Gravadas", "Estudos Bíblicos", "Louvores"]
      }
    },
    {
      icon: ImageIcon,
      title: "Galeria",
      description: "Veja fotos dos nossos eventos e atividades",
      href: "/galeria",
      color: "from-violet-600 to-purple-700",
      gradient: "bg-gradient-to-br from-violet-50 to-purple-100",
      expandedContent: {
        subtitle: "Nossos Momentos",
        details: "Reviva os momentos especiais da nossa igreja através das nossas fotos.",
        features: ["Eventos da Igreja", "Batismos", "Conferências", "Atividades"]
      }
    },
    {
      icon: MessageCircleHeart,
      title: "Mural de Oração",
      description: "Compartilhe seus pedidos de oração",
      href: "/contato",
      color: "from-rose-600 to-pink-700",
      gradient: "bg-gradient-to-br from-rose-50 to-pink-100",
      expandedContent: {
        subtitle: "Mural de Oração",
        details: "Compartilhe seus pedidos de oração conosco e deixe que nossa igreja ore por você.",
        features: ["Pedidos de Oração", "Testemunhos", "Intercessão", "Apoio Espiritual"]
      }
    },
    {
      icon: Smartphone,
      title: "Baixe o App",
      description: "Tenha a igreja sempre com você",
      href: "/contato",
      color: "from-blue-600 to-indigo-700",
      gradient: "bg-gradient-to-br from-blue-50 to-indigo-100",
      expandedContent: {
        subtitle: "Aplicativo Mobile",
        details: "Baixe nosso app e tenha acesso a conteúdos exclusivos, transmissões e muito mais.",
        features: ["Transmissões ao Vivo", "Conteúdo Exclusivo", "Notificações", "Comunidade"]
      }
    }
  ];

  const getIconAnimation = (icon: any, index: number) => {
    const baseClasses = "w-8 h-8 text-white transition-all duration-500";
    
    switch (icon) {
      case Building2:
        return `${baseClasses} group-hover:animate-bounce`;
      case CalendarDays:
        return `${baseClasses} group-hover:animate-flip`;
      case Video:
        return `${baseClasses} group-hover:animate-pulse`;
      case ImageIcon:
        return `${baseClasses} group-hover:animate-flash`;
      case MessageCircleHeart:
        return `${baseClasses} group-hover:animate-heartbeat`;
      case Smartphone:
        return `${baseClasses} group-hover:animate-pulse`;
      default:
        return `${baseClasses} group-hover:animate-pulse`;
    }
  };

  const handleCardClick = (index: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (expandedCard === index) {
      setExpandedCard(null);
    } else {
      setExpandedCard(index);
    }
  };

  const handleExploreClick = (href: string, e: React.MouseEvent) => {
    e.stopPropagation();
    window.location.href = href;
  };

  return (
    <>
      <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_#1e293b_1px,_transparent_1px)] bg-[length:30px_30px]"></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 bg-clip-text text-transparent mb-4">
                Explore Nossa Comunidade
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Descubra todas as formas de se conectar e crescer espiritualmente conosco
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                const isExpanded = expandedCard === index;
                
                return (
                  <div
                    key={index}
                    className={`
                      group relative cursor-pointer transform transition-all duration-700 
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                      ${isExpanded ? 'scale-105 z-50' : 'hover:scale-105'}
                      ${isExpanded ? '' : 'hover:-translate-y-2'}
                    `}
                    style={{ 
                      animationDelay: `${index * 150}ms`,
                      transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
                    }}
                    onClick={(e) => handleCardClick(index, e)}
                  >
                    {/* Main Card */}
                    <div className={`
                      relative bg-white rounded-3xl p-8 shadow-lg border border-slate-100
                      transition-all duration-500 overflow-hidden
                      ${isExpanded ? 'shadow-2xl border-slate-200' : 'hover:shadow-xl group-hover:border-slate-200'}
                      ${isExpanded ? '' : 'hover:bg-slate-50/50'}
                    `}>
                      
                      {/* Radial Glow Effect */}
                      <div className={`
                        absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                        bg-gradient-radial from-white via-transparent to-transparent
                        ${isExpanded ? 'opacity-100' : ''}
                      `}></div>

                      {/* Icon Container */}
                      <div className="relative z-10">
                        <div className={`
                          w-16 h-16 bg-gradient-to-r ${link.color} rounded-2xl flex items-center justify-center mb-6
                          transition-all duration-500 relative overflow-hidden
                          ${isExpanded ? 'scale-110' : 'group-hover:scale-110'}
                        `}>
                          {/* Icon Glow */}
                          <div className={`
                            absolute inset-0 bg-gradient-to-r ${link.color} rounded-2xl blur-lg opacity-0 
                            transition-opacity duration-500
                            ${isExpanded ? 'opacity-60' : 'group-hover:opacity-60'}
                          `}></div>
                          
                          <Icon className={getIconAnimation(Icon, index)} />
                        </div>

                        <h3 className={`
                          text-xl font-bold text-slate-800 mb-3 transition-all duration-300
                          ${isExpanded ? 'text-slate-900' : 'group-hover:text-slate-900'}
                        `}>
                          {link.title}
                        </h3>
                        
                        <p className="text-slate-600 leading-relaxed mb-6">
                          {link.description}
                        </p>

                        {/* Explore Button */}
                        <button
                          onClick={(e) => handleExploreClick(link.href, e)}
                          className={`
                            inline-flex items-center text-sm font-semibold transition-all duration-300
                            relative overflow-hidden group/btn
                            ${isExpanded ? 'text-slate-800' : 'text-slate-600 group-hover:text-slate-800'}
                          `}
                        >
                          <span className="relative z-10">Explorar</span>
                          <ChevronRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1" />
                          
                          {/* Animated Underline */}
                          <div className={`
                            absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${link.color}
                            transition-all duration-300 
                            ${isExpanded ? 'w-full' : 'w-0 group-hover/btn:w-full'}
                          `}></div>
                        </button>
                      </div>
                    </div>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-3xl p-8 shadow-2xl border border-slate-200 z-40 animate-expandCard">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-slate-800 mb-2">
                              {link.expandedContent.subtitle}
                            </h4>
                            <p className="text-slate-600 text-sm leading-relaxed">
                              {link.expandedContent.details}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedCard(null);
                            }}
                            className="p-2 hover:bg-slate-100 rounded-full transition-colors duration-200"
                          >
                            <X className="w-4 h-4 text-slate-400" />
                          </button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 mt-6">
                          {link.expandedContent.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center text-sm text-slate-600">
                              <div className={`w-2 h-2 bg-gradient-to-r ${link.color} rounded-full mr-3`}></div>
                              {feature}
                            </div>
                          ))}
                        </div>

                        <button
                          onClick={(e) => handleExploreClick(link.href, e)}
                          className={`
                            w-full mt-6 py-3 px-6 bg-gradient-to-r ${link.color} text-white rounded-xl
                            font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105
                          `}
                        >
                          Visitar Seção
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Overlay when card is expanded */}
      {expandedCard !== null && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 transition-opacity duration-300"
          onClick={() => setExpandedCard(null)}
        />
      )}

    </>
  );
}