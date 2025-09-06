import { Button } from "@/components/ui/button";
import { Calendar, Play, Users, Sparkles, Zap, Heart } from "lucide-react";

export default function NewsSection() {
  const highlights = [
    {
      type: "series",
      title: "Efésios em Série",
      subtitle: "Teologia e Prática Cristã",
      description: "Mergulhe na carta aos Efésios e descubra a profundidade da teologia cristã aplicada à vida prática do discípulo.",
      date: "Série em andamento",
      action: "Assistir Episódios",
      gradient: "from-emerald-500 to-teal-600",
      icon: "📖",
      isNew: true
    },
    {
      type: "feature",
      title: "App Renovado",
      subtitle: "Experiência Aprimorada", 
      description: "Novo design, notificações inteligentes e mural de oração interativo para conectar nossa comunidade.",
      date: "Disponível agora",
      action: "Baixar App",
      gradient: "from-blue-500 to-purple-600",
      icon: "📱",
      isNew: false
    },
    {
      type: "mission",
      title: "Projeto Esperança",
      subtitle: "Transformando Vidas",
      description: "Nossa missão social alcançou 500 famílias. Junte-se a nós neste movimento de amor e solidariedade.",
      date: "Campanha ativa",
      action: "Participar",
      gradient: "from-pink-500 to-rose-500",
      icon: "❤️",
      isNew: false
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-purple-400/10 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-teal-400/10 rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-pink-400/10 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-yellow-400 mr-3 animate-pulse" />
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Destaques da Semana
              </h2>
              <Sparkles className="w-8 h-8 text-yellow-400 ml-3 animate-pulse" />
            </div>
            <p className="text-xl text-blue-100">
              Novidades que vão transformar sua caminhada espiritual
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="group relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105"
              >
                {/* Hover Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${highlight.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                {/* New Badge */}
                {highlight.isNew && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center animate-pulse">
                      <Zap className="w-3 h-3 mr-1" />
                      NOVO
                    </div>
                  </div>
                )}
                
                {/* Content */}
                <div className="relative p-8">
                  {/* Icon with animation */}
                  <div className="text-5xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {highlight.icon}
                  </div>
                  
                  {/* Type Badge */}
                  <div className="inline-block mb-4">
                    <span className={`px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r ${highlight.gradient} shadow-lg`}>
                      {highlight.type === 'series' ? '🎬 Nova Série' : 
                       highlight.type === 'feature' ? '⚡ Novidade' : 
                       '🤝 Projeto Social'}
                    </span>
                  </div>
                  
                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors duration-300">
                    {highlight.title}
                  </h3>
                  <h4 className="text-lg text-blue-200 mb-4 font-medium">
                    {highlight.subtitle}
                  </h4>
                  
                  {/* Description */}
                  <p className="text-white/80 text-sm leading-relaxed mb-6">
                    {highlight.description}
                  </p>
                  
                  {/* Date */}
                  <div className="flex items-center text-white/70 text-sm mb-6">
                    <Calendar className="w-4 h-4 mr-2" />
                    {highlight.date}
                  </div>
                  
                  {/* Action Button */}
                  <Button 
                    className={`w-full bg-gradient-to-r ${highlight.gradient} hover:shadow-xl transform group-hover:scale-105 transition-all duration-300 text-white border-0 font-semibold`}
                  >
                    {highlight.type === 'series' ? <Play className="w-4 h-4 mr-2" /> : 
                     highlight.type === 'feature' ? <Zap className="w-4 h-4 mr-2" /> : 
                     <Heart className="w-4 h-4 mr-2" />}
                    {highlight.action}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Timeline */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Próximos Eventos</h3>
              <p className="text-blue-100">Marque sua agenda para não perder</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center p-4 bg-white/10 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Conferência de Jovens</h4>
                  <p className="text-blue-200 text-sm">15-17 Março • Inscrições abertas</p>
                </div>
              </div>
              
              <div className="flex items-center p-4 bg-white/10 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Retiro de Casais</h4>
                  <p className="text-blue-200 text-sm">25-27 Abril • Vagas limitadas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-8 py-4 border border-white/20">
              <span className="text-white/90 mr-4 font-medium">Fique sempre conectado</span>
              <Button 
                size="sm"
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-lg"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Seguir no Instagram
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}