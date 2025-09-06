import { Button } from "@/components/ui/button";
import { Target, Heart, Users, BookOpen, Calendar } from "lucide-react";

export default function AboutChurch() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Quem Somos
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Somos uma igreja estabelecida por Deus, fundamentada no modelo bíblico e 
              comprometida em viver e ensinar a Sua Palavra. Nossa visão é evangelística: 
              levar o Evangelho de Cristo a todas as pessoas, cumprindo o mandamento de Jesus.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column - Nosso Propósito e Missão */}
            <div>
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Nosso Propósito</h3>
                </div>
                
                <div className="space-y-3 text-slate-600 leading-relaxed">
                  <p>• Ser uma igreja relevante e atuante</p>
                  <p>• Alcançar a comunidade servindo, educando e transformando vidas</p>
                  <p>• Promover o mover sobrenatural de Deus através de cultos específicos que atendam às necessidades das famílias</p>
                  <p>• Prestar assistência social aos necessitados</p>
                  <p>• Fazer de cada lar uma extensão da igreja</p>
                  <p>• Ganhar os perdidos para Cristo</p>
                </div>
              </div>

              {/* Nossa Missão */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
                <div className="flex items-center mb-4">
                  <Heart className="w-6 h-6 text-blue-600 mr-3" />
                  <h4 className="text-xl font-bold text-slate-800">Nossa Missão</h4>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium mb-4">
                  "Alcançar o mundo para Cristo, uma pessoa de cada vez."
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Cremos que cada membro, firmado na Palavra, é chamado a ajudar outros a conhecerem Jesus. 
                  Esse chamado só pode ser cumprido por meio do amor, que é o maior mandamento de Cristo 
                  e a verdadeira marca dos Seus discípulos. (João 13:34-35; Romanos 13:9-10)
                </p>
              </div>
            </div>

            {/* Right Column - Nossos Valores */}
            <div>
              <div className="mb-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Nossos Valores</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    {
                      icon: "⛪",
                      title: "Igreja Local",
                      description: "Lugar escolhido por Deus para manifestar Seu Reino"
                    },
                    {
                      icon: "🕊️",
                      title: "Espírito Santo",
                      description: "Seus dons e unção são indispensáveis para o corpo de Cristo"
                    },
                    {
                      icon: "🌍",
                      title: "A Grande Comissão",
                      description: "Compromisso de ir e fazer discípulos em todas as nações (Mt 28:19-20)"
                    },
                    {
                      icon: "📖",
                      title: "Palavra de Deus",
                      description: "Ensino como base de uma vida cristã sólida e de um ministério frutífero"
                    },
                    {
                      icon: "👨‍💼",
                      title: "Autoridade Pastoral",
                      description: "Liderança como responsabilidade diante de Deus"
                    },
                    {
                      icon: "👨‍👩‍👧‍👦",
                      title: "Família",
                      description: "Célula essencial da Igreja e da sociedade"
                    },
                    {
                      icon: "💧",
                      title: "Batismo",
                      description: "Sepultar o velho homem e nascer de novo em Cristo"
                    },
                    {
                      icon: "🍞",
                      title: "Ceia do Senhor",
                      description: "Memória do sacrifício e participação no corpo de Cristo"
                    },
                    {
                      icon: "🙏",
                      title: "Obediência",
                      description: "Fidelidade a todos os mandamentos do Senhor"
                    }
                  ].map((value, index) => (
                    <div key={index} className="flex items-start p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                      <div className="text-xl mr-3 mt-1">{value.icon}</div>
                      <div>
                        <h5 className="font-semibold text-slate-800 mb-1">{value.title}</h5>
                        <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Grupos de Crescimento */}
          <div className="mt-16 bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 border border-blue-100">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Grupos de Crescimento</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Cremos que cada crente é chamado a ser ativo no Reino, não apenas um espectador. 
              Nossos dons foram dados para edificação mútua, e cada membro é um ganhador de almas. 
              Assim, cada casa se torna uma extensão da igreja e cada vida, uma oportunidade de 
              levar Cristo adiante.
            </p>
          </div>

          {/* Leadership Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                Nossos Pastores
              </h3>
              <p className="text-lg text-slate-600">
                Liderança comprometida em pastorear o rebanho com amor e dedicação
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-8 md:p-12 border border-purple-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6">
                      <span className="text-3xl text-white font-bold">A</span>
                    </div>
                    <h4 className="text-2xl font-bold text-slate-800 mb-3 text-center md:text-left">
                      Pr. Clewson Oliveira e Gisele Oliveira
                    </h4>
                    <p className="text-slate-600 leading-relaxed text-center md:text-left">
                      Clewson é Bacharel em Teologia e foi ordenado ao ministério pastoral em 
                      5 de setembro de 1992. Casado há 29 anos com Gisele, são pais de 
                      Victória e Nicholas.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                      <div className="flex items-center mb-3">
                        <BookOpen className="w-5 h-5 text-purple-600 mr-3" />
                        <span className="font-semibold text-slate-800">Formação</span>
                      </div>
                      <p className="text-slate-600 text-sm">Bacharel em Teologia</p>
                    </div>
                    
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                      <div className="flex items-center mb-3">
                        <Calendar className="w-5 h-5 text-blue-600 mr-3" />
                        <span className="font-semibold text-slate-800">Ordenação</span>
                      </div>
                      <p className="text-slate-600 text-sm">5 de setembro de 1992</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm">
                      <div className="flex items-center mb-3">
                        <Heart className="w-5 h-5 text-pink-600 mr-3" />
                        <span className="font-semibold text-slate-800">Família</span>
                      </div>
                      <p className="text-slate-600 text-sm">Casados há 29 anos, pais de Victória e Nicholas</p>
                    </div>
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