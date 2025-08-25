import { Button } from "@/components/ui/button";
import { Download, BookOpen, Headphones, Video, FileText, Music, Image, Smartphone } from "lucide-react";

export default function Recursos() {
  const categorias = [
    {
      titulo: "Pregações em Áudio",
      descricao: "Mensagens dos cultos e eventos especiais em formato MP3",
      icon: Headphones,
      items: [
        { nome: "Série: O Poder da Oração", data: "Janeiro 2024", downloads: "1.2k" },
        { nome: "Culto da Família - Amor em Família", data: "15/01/2024", downloads: "856" },
        { nome: "Culto do Clamor - Intercessão", data: "10/01/2024", downloads: "743" },
        { nome: "Conferência de Fé 2024", data: "05/01/2024", downloads: "2.1k" }
      ]
    },
    {
      titulo: "Vídeos dos Cultos",
      descricao: "Gravações completas dos cultos e eventos em alta qualidade",
      icon: Video,
      items: [
        { nome: "Culto da Família - Completo", data: "21/01/2024", downloads: "2.3k" },
        { nome: "Batismo Coletivo 2024", data: "14/01/2024", downloads: "1.8k" },
        { nome: "Culto do Propósito - Chamado", data: "12/01/2024", downloads: "967" },
        { nome: "Testemunhos - Vidas Transformadas", data: "07/01/2024", downloads: "1.4k" }
      ]
    },
    {
      titulo: "Material de Estudo",
      descricao: "Apostilas, estudos bíblicos e materiais didáticos em PDF",
      icon: FileText,
      items: [
        { nome: "Fundamentos da Fé Cristã", data: "Janeiro 2024", downloads: "3.2k" },
        { nome: "Guia de Oração e Jejum", data: "Dezembro 2023", downloads: "2.8k" },
        { nome: "Manual do Novo Convertido", data: "Novembro 2023", downloads: "4.1k" },
        { nome: "Estudos sobre Dons Espirituais", data: "Outubro 2023", downloads: "1.9k" }
      ]
    },
    {
      titulo: "Músicas de Louvor",
      descricao: "Repertório musical da igreja e playbacks para ministério",
      icon: Music,
      items: [
        { nome: "Coletânea Abba 2024", data: "Janeiro 2024", downloads: "5.6k" },
        { nome: "Playbacks - Culto da Família", data: "Dezembro 2023", downloads: "2.4k" },
        { nome: "Hinos Clássicos Renovados", data: "Novembro 2023", downloads: "3.7k" },
        { nome: "Adoração Espontânea - Vol. 2", data: "Outubro 2023", downloads: "2.9k" }
      ]
    }
  ];

  const recursosDestaque = [
    {
      titulo: "App Abba International",
      descricao: "Aplicativo oficial com transmissões ao vivo, muro de oração e muito mais",
      icon: Smartphone,
      link: "app-store",
      tipo: "Aplicativo"
    },
    {
      titulo: "Bíblia de Estudo Digital",
      descricao: "Versão digital com comentários e recursos de estudo bíblico",
      icon: BookOpen,
      link: "biblia-digital",
      tipo: "E-book"
    },
    {
      titulo: "Galeria de Fotos",
      descricão: "Momentos especiais dos cultos, batismos e eventos da igreja",
      icon: Image,
      link: "galeria",
      tipo: "Galeria"
    }
  ];

  const handleDownload = (nomeArquivo: string) => {
    // Aqui seria implementada a lógica real de download
    alert(`Baixando: ${nomeArquivo}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Download className="w-20 h-20 mx-auto mb-6 text-blue-200" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Centro de Recursos
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Acesse gratuitamente pregações, estudos, músicas e materiais 
              para seu crescimento espiritual e edificação da fé
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3"
              >
                Explorar Recursos
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3"
              >
                Baixar App
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-slate-600">Pregações Disponíveis</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">200+</div>
                <div className="text-sm text-slate-600">Vídeos de Cultos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">50+</div>
                <div className="text-sm text-slate-600">Materiais de Estudo</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">50k+</div>
                <div className="text-sm text-slate-600">Downloads Realizados</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recursos em Destaque */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Recursos em Destaque
              </h2>
              <p className="text-xl text-slate-600">
                Os recursos mais acessados e úteis para sua jornada espiritual
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recursosDestaque.map((recurso, index) => {
                const IconComponent = recurso.icon;
                return (
                  <div key={index} className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100 text-center hover:shadow-xl transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3">
                      {recurso.titulo}
                    </h3>
                    <p className="text-slate-600 mb-4">
                      {recurso.descricao}
                    </p>
                    <div className="mb-6">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        {recurso.tipo}
                      </span>
                    </div>
                    <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                      Acessar
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Categorias de Recursos */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Biblioteca Digital
              </h2>
              <p className="text-xl text-slate-600">
                Conteúdos organizados por categoria para facilitar sua busca
              </p>
            </div>

            <div className="space-y-12">
              {categorias.map((categoria, index) => {
                const IconComponent = categoria.icon;
                return (
                  <div key={index} className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100">
                    <div className="flex items-center gap-6 mb-8">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">
                          {categoria.titulo}
                        </h3>
                        <p className="text-slate-600">
                          {categoria.descricao}
                        </p>
                      </div>
                      <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                        Ver Todos
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {categoria.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-800 text-sm mb-1">
                              {item.nome}
                            </h4>
                            <div className="flex items-center gap-4 text-xs text-slate-500">
                              <span>{item.data}</span>
                              <span>•</span>
                              <span>{item.downloads} downloads</span>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDownload(item.nome)}
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Como Acessar */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Como Acessar os Recursos
            </h2>
            <p className="text-xl text-slate-600 mb-12">
              Três formas fáceis de acessar todo nosso conteúdo
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Site Oficial</h3>
                <p className="text-slate-600 text-sm">
                  Acesse diretamente pelo nosso site e baixe os recursos gratuitamente
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">2</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">App Mobile</h3>
                <p className="text-slate-600 text-sm">
                  Baixe nosso aplicativo e tenha todos os recursos na palma da mão
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-indigo-600">3</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Transmissão Ao Vivo</h3>
                <p className="text-slate-600 text-sm">
                  Assista aos cultos ao vivo e acesse o conteúdo em tempo real
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Comece a Explorar Agora
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Milhares de recursos esperando para edificar sua vida espiritual. 
              Tudo gratuito e disponível 24 horas por dia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                Começar a Baixar
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Baixar App Mobile
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}