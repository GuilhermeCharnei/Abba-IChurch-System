import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, MessageCircle } from "lucide-react";

export default function NewsSection() {
  const news = [
    {
      title: "Nova Série: Fundamentos da Fé",
      date: "15 Jan 2025",
      excerpt: "Começamos uma nova série de estudos sobre os fundamentos da fé cristã. Não perca!",
      category: "Ensinamento",
      image: "📖"
    },
    {
      title: "Aplicativo Atualizado",
      date: "10 Jan 2025", 
      excerpt: "Novas funcionalidades no app: muro de oração melhorado e notificações push para os cultos.",
      category: "Tecnologia",
      image: "📱"
    },
    {
      title: "Campanha do Agasalho 2025",
      date: "8 Jan 2025",
      excerpt: "Participe da nossa campanha solidária. Juntos podemos aquecer corações neste inverno.",
      category: "Social",
      image: "❤️"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Notícias & Avisos
            </h2>
            <p className="text-xl text-slate-600">
              Fique por dentro das novidades da nossa comunidade
            </p>
          </div>

          {/* Notícias */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {news.map((article, index) => (
              <article key={index} className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 border border-slate-100">
                <div className="text-4xl mb-4">{article.image}</div>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <div className="flex items-center text-slate-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {article.date}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {article.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <Button 
                  variant="ghost" 
                  className="p-0 h-auto text-blue-600 hover:text-blue-800 font-semibold hover:bg-transparent"
                >
                  Ler mais
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </article>
            ))}
          </div>

          {/* Seção de Comunicados */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                Comunicados Importantes
              </h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                Mantenha-se informado sobre mudanças nos horários dos cultos, eventos especiais 
                e atividades da igreja através do nosso app.
              </p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                Ver Todos os Comunicados
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}