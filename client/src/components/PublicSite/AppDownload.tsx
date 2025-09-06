import { Button } from "@/components/ui/button";
import { Smartphone, Download, Bell, Play } from "lucide-react";

export default function AppDownload() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Content */}
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white ml-4">
                  Baixe nosso app
                </h2>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                E nos leve para qualquer lugar
              </h3>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Tenha acesso completo aos nossos cultos, estudos bíblicos, mural de oração 
                e muito mais, direto no seu celular. Com você onde quer que esteja.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center text-white">
                  <Play className="w-5 h-5 text-blue-400 mr-3" />
                  <span>Cultos ao vivo</span>
                </div>
                <div className="flex items-center text-white">
                  <Bell className="w-5 h-5 text-purple-400 mr-3" />
                  <span>Notificações de eventos</span>
                </div>
                <div className="flex items-center text-white">
                  <Download className="w-5 h-5 text-pink-400 mr-3" />
                  <span>Downloads offline</span>
                </div>
                <div className="flex items-center text-white">
                  <Smartphone className="w-5 h-5 text-green-400 mr-3" />
                  <span>Interface intuitiva</span>
                </div>
              </div>

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-xl"
                  onClick={() => window.open('https://apps.apple.com/us/app/abba-international-church/id1604248267', '_blank')}
                >
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Baixar na</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </Button>
                
                <Button 
                  size="lg"
                  className="bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-xl"
                  onClick={() => window.open('https://play.google.com/store/apps/details?id=com.inpeace.abbainternationalchurch.fl', '_blank')}
                >
                  <div className="flex items-center">
                    <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-xs">Baixar no</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </Button>
              </div>
            </div>

            {/* Right Side - Phone Mockup */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-128 bg-gradient-to-br from-gray-800 to-black rounded-3xl p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-2xl overflow-hidden">
                    {/* Phone Content */}
                    <div className="h-full bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative">
                      {/* Status Bar */}
                      <div className="h-8 bg-black/20 flex items-center justify-between px-4 text-white text-xs">
                        <span>9:41</span>
                        <div className="flex items-center space-x-1">
                          <div className="w-4 h-2 bg-white rounded-sm"></div>
                          <div className="w-1 h-2 bg-white rounded-sm"></div>
                        </div>
                      </div>
                      
                      {/* App Content */}
                      <div className="p-6 text-center text-white">
                        <div className="w-16 h-16 bg-white rounded-2xl mx-auto mb-4 flex items-center justify-center">
                          <span className="text-blue-600 font-bold text-xl">A</span>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Abba International Church</h3>
                        <p className="text-sm text-blue-100 mb-6">Com você onde quer que esteja</p>
                        
                        {/* Mock buttons */}
                        <div className="space-y-3">
                          <div className="h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <Play className="w-5 h-5 mr-2" />
                            <span className="text-sm">Assistir ao Vivo</span>
                          </div>
                          <div className="h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <Download className="w-5 h-5 mr-2" />
                            <span className="text-sm">Biblioteca</span>
                          </div>
                          <div className="h-12 bg-white/20 rounded-lg flex items-center justify-center">
                            <Bell className="w-5 h-5 mr-2" />
                            <span className="text-sm">Eventos</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}