import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Mail, Facebook, Instagram, Youtube, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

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
    <section id="contact" className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-white">Entre em Contato</h2>
            <p className="text-xl text-white/90">Estamos aqui para você</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-6 text-white">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-white/80" />
                    <span className="text-white">Contato@abbaichurch.com</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Facebook className="w-6 h-6 text-white/80" />
                    <a
                      href="https://www.facebook.com/abbainternationalfl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-white/80 transition-colors"
                      data-testid="link-facebook"
                    >
                      Facebook
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Instagram className="w-6 h-6 text-white/80" />
                    <a
                      href="https://www.instagram.com/abbaichurch"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-white/80 transition-colors"
                      data-testid="link-instagram"
                    >
                      Instagram
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Youtube className="w-6 h-6 text-white/80" />
                    <a
                      href="https://www.youtube.com/@abbainternationalchurch"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-white/80 transition-colors"
                      data-testid="link-youtube"
                    >
                      YouTube
                    </a>
                  </div>
                </div>
              </div>

              <Card className="bg-white/10 backdrop-blur border-white/20">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-white mb-3">Horários de Atendimento</h4>
                  <div className="space-y-2 text-white/90 text-sm">
                    <div className="flex justify-between">
                      <span>Segunda a Sexta:</span>
                      <span>9h às 17h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado:</span>
                      <span>9h às 12h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Domingo:</span>
                      <span>8h às 13h</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="bg-white/10 backdrop-blur border-white/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-6 text-white">Envie sua Mensagem</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      type="text"
                      name="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50"
                      data-testid="input-contact-name"
                    />
                    <Input
                      type="email"
                      name="email"
                      placeholder="Seu e-mail"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50"
                      data-testid="input-contact-email"
                    />
                    <Textarea
                      name="message"
                      placeholder="Sua mensagem"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:border-white/50 resize-none"
                      data-testid="textarea-contact-message"
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-white text-primary hover:bg-white/90 font-semibold"
                      data-testid="button-send-message"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin mr-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Enviar Mensagem
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
