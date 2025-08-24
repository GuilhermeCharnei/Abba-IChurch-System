import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Ticket, Plus, QrCode, Edit, BarChart3, DollarSign, Users, CheckCircle, Calendar } from "lucide-react";

const createEventSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  description: z.string().optional(),
  startDate: z.string().min(1, "Data é obrigatória"),
  startTime: z.string().min(1, "Horário é obrigatório"),
  location: z.string().optional(),
  price: z.number().min(0, "Preço deve ser maior ou igual a zero"),
  maxAttendees: z.number().min(1, "Número máximo de participantes é obrigatório"),
  requiresPayment: z.boolean(),
});

type CreateEventForm = z.infer<typeof createEventSchema>;

export default function Tickets() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: events, isLoading } = useQuery({
    queryKey: ["/api/events"],
  });

  const createEventMutation = useMutation({
    mutationFn: async (data: CreateEventForm) => {
      const startDateTime = new Date(`${data.startDate}T${data.startTime}`);
      
      const eventData = {
        ...data,
        startDate: startDateTime.toISOString(),
        requiresPayment: data.price > 0,
      };
      
      return await apiRequest("POST", "/api/events", eventData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      setCreateDialogOpen(false);
      reset();
      toast({
        title: "Evento criado",
        description: "O evento foi criado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Erro ao criar evento.",
        variant: "destructive",
      });
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateEventForm>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      price: 0,
      requiresPayment: false,
    },
  });

  const price = watch("price");

  const onSubmit = (data: CreateEventForm) => {
    createEventMutation.mutate(data);
  };

  // Calculate totals
  const totalSales = events?.reduce((sum: number, event: any) => {
    return sum + (Number(event.price) || 0);
  }, 0) || 0;

  const totalTicketsSold = events?.reduce((sum: number, event: any) => {
    return sum + (event.registrations?.length || 0);
  }, 0) || 0;

  const totalCheckIns = events?.reduce((sum: number, event: any) => {
    return sum + (event.registrations?.filter((r: any) => r.checkedIn).length || 0);
  }, 0) || 0;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando eventos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Ticket className="w-5 h-5" />
              Sistema de Ingressos
            </CardTitle>
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-create-event">
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Evento
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Criar Novo Evento</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="title">Nome do Evento</Label>
                    <Input
                      id="title"
                      placeholder="Ex: Conferência de Jovens 2025"
                      {...register("title")}
                      data-testid="input-event-title"
                    />
                    {errors.title && (
                      <p className="text-sm text-destructive mt-1">{errors.title.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Data</Label>
                      <Input
                        id="startDate"
                        type="date"
                        {...register("startDate")}
                        data-testid="input-event-date"
                      />
                      {errors.startDate && (
                        <p className="text-sm text-destructive mt-1">{errors.startDate.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="startTime">Horário</Label>
                      <Input
                        id="startTime"
                        type="time"
                        {...register("startTime")}
                        data-testid="input-event-time"
                      />
                      {errors.startTime && (
                        <p className="text-sm text-destructive mt-1">{errors.startTime.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="location">Local</Label>
                    <Input
                      id="location"
                      placeholder="Local do evento"
                      {...register("location")}
                      data-testid="input-event-location"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Preço (R$)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        {...register("price", { valueAsNumber: true })}
                        data-testid="input-event-price"
                      />
                      {errors.price && (
                        <p className="text-sm text-destructive mt-1">{errors.price.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="maxAttendees">Vagas</Label>
                      <Input
                        id="maxAttendees"
                        type="number"
                        placeholder="200"
                        {...register("maxAttendees", { valueAsNumber: true })}
                        data-testid="input-event-capacity"
                      />
                      {errors.maxAttendees && (
                        <p className="text-sm text-destructive mt-1">{errors.maxAttendees.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva o evento..."
                      {...register("description")}
                      data-testid="textarea-event-description"
                    />
                  </div>

                  {price > 0 && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="font-medium text-blue-900">Integração Stripe</span>
                      </div>
                      <p className="text-sm text-blue-700">
                        Os pagamentos serão processados via Stripe. QR codes serão gerados automaticamente após a compra.
                      </p>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={createEventMutation.isPending}
                      data-testid="button-submit-event"
                    >
                      {createEventMutation.isPending ? "Criando..." : "Criar Evento"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setCreateDialogOpen(false)}
                      data-testid="button-cancel-event"
                    >
                      Cancelar
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-primary/5 rounded-lg">
              <div className="text-2xl font-bold text-primary" data-testid="total-sales">
                R$ {totalSales.toFixed(2)}
              </div>
              <div className="text-sm text-muted-foreground">Vendas Total</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600" data-testid="tickets-sold">
                {totalTicketsSold}
              </div>
              <div className="text-sm text-muted-foreground">Ingressos Vendidos</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600" data-testid="checkins-done">
                {totalCheckIns}
              </div>
              <div className="text-sm text-muted-foreground">Check-ins Feitos</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Eventos Ativos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {events?.length ? (
                events.map((event: any) => (
                  <div key={event.id} className="border rounded-lg p-4" data-testid={`event-card-${event.id}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-foreground">{event.title}</h5>
                      <Badge variant={event.requiresPayment ? "default" : "secondary"}>
                        {event.requiresPayment ? "Pago" : "Gratuito"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {new Date(event.startDate).toLocaleDateString('pt-BR')} às{' '}
                      {new Date(event.startDate).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        {event.requiresPayment && (
                          <span className="font-medium">
                            R$ {Number(event.price).toFixed(2)}
                          </span>
                        )}
                      </div>
                      <div className="text-sm">
                        <span className="font-medium text-primary">
                          {event.registrations?.length || 0}/{event.maxAttendees || 0}
                        </span>{' '}
                        {event.requiresPayment ? 'vendidos' : 'inscritos'}
                      </div>
                    </div>
                    <div className="mt-3 flex items-center space-x-2">
                      <Button size="sm" variant="outline" data-testid={`button-edit-event-${event.id}`}>
                        <Edit className="w-4 h-4 mr-1" />
                        Editar
                      </Button>
                      <Button size="sm" variant="outline" data-testid={`button-reports-${event.id}`}>
                        <BarChart3 className="w-4 h-4 mr-1" />
                        Relatórios
                      </Button>
                      <Button size="sm" variant="outline" data-testid={`button-checkin-${event.id}`}>
                        <QrCode className="w-4 h-4 mr-1" />
                        Check-in
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Ticket className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Nenhum evento criado ainda.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* QR Code Check-in */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              Check-in por QR Code
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground mb-4">
                Escaneie o QR Code do participante para fazer check-in
              </p>
              <Button data-testid="button-activate-scanner">
                <QrCode className="w-4 h-4 mr-2" />
                Ativar Scanner
              </Button>
            </div>
            
            <div className="border-t pt-4 mt-4">
              <h5 className="font-medium text-foreground mb-3">Últimos Check-ins</h5>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">João Silva</span>
                  <span className="text-muted-foreground">12:34</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">Maria Santos</span>
                  <span className="text-muted-foreground">12:31</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">Pedro Costa</span>
                  <span className="text-muted-foreground">12:28</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
