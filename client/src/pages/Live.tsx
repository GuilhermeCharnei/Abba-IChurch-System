import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Play, Users, Tv, Smartphone } from "lucide-react";

export default function Live() {
  const cultos = [
    {
      nome: "Culto da Família",
      dia: "Domingo",
      horario: "10:30 AM - 12:45 PM",
      descricao: "Culto especial para toda família com mensagem e adoração",
      icone: "👨‍👩‍👧‍👦"
    },
    {
      nome: "Culto do Clamor",
      dia: "Quarta-feira",
      horario: "7:30 PM - 9:00 PM", 
      descricao: "Momento de oração, súplica e busca pela presença de Deus",
      icone: "🙏"
    },
    {
      nome: "Culto do Propósito",
      dia: "Sexta-feira",
      horario: "8:00 PM - 9:30 PM",
      descricao: "Culto focado no propósito de Deus para nossas vidas",
      icone: "🎯"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Tv className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Transmissão Ao Vivo
            </h1>
            <p className="text-xl text-red-100 mb-8 max-w-3xl mx-auto">
              Acompanhe nossos cultos de onde você estiver! Participe da nossa comunidade 
              online e experimente a presença de Deus conosco.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
              >
                <Play className="w-5 h-5 mr-2" />
                Assistir Agora
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-3"
              >
                <Smartphone className="w-5 h-5 mr-2" />
                Baixar App
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Programação dos Cultos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Programação dos Cultos
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Confira os horários dos nossos cultos e participe conosco ao vivo
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {cultos.map((culto, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-center">
                    <div className="text-4xl mb-4">{culto.icone}</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      {culto.nome}
                    </h3>
                    <div className="flex items-center justify-center text-blue-600 mb-2">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="font-medium">{culto.dia}</span>
                    </div>
                    <div className="flex items-center justify-center text-purple-600 mb-4">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm">{culto.horario}</span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {culto.descricao}
                    </p>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Assistir Live
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como Assistir */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Como Assistir
              </h2>
              <p className="text-xl text-slate-600">
                Várias formas de acompanhar nossos cultos
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Play className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">YouTube Live</h3>
                <p className="text-slate-600 mb-6">
                  Assista diretamente pelo nosso canal oficial no YouTube
                </p>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Ir para YouTube
                </Button>
              </div>

              <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Smartphone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">App ABBA</h3>
                <p className="text-slate-600 mb-6">
                  Baixe nosso app oficial e tenha acesso completo
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  Baixar App
                </Button>
              </div>

              <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Tv className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">Site Oficial</h3>
                <p className="text-slate-600 mb-6">
                  Acesse diretamente pelo nosso site oficial
                </p>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                  Assistir Aqui
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Users className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Junte-se à Nossa Comunidade Online
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Mais de 1000 pessoas já fazem parte da nossa família digital. 
              Venha você também experimentar a presença de Deus conosco!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
              >
                Participar Agora
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3"
              >
                Saber Mais
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}