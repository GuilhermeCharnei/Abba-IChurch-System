import { Button } from "@/components/ui/button";
import { Calendar, Users, Heart, Gift, ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center text-white mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Faça Parte da Nossa Família
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Há várias formas de se conectar conosco e crescer espiritualmente. 
              Escolha a que mais faz sentido para você.
            </p>
          </div>

          {/* Cards de Ação */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            
            {/* Próximo Culto */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center text-white border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Próximo Culto</h3>
              <p className="text-blue-100 mb-6">
                Domingo, 10:30h<br />
                Culto da Família
              </p>
              <Button className="w-full bg-white text-blue-700 hover:bg-blue-50">
                Participar Online
              </Button>
            </div>

            {/* Conheça a Igreja */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center text-white border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Conheça Nossa Igreja</h3>
              <p className="text-blue-100 mb-6">
                Saiba mais sobre nossa<br />
                história e propósito
              </p>
              <Button 
                className="w-full bg-white/20 text-white border border-white/30 hover:bg-white/30 backdrop-blur-sm"
              >
                Quem Somos
              </Button>
            </div>

            {/* Doe Agora */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center text-white border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gift className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-4">Apoie Nossa Missão</h3>
              <p className="text-blue-100 mb-6">
                Contribua para levar a<br />
                Palavra a mais pessoas
              </p>
              <Button className="w-full bg-yellow-500 text-yellow-900 hover:bg-yellow-400">
                Doar Agora
              </Button>
            </div>
          </div>

          {/* Seção Principal de CTA */}
          <div className="bg-white rounded-3xl p-12 text-center shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="w-10 h-10 text-blue-600" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Cadastre-se para Receber Novidades
            </h3>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Seja o primeiro a saber sobre nossos eventos, cultos especiais e conteúdos inspiradores
            </p>

            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  className="flex-1 px-6 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl whitespace-nowrap"
                >
                  Cadastrar
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              <p className="text-sm text-slate-500 mt-4">
                Prometemos não enviar spam. Você pode cancelar a qualquer momento.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}