import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Mail, Facebook, Instagram, Youtube, Send, Phone, Clock, Globe } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Mensagem enviada!",
        description: "Obrigado pelo seu contato. Responderemos em breve.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact" className="relative bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground py-20 overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-10"></div>
      <div className="relative container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Entre em Contato</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">Estamos aqui para você através dos canais digitais mais modernos</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className={`space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.2s'}}>
              <div>
                <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Canais Digitais</h3>
                <div className="space-y-6">
                  <div className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-300 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-white font-medium">Contato@abbaichurch.com</span>
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-300 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                        <Facebook className="w-6 h-6 text-white" />
                      </div>
                      <a
                        href="https://www.facebook.com/abbainternationalfl"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-blue-200 transition-colors font-medium"
                        data-testid="link-facebook"
                      >
                        Facebook - Abba International
                      </a>
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-300 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Instagram className="w-6 h-6 text-white" />
                      </div>
                      <a
                        href="https://www.instagram.com/abbaichurch"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-pink-200 transition-colors font-medium"
                        data-testid="link-instagram"
                      >
                        Instagram - @abbaichurch
                      </a>
                    </div>
                  </div>
                  <div className="glass-effect rounded-xl p-4 hover:scale-105 transition-all duration-300 border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                        <Youtube className="w-6 h-6 text-white" />
                      </div>
                      <a
                        href="https://www.youtube.com/@abbainternationalchurch"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-red-200 transition-colors font-medium"
                        data-testid="link-youtube"
                      >
                        YouTube - Canal Oficial
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-effect rounded-2xl p-6 border border-white/20 hover:border-white/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white text-lg">Atendimento Digital</h4>
                </div>
                <div className="space-y-3 text-white/90">
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="font-medium">Segunda a Sexta:</span>
                    <span className="text-white">9h às 17h</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="font-medium">Sábado:</span>
                    <span className="text-white">9h às 12h</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Domingo:</span>
                    <span className="text-white">8h às 13h</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{animationDelay: '0.4s'}}>
              <div className="glass-effect rounded-2xl p-8 border border-white/20 hover:border-white/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">Mensagem Digital</h3>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    type="text"
                    name="name"
                    placeholder="Seu nome"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50 rounded-xl h-12 transition-all duration-300"
                    data-testid="input-contact-name"
                  />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Seu e-mail"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50 rounded-xl h-12 transition-all duration-300"
                    data-testid="input-contact-email"
                  />
                  <Textarea
                    name="message"
                    placeholder="Sua mensagem"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50 resize-none rounded-xl transition-all duration-300"
                    data-testid="textarea-contact-message"
                  />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-white to-blue-100 text-primary hover:from-white/90 hover:to-blue-100/90 font-bold py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                    data-testid="button-send-message"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin mr-3" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-3" />
                        Enviar Mensagem
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
