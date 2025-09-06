import Header from "@/components/PublicSite/Header";
import AboutChurch from "@/components/PublicSite/AboutChurch";
import Footer from "@/components/PublicSite/Footer";

export default function Sobre() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AboutChurch />
      <Footer />
    </div>
  );
}