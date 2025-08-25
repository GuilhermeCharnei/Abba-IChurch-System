import Header from "@/components/PublicSite/Header";
import Hero from "@/components/PublicSite/Hero";
import Schedule from "@/components/PublicSite/Schedule";
import Gallery from "@/components/PublicSite/Gallery";
import Contact from "@/components/PublicSite/Contact";
import Footer from "@/components/PublicSite/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Sistema Preview Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ative o WEBSITE da sua igreja em 1 clique
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Com <strong>apenas 1 clique você ativa o site da sua igreja</strong>, customizado com suas cores.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Sistema Completo de Gestão
                    </h3>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        Cadastro de pessoas e membros
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                        Gestão de grupos e células
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        Controle financeiro completo
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        Agenda e eventos
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                        Galeria de mídias
                      </li>
                    </ul>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-6 text-white">
                      <img src="/abba-logo.png" alt="Abba International Church" className="w-16 h-16 mx-auto mb-4 rounded-lg object-cover bg-white p-1" />
                      <h4 className="text-lg font-bold mb-2">Abba International Church</h4>
                      <p className="text-sm opacity-90 mb-4">Sistema de Gestão Eclesiástica</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="bg-white/20 rounded p-2">
                          <div className="font-semibold">150+</div>
                          <div>Membros</div>
                        </div>
                        <div className="bg-white/20 rounded p-2">
                          <div className="font-semibold">12</div>
                          <div>Grupos</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Schedule />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
