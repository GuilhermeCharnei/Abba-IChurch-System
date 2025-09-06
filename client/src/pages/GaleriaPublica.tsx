import Header from "@/components/PublicSite/Header";
import MediaGallery from "@/components/PublicSite/MediaGallery";
import Footer from "@/components/PublicSite/Footer";

export default function GaleriaPublica() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-8">
        <MediaGallery />
      </div>
      <Footer />
    </div>
  );
}