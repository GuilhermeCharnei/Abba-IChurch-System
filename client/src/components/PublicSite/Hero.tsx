import { Button } from "@/components/ui/button";
import { Play, Calendar, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:50px_50px]"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 animate-fade-in">
            <img
              src="/abba-logo.png"
              alt="Abba International Church"
              className="w-24 h-24 mx-auto rounded-full object-cover shadow-2xl border-4 border-white/20"
            />
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up px-4">
            <span className="block text-white">Abba International</span>
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Church
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up px-4" style={{animationDelay: '0.2s'}}>
            Divulgando a Bíblia Sagrada para todos os povos. Com você onde quer que esteja - presencial ou ao vivo
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:gap-6 justify-center items-center animate-slide-up px-4" style={{animationDelay: '0.4s'}}>
            <Button 
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-xl"
              onClick={() => window.open('https://www.youtube.com/@AbbaiChurch', '_blank')}
            >
              <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
              Assistir ao Vivo
            </Button>
            <Button 
              size="lg"
              className="w-full sm:w-auto bg-white/20 border-2 border-white/50 text-white hover:bg-white hover:text-slate-900 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-xl transition-all duration-300 hover:scale-105 shadow-xl backdrop-blur-sm"
              onClick={() => window.location.href = '/contato'}
            >
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
              Fazer Pedido de Oração
            </Button>
          </div>

          {/* Schedule Info */}
          <div className="mt-8 sm:mt-12 p-4 sm:p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 max-w-2xl mx-4 sm:mx-auto animate-fade-in" style={{animationDelay: '0.6s'}}>
            <div className="flex items-center justify-center mb-4">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-blue-300" />
              <h3 className="text-lg sm:text-xl font-semibold text-white">Programação de Cultos</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-sm">
              <div className="text-center">
                <div className="font-semibold text-blue-200">Domingo</div>
                <div className="text-white/90">Culto da Família</div>
                <div className="text-blue-100 text-xs space-y-1">
                  <div>9:30AM e 11:30AM</div>
                </div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-blue-200">Quarta-feira</div>
                <div className="text-white/90">Culto da Palavra</div>
                <div className="text-blue-100 text-xs">8:00PM</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-blue-200">Sexta-feira</div>
                <div className="text-white/90">Culto dos Jovens</div>
                <div className="text-blue-100 text-xs">8:30PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}