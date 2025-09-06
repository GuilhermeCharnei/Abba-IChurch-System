import Header from "@/components/PublicSite/Header";
import Footer from "@/components/PublicSite/Footer";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      details: "4171 W Hillsboro Blvd, Suite 5\nCoconut Creek, FL 33073",
      gradient: "from-blue-500 to-purple-600"
    },
    {
      icon: Phone,
      title: "Telefone",
      details: "Em breve mais informações",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      icon: Mail,
      title: "Email",
      details: "contato@abbaichurch.com",
      gradient: "from-pink-500 to-red-600"
    }
  ];

  const socialLinks = [
    {
      icon: Facebook,
      name: "Facebook",
      url: "https://www.facebook.com/abbainternationalfl",
      color: "text-blue-600"
    },
    {
      icon: Instagram,
      name: "Instagram", 
      url: "https://www.instagram.com/abbaichurch",
      color: "text-pink-500"
    },
    {
      icon: Youtube,
      name: "YouTube",
      url: "https://www.youtube.com/@abbainternationalchurch",
      color: "text-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="relative bg-gradient-to-br from-muted to-background py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 tech-grid opacity-5"></div>
        
        <div className="relative container mx-auto px-4">
          {/* Header */}
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
              Contato
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Entre em contato conosco. Será um prazer ouvi-lo e ajudá-lo em sua jornada espiritual
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
              <div className="glass-effect rounded-2xl p-8 border border-white/10">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Envie sua Mensagem
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Nome
                      </label>
                      <Input 
                        placeholder="Seu nome completo"
                        className="glass-effect border-white/20 text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted-foreground mb-2">
                        Email
                      </label>
                      <Input 
                        type="email"
                        placeholder="seu@email.com"
                        className="glass-effect border-white/20 text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Assunto
                    </label>
                    <Input 
                      placeholder="Assunto da sua mensagem"
                      className="glass-effect border-white/20 text-foreground placeholder:text-muted-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">
                      Mensagem
                    </label>
                    <Textarea 
                      placeholder="Escreva sua mensagem aqui..."
                      rows={6}
                      className="glass-effect border-white/20 text-foreground placeholder:text-muted-foreground resize-none"
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  >
                    Enviar Mensagem
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Contact Details */}
              <div className={`space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="glass-effect rounded-2xl p-6 border border-white/10 hover:scale-105 transition-all duration-300 group">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {item.details}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Schedule */}
              <div className={`glass-effect rounded-2xl p-6 border border-white/10 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.6s'}}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    Programação Semanal
                  </h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Domingo</span>
                    <span className="text-foreground font-medium">9:30am e 11:30am</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quarta-feira</span>
                    <span className="text-foreground font-medium">8:00pm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sexta-feira</span>
                    <span className="text-foreground font-medium">8:30pm</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className={`glass-effect rounded-2xl p-6 border border-white/10 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.8s'}}>
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Siga-nos nas Redes Sociais
                </h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="glass-effect border-white/20 hover:scale-110 transition-all duration-300"
                        onClick={() => window.open(social.url, "_blank")}
                      >
                        <Icon className={`w-5 h-5 ${social.color}`} />
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}