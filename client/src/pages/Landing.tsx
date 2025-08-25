import Header from "@/components/PublicSite/Header";
import Hero from "@/components/PublicSite/Hero";
import AboutChurch from "@/components/PublicSite/AboutChurch";
import EventsAgenda from "@/components/PublicSite/EventsAgenda";
import NewsSection from "@/components/PublicSite/NewsSection";
import MediaGallery from "@/components/PublicSite/MediaGallery";
import CallToAction from "@/components/PublicSite/CallToAction";
import Footer from "@/components/PublicSite/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <AboutChurch />
      <EventsAgenda />
      <NewsSection />
      <MediaGallery />
      <CallToAction />
      <Footer />
    </div>
  );
}