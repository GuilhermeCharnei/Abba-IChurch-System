import { BookOpen, Heart, Globe, Users } from "lucide-react";

export default function ChurchHistory() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-blue-100 rounded-2xl mb-6">
              <BookOpen className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Nossa História
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Uma igreja que te acompanha onde quer que você esteja, oferecendo transmissões ao vivo, 
              app móvel e uma comunidade digital conectada pela fé
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* História Principal */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Nossa Missão</h3>
                </div>
                <p className="text-slate-700 leading-relaxed text-lg mb-6">
                  Ser uma igreja que acompanha você onde quer que esteja, oferecendo transmissões ao vivo 
                  dos nossos cultos, app móvel completo e uma comunidade digital onde todos podem 
                  participar, orar juntos e crescer na fé.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Utilizamos a tecnologia moderna para levar a mensagem do Evangelho a pessoas 
                  de diferentes culturas e idiomas, promovendo a unidade e o amor cristão através 
                  de plataformas digitais.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border border-purple-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Nossa Visão</h3>
                </div>
                <p className="text-slate-700 leading-relaxed text-lg">
                  Conectar pessoas de todas as partes do mundo através da tecnologia, oferecendo 
                  uma experiência de igreja completa e acessível, onde todos possam participar 
                  dos cultos, orar juntos e viver em comunidade, independente da localização.
                </p>
              </div>
            </div>

            {/* Características */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8">
                O que nos Define
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-2">Transmissões ao Vivo</h4>
                    <p className="text-slate-600 leading-relaxed">
                      Oferecemos transmissões ao vivo de todos os nossos cultos, permitindo que você 
                      participe onde quer que esteja, conectando pessoas do mundo todo.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-2">App Móvel Completo</h4>
                    <p className="text-slate-600 leading-relaxed">
                      Nosso aplicativo móvel oferece acesso completo aos cultos, muro de oração 
                      e agenda, disponível para iOS e Android.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 mb-2">Comunidade Digital</h4>
                    <p className="text-slate-600 leading-relaxed">
                      Conectamos pessoas através do muro de oração digital, criando uma 
                      comunidade global onde todos podem orar juntos e se apoiar mutuamente.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 rounded-3xl p-12 text-white">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Nosso Impacto Digital</h3>
              <p className="text-blue-100 text-lg">
                Através da tecnologia, alcançamos pessoas ao redor do mundo
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">2100+</div>
                <div className="text-blue-200">Visualizações no YouTube</div>
                <p className="text-slate-300 text-sm mt-2">Pessoas alcançadas com mensagens inspiradoras</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">102</div>
                <div className="text-blue-200">Inscritos</div>
                <p className="text-slate-300 text-sm mt-2">Comunidade crescendo constantemente</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">10k+</div>
                <div className="text-blue-200">Pessoas Alcançadas</div>
                <p className="text-slate-300 text-sm mt-2">Através de todas as plataformas digitais</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}