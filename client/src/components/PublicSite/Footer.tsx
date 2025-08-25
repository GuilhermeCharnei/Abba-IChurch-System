import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
              <img src="/abba-logo.png" alt="Abba International Church" className="w-10 h-10 object-cover" />
            </div>
            <h3 className="text-xl font-bold text-white">Abba International Church</h3>
          </div>
          <p className="mb-4 text-white/90">Divulgando a Bíblia Sagrada para todos os povos</p>
          <div className="flex items-center justify-center gap-1 text-sm text-white/70">
            <span>© 2025 by Abba International Church. Desenvolvido com</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>para a glória de Deus</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
