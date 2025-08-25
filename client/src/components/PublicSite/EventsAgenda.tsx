import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Ticket } from "lucide-react";

export default function EventsAgenda() {
  const events = [
    {
      type: "regular",
      title: "Culto da Família",
      day: "Domingos",
      time: "10:30 - 12:45",
      location: "Transmissão ao Vivo",
      description: "Culto especial para toda a família com louvor e palavra"
    },
    {
      type: "regular", 
      title: "Culto do Clamor",
      day: "Quartas",
      time: "19:30 - 21:00",
      location: "Transmissão ao Vivo",
      description: "Noite de oração e intercessão"
    },
    {
      type: "regular",
      title: "Culto do Propósito", 
      day: "Sextas",
      time: "20:00 - 21:30",
      location: "Transmissão ao Vivo",
      description: "Descobrindo o propósito de Deus para sua vida"
    },
    {
      type: "special",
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
              Participe dos nossos cultos e eventos especiais
            </p>
          </div>

          {/* Eventos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl p-6 shadow-lg border-2 hover:shadow-xl transition-all duration-300 ${
                  event.type === 'special' ? 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' : 'border-blue-100'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    event.type === 'special' ? 'bg-yellow-200' : 'bg-blue-100'
                  }`}>
                    {event.type === 'special' ? (
                      <Ticket className={`w-6 h-6 ${event.type === 'special' ? 'text-yellow-600' : 'text-blue-600'}`} />
                    ) : (
                      <Calendar className={`w-6 h-6 ${event.type === 'special' ? 'text-yellow-600' : 'text-blue-600'}`} />
                    )}
                  </div>
                  {event.type === 'special' && (
                    <span className="bg-yellow-200 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full">
                      Evento Especial
                    </span>
                  )}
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

                {event.hasTickets ? (
                  <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                    <Ticket className="w-4 h-4 mr-2" />
                    Comprar Ingresso
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Participar Online
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}