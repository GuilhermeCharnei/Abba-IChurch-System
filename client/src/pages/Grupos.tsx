import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { Users, MapPin, Clock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Grupos() {
  const grupos = [
    {
      nome: "Grupo de Jovens",
      descrição: "Para jovens de 16 a 30 anos que buscam crescer na fé",
      horario: "Sextas-feiras às 19:30",
      local: "Salão principal da igreja",
      lider: "Pr. João Silva",
      icone: "🔥"
    },
    {
      nome: "Grupo de Casais",
      descrição: "Fortalecendo matrimônios segundo a Palavra de Deus",
      horario: "Sábados às 19:00",
      local: "Sala de reuniões 2",
      lider: "Pr. Carlos e Ana Santos",
      icone: "💕"
    },
    {
      nome: "Grupo de Mulheres",
      descrição: "Ministério focado no crescimento espiritual feminino",
      horario: "Quartas-feiras às 14:00",
      local: "Sala de reuniões 1",
      lider: "Pra. Maria Oliveira",
      icone: "🌹"
    },
    {
      nome: "Grupo de Homens",
      descrição: "Homens de Deus, pais e líderes de família",
      horario: "Sábados às 7:00",
      local: "Pátio da igreja",
      lider: "Pr. Roberto Lima",
      icone: "⚔️"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Grupos de Crescimento
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Conecte-se com outros irmãos e cresça na fé através dos nossos grupos de crescimento espiritual
              </p>
            </div>

            {/* Grupos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {grupos.map((grupo, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">{grupo.icone}</div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">{grupo.nome}</h3>
                      <p className="text-slate-600">{grupo.descrição}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-slate-600">
                      <Clock className="w-4 h-4 mr-3 text-blue-600" />
                      <span>{grupo.horario}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="w-4 h-4 mr-3 text-green-600" />
                      <span>{grupo.local}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <Users className="w-4 h-4 mr-3 text-purple-600" />
                      <span>Líder: {grupo.lider}</span>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    <Heart className="w-4 h-4 mr-2" />
                    Participar do Grupo
                  </Button>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  Não encontrou o grupo ideal?
                </h3>
                <p className="text-slate-600 mb-6">
                  Entre em contato conosco e te ajudaremos a encontrar o grupo perfeito para sua caminhada espiritual
                </p>
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                  Falar com Liderança
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}