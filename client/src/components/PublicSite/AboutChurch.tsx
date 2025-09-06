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
                Conheça a Abba International Church
              </h2>
              
              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-lg text-slate-700 mb-4 font-medium">
                    Um canal dedicado a compartilhar a Bíblia Sagrada com todos os povos, promovendo a mensagem de amor e esperança através da tecnologia.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Heart className="w-5 h-5 text-blue-600 mr-2" />
                    Nossa Missão
                  </h3>
                  <p className="text-slate-600 font-semibold mb-2">
                    "Alcançar o mundo para Cristo, uma pessoa de cada vez."
                  </p>
                  <p className="text-slate-600">
                    Divulgar a Bíblia Sagrada para todas as nações através da tecnologia, 
                    conectando corações e transformando vidas com a Palavra de Deus.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Users className="w-5 h-5 text-purple-600 mr-2" />
                    Nossa Visão
                  </h3>
                  <div className="text-slate-600 space-y-2">
                    <p>Ser uma igreja que acompanha você onde quer que esteja, oferecendo experiências autênticas de adoração e comunhão tanto presencial quanto digital.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">2100+</div>
                        <div className="text-sm text-slate-600">Visualizações</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">102</div>
                        <div className="text-sm text-slate-600">Inscritos</div>
                      </div>
                      <div className="text-center p-4 bg-indigo-50 rounded-lg">
                        <div className="text-2xl font-bold text-indigo-600">10k+</div>
                        <div className="text-sm text-slate-600">Pessoas Alcançadas</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Globe className="w-5 h-5 text-indigo-600 mr-2" />
                    Nossos Princípios
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border border-slate-200 rounded-lg">
                      <h4 className="font-semibold text-slate-800 mb-2">Conteúdo Inspirador</h4>
                      <p className="text-sm text-slate-600">Vídeos que trazem ensinamentos e reflexões sobre a Bíblia Sagrada</p>
                    </div>
                    <div className="text-center p-4 border border-slate-200 rounded-lg">
                      <h4 className="font-semibold text-slate-800 mb-2">Acessibilidade Total</h4>
                      <p className="text-sm text-slate-600">Facilitamos o acesso à Palavra de Deus para todos os públicos e culturas</p>
                    </div>
                    <div className="text-center p-4 border border-slate-200 rounded-lg">
                      <h4 className="font-semibold text-slate-800 mb-2">Comunidade de Fé</h4>
                      <p className="text-sm text-slate-600">Conecte-se com outros que compartilham o amor pela Bíblia Sagrada</p>
                    </div>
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