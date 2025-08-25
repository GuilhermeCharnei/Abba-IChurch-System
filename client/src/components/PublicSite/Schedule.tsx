import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, BookOpen, Church, Heart, UserCheck } from "lucide-react";

export default function Schedule() {
  const permissions = [
    {
      icon: Church,
      title: "Pastores",
      description: "Tem acesso à todos os módulos"
    },
    {
      icon: Users,
      title: "Líderes",
      description: "Gerenciam seus grupos ou células, podendo enviar frequências"
    },
    {
      icon: UserCheck,
      title: "Tesoureiro",
      description: "Controla o módulo financeiro adicionando receitas e despesas"
    },
    {
      icon: BookOpen,
      title: "Voluntários",
      description: "Defina permissões específicas para as pessoas"
    },
    {
      icon: Heart,
      title: "Membros",
      description: "Acessa todas as informações públicas da igreja e edita seu próprio perfil"
    }
  ];

  return (
    <>
      <section id="schedule" className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Programação Semanal</h2>
            <p className="text-muted-foreground text-lg">Venha fazer parte da nossa família</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Domingo</h3>
                <p className="text-muted-foreground mb-2">Culto da Família</p>
                <p className="text-primary font-semibold">9:30am e 11:30am</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Quarta-feira</h3>
                <p className="text-muted-foreground mb-2">Culto da Palavra</p>
                <p className="text-secondary font-semibold">8:00pm</p>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Sexta-feira</h3>
                <p className="text-muted-foreground mb-2">Culto dos Jovens</p>
                <p className="text-accent font-semibold">8:30pm</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Permissions Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Quem pode usar este Sistema?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Conceda as permissões que você quiser para qualquer pessoa cadastrada.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {permissions.slice(0, 3).map((permission, index) => {
              const Icon = permission.icon;
              return (
                <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">{permission.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{permission.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
            {permissions.slice(3).map((permission, index) => {
              const Icon = permission.icon;
              return (
                <Card key={index + 3} className="text-center group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/20 transition-colors">
                      <Icon className="w-10 h-10 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3">{permission.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{permission.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Button
              onClick={() => window.location.href = "/api/login"}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-lg"
              data-testid="permissions-login-button"
            >
              COMECE A USAR. É GRATUITO
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}