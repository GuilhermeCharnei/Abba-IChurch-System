import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Heart, Users, Globe, Calendar, Sparkles } from "lucide-react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);


  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="relative bg-gradient-to-br from-background to-muted py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 tech-grid opacity-5"></div>
        
        <div className="relative container mx-auto px-4">
          {/* Header */}
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
              Conheça a Abba International Church
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Uma Igreja estabelecida por Deus e que possui uma visão norteada pelo modelo eclesiástico bíblico, através do ensino da Palavra de Deus, trazendo no seu fundamento uma visão evangelística em cumprimento ao mandamento de Jesus.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Text Content */}
            <div className={`space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
              <div className="glass-effect rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Nossa Missão</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  "Alcançar o mundo para Cristo, uma pessoa de cada vez."
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Esta é a nossa declaração e a vontade de Deus quando estabeleceu: que cada membro, depois de 
                  firmado na Palavra, possa trabalhar e ajudar outros a fazer parte desse propósito. Alcançar vidas 
                  na presença de Deus, requer algo muito especial de nós: o AMOR.
                </p>
              </div>

              <div className="glass-effect rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-secondary to-primary rounded-xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Nosso Propósito</h2>
                </div>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>• Ser uma igreja relevante;</p>
                  <p>• Alcançar nossa comunidade, servindo, educando e transformando vidas;</p>
                  <p>• Trazer o mover sobrenatural de Deus através de cultos específicos que atendam a necessidade das pessoas e das famílias da nossa comunidade;</p>
                  <p>• Prestar assistência social aos necessitados;</p>
                  <p>• Alcançar os perdidos;</p>
                  <p>• Fazer de cada lar uma extensão da igreja.</p>
                </div>
              </div>
            </div>

            {/* Visual Element */}
            <div className={`${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
              <div className="relative">
                <div className="glass-effect rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
                        <BookOpen className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-muted-foreground font-medium">
                        Experiência Digital Imersiva
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Leadership Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nossa Liderança
              </h2>
              <p className="text-xl text-muted-foreground">
                Pastores dedicados ao serviço do Reino de Deus
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="glass-effect rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-all duration-300 max-w-2xl">
                <div className="aspect-video rounded-xl overflow-hidden mb-6">
                  <img 
                    src="@assets/imgi_129_200683373@N02_h_1756091148695.jpg" 
                    alt="Pastor Presidente e sua esposa - Liderança da Abba International Church"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Pastor Presidente e Esposa
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Liderança comprometida com a visão de alcançar o mundo para Cristo, 
                    guiando a igreja com amor, sabedoria e dedicação ao chamado divino.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Cultos Semanais
              </h2>
              <p className="text-xl text-muted-foreground">
                Venha adorar e crescer conosco em comunidade
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Domingo
                </h3>
                <h4 className="text-lg font-semibold text-primary mb-3">
                  Culto da Família
                </h4>
                <div className="text-muted-foreground leading-relaxed space-y-1">
                  <p>1º Culto: 9:30AM (Presencial e Ao Vivo)</p>
                  <p>2º Culto: 11:30AM (Presencial)</p>
                </div>
              </div>
              
              <div className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 border border-white/10 hover:border-primary/30 group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6 animate-glow">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Quarta-feira
                </h3>
                <h4 className="text-lg font-semibold text-primary mb-3">
                  Culto da Palavra
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  8:00PM (Presencial)
                </p>
              </div>
            </div>
          </div>

          {/* Valores Section */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              Nossos Valores
            </h2>
            <div className="glass-effect rounded-2xl p-8 border border-white/10 text-left">
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>• Valorizamos a igreja local como lugar escolhido por Deus para se manifestar, trazendo a nós a realidade do Reino e da Palavra;</p>
                <p>• Valorizamos a obra do Espírito Santo, seus dons e unção, como capacitação sobrenatural de Deus, necessário para o funcionamento do corpo de Cristo;</p>
                <p>• Valorizamos o IDE, a Grande Comissão (Mt 28:19-20), como sendo um dos maiores mandamentos e compromissos que Igreja deve cumprir e praticar;</p>
                <p>• Valorizamos o ensino das Escrituras, a Palavra de Deus, como instrumento insubstituível para o aperfeiçoamento de uma vida cristã equilibrada e moderada e para um ministério frutífero;</p>
                <p>• Valorizamos a autoridade do pastor como condutor da igreja local que irá prestar contas diante de Deus pelo exercício da sua autoridade;</p>
                <p>• Valorizamos a família como célula Máter da Igreja e da sociedade;</p>
                <p>• Valorizamos o batismo que traz às pessoas a oportunidade de sepultar o velho homem e nascer de novo como nova criatura em cristo;</p>
                <p>• Valorizamos a ceia do Senhor que traz a memória o sacrifício e nos faz participantes do corpo de Cristo;</p>
                <p>• Valorizamos todos os mandamentos e ordenanças de Deus deixados na sua Santa Palavra.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}