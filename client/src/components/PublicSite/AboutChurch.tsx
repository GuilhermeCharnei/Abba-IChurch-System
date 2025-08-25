import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, Globe } from "lucide-react";

export default function AboutChurch() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Conteúdo */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Sobre a Abba International Church
              </h2>
              
              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Heart className="w-5 h-5 text-blue-600 mr-2" />
                    Nossa Missão
                  </h3>
                  <p className="text-slate-600">
                    Divulgar a Bíblia Sagrada para todas as nações através da tecnologia, 
                    conectando corações e transformando vidas com a Palavra de Deus.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Users className="w-5 h-5 text-purple-600 mr-2" />
                    Nossa Visão
                  </h3>
                  <p className="text-slate-600">
                    Ser uma igreja digital que alcança pessoas em qualquer lugar do mundo, 
                    oferecendo experiências autênticas de adoração e comunhão.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center">
                    <Globe className="w-5 h-5 text-indigo-600 mr-2" />
                    Nossos Valores
                  </h3>
                  <p className="text-slate-600">
                    Fé, amor, comunhão e inovação. Acreditamos que a tecnologia é uma 
                    ferramenta poderosa para espalhar o amor de Cristo.
                  </p>
                </div>
              </div>

              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                Conheça Nossa História
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Foto do Pastor / Liderança */}
            <div className="text-center">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 border border-blue-100">
                <div className="w-48 h-48 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-24 h-24 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Liderança</h3>
                <p className="text-slate-600 mb-4">
                  Nossa equipe pastoral está comprometida em levar a Palavra de Deus 
                  com amor e dedicação para cada pessoa.
                </p>
                <p className="text-blue-600 font-semibold">
                  "Ide por todo o mundo e pregai o evangelho a toda criatura" - Marcos 16:15
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}