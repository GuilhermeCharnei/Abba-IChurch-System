import Header from "@/components/PublicSite/Header";
import PrayerWall from "@/components/PublicSite/PrayerWall";
import Footer from "@/components/PublicSite/Footer";

export default function Oracao() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-8">
        <PrayerWall />
      </div>
      <Footer />
    </div>
  );
}