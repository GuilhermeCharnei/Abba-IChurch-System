import Header from "@/components/PublicSite/Header";
import EventsAgenda from "@/components/PublicSite/EventsAgenda";
import Footer from "@/components/PublicSite/Footer";

export default function Agenda() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-8">
        <EventsAgenda />
      </div>
      <Footer />
    </div>
  );
}