import Header from "@/components/PublicSite/Header";
import AppDownload from "@/components/PublicSite/AppDownload";
import Footer from "@/components/PublicSite/Footer";

export default function AppDownloadPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-8">
        <AppDownload />
      </div>
      <Footer />
    </div>
  );
}