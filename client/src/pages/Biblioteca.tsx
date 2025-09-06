import Header from "@/components/PublicSite/Header";
import VideoLibrary from "@/components/PublicSite/VideoLibrary";
import Footer from "@/components/PublicSite/Footer";

export default function Biblioteca() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-8">
        <VideoLibrary />
      </div>
      <Footer />
    </div>
  );
}