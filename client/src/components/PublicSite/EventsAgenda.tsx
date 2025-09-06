import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Ticket } from "lucide-react";

export default function EventsAgenda() {
  const weeklyServices = [
    {
      title: "Culto da Família",
      day: "Domingos",
      times: "9:30AM e 11:30AM",
      location: "1º Culto: Presencial e Ao Vivo | 2º Culto: Presencial",
      description: "Culto especial para toda a família com louvor e palavra"
    },
    {
      title: "Culto da Palavra",
      day: "Quartas-feiras",
      times: "8:00PM",
      location: "Presencial",
      description: "Estudo profundo da Palavra de Deus - séries sobre livros da Bíblia"
    },
    {
      title: "Culto dos Jovens",
      day: "Sextas-feiras",
      times: "8:30PM",
      location: "Presencial",
      description: "Culto direcionado para a juventude com adoração e palavra"
    }
  ];

  const specialEvents = [
    {
      title: "Conferência Internacional de Fé",
      day: "15-17 Março",
      time: "19:00",
      location: "Online + Presencial",
      description: "Três dias de ministração com pregadores internacionais",
      hasTickets: true
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Agenda de Eventos
            </h2>
            <p className="text-xl text-slate-600">
              Confira nossa programação de cultos e eventos especiais
            </p>
          </div>

          {/* Cultos Semanais */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">
              Cultos Semanais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {weeklyServices.map((service, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-slate-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{service.day}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{service.times}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{service.location}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    Participar
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Eventos Especiais */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-8 text-center">
              Eventos Especiais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specialEvents.map((event, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-yellow-200">
                      <Ticket className="w-6 h-6 text-yellow-600" />
                    </div>
                    <span className="bg-yellow-200 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full">
                      Evento Especial
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {event.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-slate-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{event.day}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-slate-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {event.hasTickets && (
                    <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                      <Ticket className="w-4 h-4 mr-2" />
                      Comprar Ingresso
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}