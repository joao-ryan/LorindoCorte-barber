import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Scissors } from 'lucide-react';
import { Button } from '../components/ui/Button';
import logo from '../assets/logo.png';

const navLinks = [
  { href: '#galeria', label: 'Galeria' },
  { href: '#agendamento', label: 'Agendar' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3">
            <img src={logo} alt="" className='h-14 w-auto object-contain' />
            <div className="hidden sm:block">

            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray hover:text-white transition-colors duration-300 uppercase tracking-wider text-sm font-semibold"
              >
                {link.label}
              </a>
            ))}
            <Button
              size="sm"
              icon={Scissors}
              onClick={() => document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Agendar
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white hover:text-orange transition-colors uppercase tracking-wider py-2"
                >
                  {link.label}
                </a>
              ))}
              <Button
                size="lg"
                icon={Scissors}
                className="w-full mt-4"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Agendar Agora
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 p-4 bg-gradient-to-t from-black to-transparent">
        <Button
          size="lg"
          icon={Scissors}
          className="w-full"
          onClick={() => document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Agendar Agora
        </Button>
      </div>
    </motion.nav>
  );
}
