import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, MapPin, Clock, Users } from "lucide-react";

export default function Events() {
  const { data: events, isLoading } = useQuery({
    queryKey: ["/api/events"],
  });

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
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Gestão de Eventos e Agenda
            </CardTitle>
            <Button data-testid="button-new-event">
              <Plus className="w-4 h-4 mr-2" />
              Novo Evento
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {events?.length ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {events.map((event: any) => (
                <Card key={event.id} className="border" data-testid={`event-card-${event.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-foreground">{event.title}</h3>
                      <div className="flex gap-2">
                        {event.isPublic && (
                          <Badge variant="outline">Público</Badge>
                        )}
                        {event.requiresPayment && (
                          <Badge variant="default">Pago</Badge>
                        )}
                      </div>
                    </div>
                    
                    {event.description && (
                      <p className="text-sm text-muted-foreground mb-4">
                        {event.description}
                      </p>
                    )}
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {new Date(event.startDate).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {new Date(event.startDate).toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                      
                      {event.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{event.location}</span>
                        </div>
                      )}
                      
                      {event.maxAttendees && (
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            Máximo {event.maxAttendees} participantes
                          </span>
                        </div>
                      )}
                      
                      {event.requiresPayment && event.price && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-green-600">
                            R$ {Number(event.price).toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          {event.registrations?.length || 0} inscrições
                        </div>
                        <Button size="sm" variant="outline" data-testid={`button-manage-event-${event.id}`}>
                          Gerenciar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum evento cadastrado ainda.</p>
              <Button className="mt-4" data-testid="button-create-first-event">
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeiro Evento
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
