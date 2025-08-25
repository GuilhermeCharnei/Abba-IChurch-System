import Header from "@/components/PublicSite/Header";
import Hero from "@/components/PublicSite/Hero";
import About from "@/components/PublicSite/About";
import Mission from "@/components/PublicSite/Mission";
import Schedule from "@/components/PublicSite/Schedule";
import Gallery from "@/components/PublicSite/Gallery";
import Contact from "@/components/PublicSite/Contact";
import Footer from "@/components/PublicSite/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Stats Section */}
      <section className="relative bg-gradient-to-br from-background to-muted py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 tech-grid opacity-10"></div>
        
        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
              Nosso Alcance Digital
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Compartilhando a Bíblia Sagrada através de tecnologia moderna
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "2100+", label: "Visualizações", icon: "👁️" },
              { number: "102", label: "Inscritos", icon: "👥" },
              { number: "10k+", label: "Pessoas Alcançadas", icon: "🌍" }
            ].map((stat, index) => (
              <div key={index} className="text-center animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-300 border border-white/10 hover:border-primary/30">
                  <div className="text-4xl mb-4 animate-float" style={{animationDelay: `${index * 0.5}s`}}>
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <About />
      <Mission />
      <Schedule />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
