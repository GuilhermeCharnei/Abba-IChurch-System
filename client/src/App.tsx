import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/Landing";
import Sobre from "@/pages/Sobre";
import Agenda from "@/pages/Agenda";
import Biblioteca from "@/pages/Biblioteca";
import GaleriaPublica from "@/pages/GaleriaPublica";
import Oracao from "@/pages/Oracao";
import Grupos from "@/pages/Grupos";
import AppDownloadPage from "@/pages/AppDownload";
import Live from "@/pages/Live";
import Contact from "@/pages/Contact";
import Dashboard from "@/pages/Dashboard";
import Checkout from "@/pages/checkout";
import NotFound from "@/pages/not-found";
import Ministerios from "@/pages/Ministerios";
import EscolaBiblica from "@/pages/EscolaBiblica";
import Doacoes from "@/pages/Doacoes";
import Recursos from "@/pages/Recursos";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando Sistema...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      {!isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/sobre" component={Sobre} />
          <Route path="/agenda" component={Agenda} />
          <Route path="/biblioteca" component={Biblioteca} />
          <Route path="/galeria" component={GaleriaPublica} />
          <Route path="/oracao" component={Oracao} />
          <Route path="/grupos" component={Grupos} />
          <Route path="/app" component={AppDownloadPage} />
          <Route path="/live" component={Live} />
          <Route path="/contato" component={Contact} />
          <Route path="/ministerios" component={Ministerios} />
          <Route path="/escola-biblica" component={EscolaBiblica} />
          <Route path="/doacoes" component={Doacoes} />
          <Route path="/recursos" component={Recursos} />
          <Route path="/checkout/:eventId" component={Checkout} />
        </>
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/dashboard/:section?" component={Dashboard} />
          <Route path="/checkout/:eventId" component={Checkout} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
