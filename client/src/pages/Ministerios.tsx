import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, ArrowRight, Calendar, MapPin } from "lucide-react";

export default function Ministerios() {
  const ministerios = [
    {
      title: "Grupos de Crescimento",
      description: "Células que se reúnem em casas para estudo da Palavra, comunhão e evangelização",
      icon: Users,
      features: ["Estudo Bíblico Semanal", "Comunhão e Oração", "Evangelismo Pessoal", "Discipulado"],
      responsavel: "Liderança Local",
      horario: "Quartas e Sábados, 19:30h"
    },
    {
      title: "Ministério de Louvor",
      description: "Adoração e música que prepara corações para receber a Palavra de Deus",
      icon: Heart,
      features: ["Ensaios Semanais", "Ministração nos Cultos", "Adoração Espontânea", "Formação Musical"],
      responsavel: "Ministério de Música",
      horario: "Domingos, 9:00h (ensaio)"
    },
    {
      title: "Ministério Infantil",
      description: "Ensinando as crianças sobre o amor de Jesus de forma lúdica e educativa",
      icon: Heart,
      features: ["Escola Bíblica Infantil", "Atividades Recreativas", "Valores Cristãos", "Desenvolvimento Espiritual"],
      responsavel: "Tia Sarah e Equipe",
      horario: "Domingos, 10:30h"
    },
    {
      title: "Ministério de Intercessão",
      description: "Grupo dedicado à oração e intercessão pela igreja e pelas nações",
      icon: Globe,
      features: ["Madrugadas de Oração", "Jejum e Oração", "Intercessão Profética", "Guerra Espiritual"],
      responsavel: "Ministério de Oração",
      horario: "Quartas, 19:30h"
    }
  ];

  const gruposCelulas = [
    {
      nome: "Célula Centro",
      lider: "Pr. João Silva",
      endereco: "Rua das Flores, 123 - Centro",
      dia: "Quarta-feira",
      horario: "19:30h",
      contato: "(11) 98765-4321"
    },
    {
      nome: "Célula Zona Norte",
      lider: "Líder Maria Santos",
      endereco: "Av. Paulista, 456 - Zona Norte",
      dia: "Sábado",
      horario: "19:00h",
      contato: "(11) 91234-5678"
    },
    {
      nome: "Célula Online",
      lider: "Líder Pedro Costa",
      endereco: "Plataforma Digital",
      dia: "Sexta-feira",
      horario: "20:00h",
      contato: "online@abbaichurch.com"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Ministérios Abba
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Cada membro é um ministro. Descubra como você pode servir e crescer 
              espiritualmente através dos nossos ministérios e grupos de crescimento.
            </p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
            >
              Quero Participar
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Ministérios Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Nossos Ministérios
              </h2>
              <p className="text-xl text-slate-600">
                Cada um com seu dom específico, servindo ao corpo de Cristo
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {ministerios.map((ministerio, index) => {
                const IconComponent = ministerio.icon;
                return (
                  <div key={index} className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start gap-6 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">
                          {ministerio.title}
                        </h3>
                        <p className="text-slate-600">
                          {ministerio.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-semibold text-slate-800 mb-2">Atividades:</h4>
                        <ul className="space-y-1">
                          {ministerio.features.map((feature, idx) => (
                            <li key={idx} className="text-slate-600 text-sm flex items-center">
                              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2 text-blue-600" />
                          {ministerio.responsavel}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-purple-600" />
                          {ministerio.horario}
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      Participar deste Ministério
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Grupos de Células */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Grupos de Crescimento
              </h2>
              <p className="text-xl text-slate-600">
                "Cada casa uma extensão da igreja" - Participe de uma célula perto de você
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gruposCelulas.map((grupo, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">
                    {grupo.nome}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{grupo.lider}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{grupo.endereco}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{grupo.dia}, {grupo.horario}</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button 
                      size="sm"
                      className="w-full bg-blue-600 text-white hover:bg-blue-700 text-sm"
                    >
                      Participar desta Célula
                    </Button>
                    <p className="text-xs text-slate-500 mt-2">
                      Contato: {grupo.contato}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Servir?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              "Cada um administre aos outros o dom que recebeu, como bons despenseiros da multiforme graça de Deus" - 1 Pedro 4:10
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Falar com um Líder
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Ver Todos os Ministérios
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}