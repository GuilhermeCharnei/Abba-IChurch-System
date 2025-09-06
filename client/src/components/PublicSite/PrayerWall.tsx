import { Button } from "@/components/ui/button";
import { Heart, Send, Users, Clock } from "lucide-react";

export default function PrayerWall() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:50px_50px]"></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Mural de Oração
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              A oração sincera é a forma mais pura de conversar com Deus. Abra seu coração, 
              compartilhe seu pedido de oração e ore pelos outros em nosso mural virtual.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Prayer Request Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Send className="w-6 h-6 mr-3 text-pink-300" />
                Compartilhe seu Pedido
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-white/90 text-sm font-medium mb-2">
                    Seu Nome (opcional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="Digite seu nome..."
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:border-pink-300 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-white/90 text-sm font-medium mb-2">
                    Motivo de Oração
                  </label>
                  <textarea 
                    rows={4}
                    placeholder="Compartilhe seu pedido de oração..."
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:border-pink-300 focus:outline-none resize-none"
                  />
                </div>
                
                <Button 
                  size="lg"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Enviar Pedido de Oração
                </Button>
              </div>
            </div>

            {/* Right Side - Recent Prayers */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3 text-blue-300" />
                Pedidos Recentes
              </h3>
              
              <div className="space-y-4">
                {[
                  {
                    name: "Maria S.",
                    prayer: "Ore pela minha família e pela saúde da minha mãe. Que Deus nos abençoe com paz e cura.",
                    time: "2 horas atrás"
                  },
                  {
                    name: "João P.",
                    prayer: "Peço oração por uma nova oportunidade de trabalho. Que Deus abra as portas certas.",
                    time: "5 horas atrás"
                  },
                  {
                    name: "Ana L.",
                    prayer: "Gratidão pelas bênçãos recebidas. Que Deus continue guiando meus passos.",
                    time: "1 dia atrás"
                  }
                ].map((prayer, index) => (
                  <div 
                    key={index}
                    className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-semibold">
                            {prayer.name.charAt(0)}
                          </span>
                        </div>
                        <div className="ml-3">
                          <div className="text-white font-medium text-sm">{prayer.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center text-white/60 text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {prayer.time}
                      </div>
                    </div>
                    <p className="text-white/90 text-sm leading-relaxed">
                      {prayer.prayer}
                    </p>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="mt-3 text-pink-300 hover:text-pink-200 hover:bg-white/10"
                    >
                      <Heart className="w-4 h-4 mr-1" />
                      Orar junto
                    </Button>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-6">
                <Button 
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Ver Todos os Pedidos
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-white mb-4">
                "Orai uns pelos outros para que sareis"
              </h3>
              <p className="text-white/80 mb-6">
                Tiago 5:16 - Juntos somos mais fortes na presença de Deus
              </p>
              <Button 
                size="lg"
                className="bg-white text-purple-900 hover:bg-white/90"
              >
                Fazer Pedido de Oração
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}