import Header from "@/components/PublicSite/Header";
import Hero from "@/components/PublicSite/Hero";
import NewcomerSection from "@/components/PublicSite/NewcomerSection";
import ChurchHistory from "@/components/PublicSite/ChurchHistory";
import QuickAccess from "@/components/PublicSite/QuickAccess";
import DigitalContent from "@/components/PublicSite/DigitalContent";
import MobileApp from "@/components/PublicSite/MobileApp";
import Newsletter from "@/components/PublicSite/Newsletter";
import Footer from "@/components/PublicSite/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <NewcomerSection />
      <ChurchHistory />
      <QuickAccess />
      <DigitalContent />
      <MobileApp />
      <Newsletter />
      <Footer />
    </div>
  );
}