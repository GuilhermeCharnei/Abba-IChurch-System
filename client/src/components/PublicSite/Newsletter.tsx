import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Bell } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-blue-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Content */}
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <Mail className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Mantenha-se Atualizado
                    </h3>
                    <p className="text-blue-600 font-medium">Newsletter Abba International</p>
                  </div>
                </div>
                
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Receba todas as novidades da igreja, programação de eventos, 
                  mensagens especiais e conteúdo inspirador diretamente no seu email.
                </p>

                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      placeholder="Seu nome"
                      className="border-2 border-slate-200 focus:border-blue-500 rounded-xl py-3"
                    />
                    <Input 
                      type="email"
                      placeholder="Seu email"
                      className="border-2 border-slate-200 focus:border-blue-500 rounded-xl py-3"
                    />
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="privacy" className="text-sm text-slate-600 leading-relaxed">
                      Eu concordo em receber comunicações da Abba International Church e 
                      autorizo o tratamento dos meus dados conforme nossa política de privacidade.
                    </label>
                  </div>
                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl text-lg font-semibold"
                  >
                    <Bell className="w-5 h-5 mr-2" />
                    Quero Receber as Novidades
                  </Button>
                </form>
              </div>

              {/* Visual */}
              <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 flex items-center justify-center p-8 lg:p-12">
                <div className="text-center text-white">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                    <Bell className="w-16 h-16" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">Fique por Dentro</h4>
                  <div className="space-y-3 text-blue-100">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                      <span>Programação de cultos</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                      <span>Eventos especiais</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                      <span>Mensagens inspiradoras</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                      <span>Conteúdo digital</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}