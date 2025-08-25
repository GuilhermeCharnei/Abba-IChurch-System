import { Button } from "@/components/ui/button";
import { Heart, CreditCard, DollarSign, Users, ArrowRight, Shield, Gift, Globe } from "lucide-react";

export default function Doacoes() {
  const formasDoacao = [
    {
      titulo: "Dízimo",
      descricao: "10% da sua renda como gratidão e obediência a Deus",
      versiculo: "Malaquias 3:10",
      icon: Heart,
      beneficios: ["Bênção na sua vida financeira", "Honra a Deus com primícias", "Contribui para a obra de Deus"]
    },
    {
      titulo: "Ofertas",
      descricao: "Contribuição voluntária além do dízimo",
      versiculo: "2 Coríntios 9:7",
      icon: Gift,
      beneficios: ["Expressão de amor a Deus", "Coração generoso", "Investimento no Reino"]
    },
    {
      titulo: "Missões",
      descricao: "Apoio específico para evangelização e plantação de igrejas",
      versiculo: "Marcos 16:15",
      icon: Globe,
      beneficios: ["Participa da Grande Comissão", "Alcança vidas perdidas", "Expande o Reino de Deus"]
    }
  ];

  const projetos = [
    {
      nome: "Expansão do Templo",
      meta: "R$ 500.000",
      arrecadado: "R$ 320.000",
      porcentagem: 64,
      descricao: "Construção de um novo espaço para acomodar o crescimento da igreja",
      prazo: "Dezembro 2024"
    },
    {
      nome: "Projeto Social - Cestas Básicas",
      meta: "R$ 50.000",
      arrecadado: "R$ 35.000", 
      porcentagem: 70,
      descricao: "Distribuição mensal de cestas básicas para famílias necessitadas",
      prazo: "Projeto contínuo"
    },
    {
      nome: "Missões África",
      meta: "R$ 100.000",
      arrecadado: "R$ 25.000",
      porcentagem: 25,
      descricao: "Apoio aos missionários na plantação de igrejas no continente africano",
      prazo: "Junho 2024"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-20 h-20 mx-auto mb-6 text-blue-200" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Doações & Contribuições
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              "Cada um contribua segundo propôs no seu coração, não com tristeza ou por necessidade; 
              porque Deus ama ao que dá com alegria" - 2 Coríntios 9:7
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
            >
              Fazer Doação
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Princípios Bíblicos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Por que Contribuir?
              </h2>
              <p className="text-xl text-slate-600">
                A contribuição é um ato de adoração, gratidão e parceria com Deus
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {formasDoacao.map((forma, index) => {
                const IconComponent = forma.icon;
                return (
                  <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-2">
                        {forma.titulo}
                      </h3>
                      <p className="text-slate-600 mb-2">
                        {forma.descricao}
                      </p>
                      <p className="text-blue-600 font-semibold text-sm">
                        {forma.versiculo}
                      </p>
                    </div>

                    <div className="space-y-3 mb-6">
                      {forma.beneficios.map((beneficio, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-slate-700 text-sm">{beneficio}</span>
                        </div>
                      ))}
                    </div>

                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      Contribuir
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projetos Especiais */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Projetos Especiais
              </h2>
              <p className="text-xl text-slate-600">
                Participe de projetos específicos que fazem a diferença no Reino de Deus
              </p>
            </div>

            <div className="space-y-8">
              {projetos.map((projeto, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <h3 className="text-2xl font-bold text-slate-800 mb-3">
                        {projeto.nome}
                      </h3>
                      <p className="text-slate-600 mb-6">
                        {projeto.descricao}
                      </p>

                      <div className="flex items-center gap-6 text-sm text-slate-600 mb-6">
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1 text-green-600" />
                          Meta: {projeto.meta}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1 text-blue-600" />
                          Prazo: {projeto.prazo}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button className="bg-green-600 text-white hover:bg-green-700">
                          Doar para este Projeto
                        </Button>
                        <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                          Saber Mais
                        </Button>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6">
                      <div className="text-center mb-4">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          {projeto.porcentagem}%
                        </div>
                        <div className="text-sm text-slate-600">Arrecadado</div>
                      </div>

                      <div className="mb-4">
                        <div className="w-full bg-slate-200 rounded-full h-3 mb-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-300"
                            style={{ width: `${projeto.porcentagem}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-sm text-slate-600">
                          <span>{projeto.arrecadado}</span>
                          <span>{projeto.meta}</span>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-semibold text-slate-800">
                          Faltam: R$ {
                            (parseFloat(projeto.meta.replace('R$ ', '').replace('.', '')) - 
                             parseFloat(projeto.arrecadado.replace('R$ ', '').replace('.', ''))).toLocaleString('pt-BR')
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como Doar */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Como Fazer sua Doação
            </h2>
            <p className="text-xl text-slate-600 mb-12">
              Múltiplas formas seguras e práticas para você contribuir
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* PIX */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">PIX</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Transferência instantânea e sem taxas
                </p>
                <div className="bg-white rounded-lg p-3 text-center">
                  <code className="text-sm text-green-600 font-mono">
                    doacoes@abbaichurch.com
                  </code>
                </div>
              </div>

              {/* Cartão */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Cartão</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Débito ou crédito com total segurança
                </p>
                <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                  Doar Agora
                </Button>
              </div>

              {/* Depósito */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Depósito</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Transferência bancária tradicional
                </p>
                <Button variant="outline" className="w-full border-purple-200 text-purple-600 hover:bg-purple-50">
                  Ver Dados
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparência */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Shield className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Transparência Total
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Todas as doações são utilizadas com transparência e prestação de contas. 
              Relatórios financeiros disponíveis mensalmente para todos os membros.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold mb-2">100%</div>
                <div className="text-blue-100 text-sm">Transparência</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-2">Mensal</div>
                <div className="text-blue-100 text-sm">Relatórios</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-2">Auditoria</div>
                <div className="text-blue-100 text-sm">Independente</div>
              </div>
            </div>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Ver Relatórios Financeiros
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}