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
      
      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">2100+</div>
              <div className="text-muted-foreground">Visualizações</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">102</div>
              <div className="text-muted-foreground">Inscritos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Vídeos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10k+</div>
              <div className="text-muted-foreground">Pessoas Alcançadas</div>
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
