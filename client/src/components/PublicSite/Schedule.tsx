import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Users, BookOpen } from "lucide-react";

export default function Schedule() {
  return (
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
  );
}
