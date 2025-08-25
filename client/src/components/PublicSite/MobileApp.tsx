import { Button } from "@/components/ui/button";
import { Smartphone, Play, Heart, Calendar, Download } from "lucide-react";

export default function MobileApp() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl mb-6">
              <Smartphone className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Leve a Igreja com Você
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Baixe nosso app e tenha acesso completo aos cultos, muro de oração e conteúdo 
              diretamente no seu celular, onde quer que você esteja
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* App Features */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Recursos do App</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 mb-2">Transmissões ao Vivo</h4>
                      <p className="text-slate-600">
                        Assista todos os cultos ao vivo: Culto da Família (Domingos 10:30), 
                        Culto do Clamor (Quartas 19:30) e Culto do Propósito (Sextas 20:00)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 mb-2">Muro de Oração</h4>
                      <p className="text-slate-600">
                        Compartilhe seus pedidos de oração e ore pelos pedidos de outros irmãos. 
                        A oração sincera é a forma mais pura de conversar com Deus.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 mb-2">Agenda Completa</h4>
                      <p className="text-slate-600">
                        Acompanhe nossa programação semanal e nunca perca um culto ou evento especial.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Section */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-12 text-white">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
                  <Download className="w-16 h-16" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Baixe Agora</h3>
                <p className="text-blue-100 mb-8 text-lg">
                  Disponível gratuitamente para iOS e Android
                </p>
                
                <div className="space-y-4">
                  <Button 
                    size="lg"
                    className="w-full bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl"
                    onClick={() => window.open('https://apps.apple.com/us/app/abba-international-church/id1604248267', '_blank')}
                  >
                    <span className="mr-3">📱</span>
                    Download para iOS
                  </Button>
                  <Button 
                    size="lg"
                    className="w-full bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl"
                    onClick={() => window.open('https://play.google.com/store/apps/details?id=com.inpeace.abbainternationalchurch.fl', '_blank')}
                  >
                    <span className="mr-3">🤖</span>
                    Download para Android
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-3xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Uma Igreja que te Acompanha
              </h3>
              <p className="text-slate-600 text-lg mb-6 max-w-2xl mx-auto">
                Com você em qualquer lugar, nossa igreja digital conecta pessoas de todo o mundo 
                através da fé e da tecnologia
              </p>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl"
                onClick={() => window.location.href = '/live'}
              >
                <Play className="w-5 h-5 mr-2" />
                Ver Transmissões ao Vivo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}