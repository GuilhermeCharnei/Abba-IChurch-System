import { Button } from "@/components/ui/button";
import { Youtube, Headphones, Play, ExternalLink } from "lucide-react";

export default function DigitalContent() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Conteúdo Digital
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Acesse nossas transmissões ao vivo, baixe nosso app e faça parte da nossa comunidade digital onde quer que você esteja
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* YouTube Section */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center">
                  <Youtube className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">YouTube</h3>
                  <p className="text-blue-100">Canal Abba International Church</p>
                </div>
              </div>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Assista aos nossos cultos ao vivo direto pelo YouTube. Transmitimos todos os cultos: Culto da Família (Domingos), 
                Culto do Clamor (Quartas) e Culto do Propósito (Sextas).
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">2100+</div>
                  <div className="text-blue-200 text-sm">Visualizações</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">102</div>
                  <div className="text-blue-200 text-sm">Inscritos</div>
                </div>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white py-3 rounded-xl"
                onClick={() => window.open('https://www.youtube.com/@abbainternationalchurch', '_blank')}
              >
                <Play className="w-5 h-5 mr-2" />
                Assistir no YouTube
              </Button>
            </div>

            {/* Audio Content */}
            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center">
                    <Headphones className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Mensagens em Áudio</h3>
                    <p className="text-blue-100">Ouça onde estiver</p>
                  </div>
                </div>
                <p className="text-blue-100 mb-6 leading-relaxed">
                  Acesse nossas mensagens em formato de áudio através de plataformas de podcast e streaming.
                </p>
                <Button 
                  variant="outline"
                  className="w-full border-2 border-white/30 text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:border-transparent py-3 rounded-xl"
                >
                  <Headphones className="w-5 h-5 mr-2" />
                  Em Breve
                </Button>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <h4 className="text-xl font-bold mb-4">Alcance Digital</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">10k+</div>
                    <div className="text-blue-200 text-sm">Pessoas Alcançadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">3</div>
                    <div className="text-blue-200 text-sm">Plataformas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-8">Siga-nos nas Redes Sociais</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 px-6 py-3 rounded-xl"
                onClick={() => window.open('https://www.facebook.com/abbainternationalfl', '_blank')}
              >
                Facebook
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 px-6 py-3 rounded-xl"
                onClick={() => window.open('https://www.instagram.com/abbaichurch', '_blank')}
              >
                Instagram
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 px-6 py-3 rounded-xl"
                onClick={() => window.open('https://www.youtube.com/@abbainternationalchurch', '_blank')}
              >
                YouTube
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}