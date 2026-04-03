import { MapPin, Phone, Camera } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                <defs>
                  <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF6A00" />
                    <stop offset="100%" stopColor="#FF8533" />
                  </linearGradient>
                </defs>
                <g transform="rotate(-5, 16, 16)">
                  <rect x="4" y="3" width="8" height="6" rx="1" fill="url(#footerGradient)" />
                  <rect x="10" y="6" width="3" height="20" rx="1" fill="url(#footerGradient)" />
                  <rect x="20" y="3" width="8" height="6" rx="1" fill="url(#footerGradient)" />
                  <rect x="19" y="6" width="3" height="20" rx="1" fill="url(#footerGradient)" />
                </g>
              </svg>
              <div>
                <span className="text-xl font-black uppercase tracking-wider text-white">Lorin</span>
                <span className="block text-xs text-orange uppercase tracking-widest">do Corte</span>
              </div>
            </div>
            <p className="text-gray leading-relaxed">
              Transformando estilos com Precisão, atitude e identidade em cada corte.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Contato</h4>
            <div className="space-y-4">
              <a href="tel:+5585991779064" className="flex items-center gap-3 text-gray hover:text-orange transition-colors">
                <Phone className="w-5 h-5" />
                (85) 99177-9064
              </a>
              <a href="#" className="flex items-center gap-3 text-gray hover:text-orange transition-colors">
                <MapPin className="w-5 h-5" />
                Maracanaú - Ceará | Timbó
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Redes Sociais</h4>
            <a
              href="https://instagram.com/ryancastro07_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-gray hover:text-orange transition-colors"
            >
              <Camera className="w-6 h-6" />
              @ryancastro07_
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray text-sm">
            © {new Date().getFullYear()} Lorin do corte - Barbearia Ficticia para apresentar meu trabalho. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
