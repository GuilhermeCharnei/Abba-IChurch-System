import { Calendar, MapPin, Mail, BookOpen, Users, Heart } from "lucide-react";

export default function QuickAccess() {
  const quickLinks = [
    {
      icon: Calendar,
      title: "Programação",
      description: "Veja nossa programação semanal de cultos e eventos",
      href: "/culto",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: BookOpen,
      title: "Galeria de Fotos",
      description: "Explore nossa galeria de momentos especiais",
      href: "/galeria", 
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Users,
      title: "Eventos",
      description: "Confira nossos próximos eventos e atividades",
      href: "/eventos",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Heart,
      title: "Sobre Nós",
      description: "Conheça nossa missão e história",
      href: "/sobre",
      color: "from-pink-500 to-pink-600"
    },
    {
      icon: Mail,
      title: "Contato",
      description: "Entre em contato conosco",
      href: "/contato",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: MapPin,
      title: "Localização",
      description: "Encontre nossa igreja e visite-nos",
      href: "/contato",
      color: "from-red-500 to-red-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Acesso Rápido
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Encontre rapidamente o que você procura
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={index}
                  href={link.href}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${link.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {link.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}