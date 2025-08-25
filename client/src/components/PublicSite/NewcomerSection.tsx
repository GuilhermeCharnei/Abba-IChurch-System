import { Button } from "@/components/ui/button";
import { Users, Heart, BookOpen } from "lucide-react";

export default function NewcomerSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-blue-100 rounded-2xl mb-6">
              <Heart className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Seja Bem-vindo!
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Faça parte de uma igreja que te acompanha onde quer que você esteja! Participe dos nossos cultos presenciais 
              ou assista às transmissões ao vivo através do nosso app ou site.
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Content */}
              <div className="p-8 lg:p-12">
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-6">
                  Seus Primeiros Passos
                </h3>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Assista aos Cultos ao Vivo</h4>
                      <p className="text-slate-600">Domingo: Culto da Família (10:30-12:45), Quarta: Culto do Clamor (19:30-21:00), Sexta: Culto do Propósito (20:00-21:30)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Baixe Nosso App</h4>
                      <p className="text-slate-600">Tenha acesso completo aos cultos, muro de oração e conteúdo diretamente no seu celular. Disponível para iOS e Android.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Faça um Pedido de Oração</h4>
                      <p className="text-slate-600">Compartilhe seus pedidos no nosso muro de oração e ore pelos pedidos de outros irmãos.</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl"
                    onClick={() => window.location.href = '/sobre'}
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    Ver Transmissões ao Vivo
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-2 border-blue-200 text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-xl"
                    onClick={() => window.location.href = '/contato'}
                  >
                    <Users className="w-5 h-5 mr-2" />
                    Acessar Muro de Oração
                  </Button>
                </div>
              </div>

              {/* Image */}
              <div className="relative min-h-[400px] lg:min-h-0">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                      <BookOpen className="w-16 h-16" />
                    </div>
                    <h4 className="text-2xl font-bold mb-4">Bíblia Sagrada</h4>
                    <p className="text-blue-100 max-w-sm">
                      Compartilhando a Palavra de Deus através de tecnologia moderna
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}