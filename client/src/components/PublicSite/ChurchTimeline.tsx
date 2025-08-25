import { Button } from "@/components/ui/button";
import { Calendar, Play, Users, Globe, Smartphone, Heart } from "lucide-react";
import { useEffect, useState } from "react";

export default function ChurchTimeline() {
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Data de fundação da igreja (ajuste conforme necessário)
  const foundingDate = new Date('2020-01-01T00:00:00');

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - foundingDate.getTime();
      
      const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
      const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
      const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeElapsed({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const timelineEvents = [
    {
      year: "2020",
      title: "Fundação da Abba International Church",
      description: "Início da missão de levar a Palavra de Deus através da tecnologia digital",
      icon: Heart,
      color: "from-blue-500 to-blue-600"
    },
    {
      year: "2021",
      title: "Primeiras Transmissões Digitais",
      description: "Começamos a transmitir cultos ao vivo, conectando pessoas do mundo todo",
      icon: Play,
      color: "from-purple-500 to-purple-600"
    },
    {
      year: "2022",
      title: "Lançamento do App Móvel",
      description: "Criamos nosso aplicativo para iOS e Android, levando a igreja até você",
      icon: Smartphone,
      color: "from-indigo-500 to-indigo-600"
    },
    {
      year: "2023",
      title: "Muro de Oração Digital",
      description: "Implementamos o muro de oração, conectando corações em oração sincera",
      icon: Users,
      color: "from-pink-500 to-pink-600"
    },
    {
      year: "2024",
      title: "Expansão Global",
      description: "Alcançamos mais de 10.000 pessoas através de nossas plataformas digitais",
      icon: Globe,
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl mb-6">
              <Calendar className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
              Nossa Jornada
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Uma caminhada de fé e tecnologia, conectando corações e transformando vidas desde o nosso início
            </p>
          </div>

          {/* Contador de Tempo */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl p-8 mb-16 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Tempo de Caminhada
              </h3>
              <p className="text-blue-100 text-lg">
                Desde {foundingDate.toLocaleDateString('pt-BR')} até hoje
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{timeElapsed.years}</div>
                <div className="text-blue-100 text-sm">Anos</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{timeElapsed.months}</div>
                <div className="text-blue-100 text-sm">Meses</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{timeElapsed.days}</div>
                <div className="text-blue-100 text-sm">Dias</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{timeElapsed.hours}</div>
                <div className="text-blue-100 text-sm">Horas</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{timeElapsed.minutes}</div>
                <div className="text-blue-100 text-sm">Minutos</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-3xl font-bold">{timeElapsed.seconds}</div>
                <div className="text-blue-100 text-sm">Segundos</div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Linha central */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-indigo-400 h-full rounded-full"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Conteúdo */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100 hover:shadow-2xl transition-all duration-300">
                      <div className={`text-2xl font-bold bg-gradient-to-r ${event.color} bg-clip-text text-transparent mb-2`}>
                        {event.year}
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-4">
                        {event.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Ícone central */}
                  <div className="w-2/12 flex justify-center">
                    <div className={`w-16 h-16 bg-gradient-to-r ${event.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <event.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Espaço vazio do outro lado */}
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100">
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                Faça Parte da Nossa História
              </h3>
              <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
                Cada dia que passa, nossa comunidade cresce e mais vidas são transformadas. 
                Venha escrever sua história conosco!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl"
                  onClick={() => window.location.href = '/live'}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Assistir ao Vivo
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-blue-200 text-blue-700 hover:bg-blue-50 px-8 py-3 rounded-xl"
                  onClick={() => window.location.href = '/prayer'}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Muro de Oração
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}