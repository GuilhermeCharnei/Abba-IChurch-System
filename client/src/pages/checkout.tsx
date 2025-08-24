import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, ArrowLeft } from 'lucide-react';

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

const CheckoutForm = ({ event }: { event: any }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/?payment=success`,
      },
    });

    setIsProcessing(false);

    if (error) {
      toast({
        title: "Falha no Pagamento",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Pagamento Realizado com Sucesso!",
        description: "Seu ingresso foi enviado por email com QR Code para entrada.",
      });
      setTimeout(() => {
        setLocation('/');
      }, 3000);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/')}
            className="mb-4"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Event Details */}
          <Card>
            <CardHeader>
              <CardTitle>Detalhes do Evento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{event.title}</h3>
                  {event.requiresPayment && (
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="default">Evento Pago</Badge>
                      <span className="text-2xl font-bold text-primary">
                        {formatCurrency(Number(event.price))}
                      </span>
                    </div>
                  )}
                </div>

                {event.description && (
                  <p className="text-muted-foreground">{event.description}</p>
                )}

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">
                        {new Date(event.startDate).toLocaleDateString('pt-BR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(event.startDate).toLocaleTimeString('pt-BR', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>

                  {event.location && (
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                      <span className="text-foreground">{event.location}</span>
                    </div>
                  )}

                  {event.maxAttendees && (
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-muted-foreground" />
                      <span className="text-foreground">
                        Vagas limitadas: {event.maxAttendees} pessoas
                      </span>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">O que está incluído:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Acesso completo ao evento</li>
                    <li>• QR Code para entrada</li>
                    <li>• Confirmação por email</li>
                    <li>• Suporte da organização</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Finalizar Compra</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-foreground">Ingresso - {event.title}</span>
                    <span className="font-bold text-foreground">
                      {formatCurrency(Number(event.price))}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    1x ingresso individual
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-primary">
                      {formatCurrency(Number(event.price))}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <PaymentElement />
                </div>

                <Button 
                  type="submit"
                  className="w-full"
                  disabled={!stripe || isProcessing}
                  data-testid="button-submit-payment"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Processando...
                    </>
                  ) : (
                    `Pagar ${formatCurrency(Number(event.price))}`
                  )}
                </Button>

                <div className="text-center text-xs text-muted-foreground">
                  Pagamento seguro processado pelo Stripe
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default function Checkout() {
  const { eventId } = useParams<{ eventId: string }>();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [clientSecret, setClientSecret] = useState("");

  // Check if Stripe is configured
  if (!stripePromise) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Pagamento Não Configurado</h1>
            <p className="text-muted-foreground mb-6">
              O sistema de pagamentos não está configurado. 
              Entre em contato com o administrador para configurar as chaves do Stripe.
            </p>
            <Button onClick={() => setLocation('/')}>
              Voltar ao Início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { data: event, isLoading, error } = useQuery({
    queryKey: ["/api/events", eventId],
    queryFn: async () => {
      const response = await fetch(`/api/events`);
      const events = await response.json();
      const event = events.find((e: any) => e.id === eventId);
      if (!event) throw new Error('Event not found');
      return event;
    },
  });

  useEffect(() => {
    if (event && event.requiresPayment) {
      // Create PaymentIntent as soon as event is loaded
      apiRequest("POST", "/api/create-payment-intent", {
        amount: Number(event.price),
        eventId: event.id,
        userId: 'guest' // Will be updated after authentication
      })
        .then((res) => res.json())
        .then((data) => {
          setClientSecret(data.clientSecret);
        })
        .catch((error) => {
          console.error('Error creating payment intent:', error);
          toast({
            title: "Erro",
            description: "Erro ao processar pagamento. Tente novamente.",
            variant: "destructive",
          });
        });
    }
  }, [event, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando evento...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Evento não encontrado</h1>
            <p className="text-muted-foreground mb-6">
              O evento solicitado não foi encontrado ou não está mais disponível.
            </p>
            <Button onClick={() => setLocation('/')}>
              Voltar ao Início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!event.requiresPayment) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Evento Gratuito</h1>
            <p className="text-muted-foreground mb-6">
              Este evento é gratuito. Entre em contato conosco para mais informações sobre inscrição.
            </p>
            <Button onClick={() => setLocation('/')}>
              Voltar ao Início
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Preparando pagamento...</p>
        </div>
      </div>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm event={event} />
    </Elements>
  );
}
