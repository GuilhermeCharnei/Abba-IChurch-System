import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserCheck, Plus, Users, MapPin, Calendar } from "lucide-react";

export default function Groups() {
  const { data: groups, isLoading } = useQuery({
    queryKey: ["/api/groups"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando grupos...</p>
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
              <UserCheck className="w-5 h-5" />
              Gestão de Grupos e Células
            </CardTitle>
            <Button data-testid="button-new-group">
              <Plus className="w-4 h-4 mr-2" />
              Novo Grupo
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {groups?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((group: any) => (
                <Card key={group.id} className="border" data-testid={`group-card-${group.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-foreground">{group.name}</h3>
                      <Badge variant={group.isActive ? "default" : "secondary"}>
                        {group.isActive ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                    
                    {group.description && (
                      <p className="text-sm text-muted-foreground mb-4">
                        {group.description}
                      </p>
                    )}
                    
                    <div className="space-y-2 text-sm">
                      {group.category && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Categoria:</span>
                          <Badge variant="outline">{group.category}</Badge>
                        </div>
                      )}
                      
                      {group.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{group.location}</span>
                        </div>
                      )}
                      
                      {(group.meetingDay || group.meetingTime) && (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground">
                            {group.meetingDay} {group.meetingTime && `às ${group.meetingTime}`}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {group.members?.length || 0} membros
                          </span>
                        </div>
                        <Button size="sm" variant="outline" data-testid={`button-manage-${group.id}`}>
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
              <UserCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Nenhum grupo cadastrado ainda.</p>
              <Button className="mt-4" data-testid="button-create-first-group">
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeiro Grupo
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
