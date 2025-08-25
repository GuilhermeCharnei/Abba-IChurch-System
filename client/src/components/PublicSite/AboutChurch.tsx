import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Globe } from "lucide-react";

export default function AboutChurch() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Conteúdo */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Sobre a Abba International Church
              </h2>
              
              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Heart className="w-5 h-5 text-blue-600 mr-2" />
                    Nossa Missão
                  </h3>
                  <p className="text-slate-600 font-semibold mb-2">
                    "Alcançar o mundo para Cristo, uma pessoa de cada vez."
                  </p>
                  <p className="text-slate-600">
                    Esta é a nossa declaração e a vontade de Deus quando estabeleceu: que cada membro, depois de 
                    firmado na Palavra, possa trabalhar e ajudar outros a fazer parte desse propósito. Alcançar vidas 
                    na presença de Deus, requer algo muito especial de nós: o AMOR.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Users className="w-5 h-5 text-purple-600 mr-2" />
                    Nosso Propósito
                  </h3>
                  <div className="text-slate-600 space-y-2 text-sm">
                    <p>• Ser uma igreja relevante;</p>
                    <p>• Alcançar nossa comunidade, servindo, educando e transformando vidas;</p>
                    <p>• Trazer o mover sobrenatural de Deus através de cultos específicos;</p>
                    <p>• Prestar assistência social aos necessitados;</p>
                    <p>• Alcançar os perdidos;</p>
                    <p>• Fazer de cada lar uma extensão da igreja.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Globe className="w-5 h-5 text-indigo-600 mr-2" />
                    Nossos Valores
                  </h3>
                  <div className="text-slate-600 space-y-1 text-sm">
                    <p>• Valorizamos a igreja local como lugar escolhido por Deus;</p>
                    <p>• Valorizamos a obra do Espírito Santo e seus dons;</p>
                    <p>• Valorizamos o IDE, a Grande Comissão (Mt 28:19-20);</p>
                    <p>• Valorizamos o ensino das Escrituras;</p>
                    <p>• Valorizamos a família como célula Máter da Igreja.</p>
                  </div>
                </div>
              </div>

              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                Conheça Nossa História
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Foto do Pastor / Liderança */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
                <div className="w-48 h-48 rounded-xl mx-auto mb-6 overflow-hidden shadow-lg">
                  <img 
                    src="@assets/imgi_129_200683373@N02_h_1756091148695.jpg" 
                    alt="Pastor Presidente e sua esposa - Liderança da Abba International Church"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Pastor Presidente e Esposa</h3>
                <p className="text-slate-600 mb-4">
                  Liderança comprometida com a visão de alcançar o mundo para Cristo, 
                  guiando a igreja com amor, sabedoria e dedicação ao chamado divino.
                </p>
                <p className="text-blue-600 font-semibold">
                  "Ide por todo o mundo e pregai o evangelho a toda criatura" - Marcos 16:15
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}