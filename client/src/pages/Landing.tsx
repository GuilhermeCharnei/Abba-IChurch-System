import Header from "@/components/PublicSite/Header";
import Hero from "@/components/PublicSite/Hero";
import Footer from "@/components/PublicSite/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}