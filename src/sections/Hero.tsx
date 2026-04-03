import { motion } from 'framer-motion';
import { ChevronDown, Scissors, Calendar } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden noise-overlay">
      <div className="absolute inset-0 bg-gradient-to-br from-deep-black via-black to-deep-black" />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange/20 rounded-full blur-[128px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange/15 rounded-full blur-[100px]"
      />

      <motion.div
        animate={{
          y: [0, -10, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 right-20 w-2 h-2 bg-orange rounded-full"
      />
      <motion.div
        animate={{
          y: [0, 15, 0],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-40 left-32 w-1 h-1 bg-orange rounded-full"
      />
      <motion.div
        animate={{
          y: [0, -8, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-40 right-40 w-3 h-3 bg-orange/50 rounded-full"
      />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
        </motion.div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mt-4 flex items-center justify-center gap-2">
  <span className="relative inline-block">
    Lorin do Corte
    <span className="absolute left-0 -top-3 w-full h-[3px] bg-orange rounded-full"></span>
  </span>
</h2>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-wider mb-6 leading-tight"
        >
          <span className="text-white">CORTES QUE </span>
          <br />
          <span className="bg-gradient-to-r from-orange to-orange/70 bg-clip-text text-transparent">
            DEFINEM SEU ESTILO
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl lg:text-2xl text-gray mb-10 max-w-xl mx-auto"
        >
          Precisão, atitude e identidade em cada detalhe
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            icon={Scissors}
            onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Ver cortes
          </Button>
          <Button
            size="lg"
            variant="secondary"
            icon={Calendar}
            onClick={() => document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Agendar agora
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray"
        >
          <span className="text-xs uppercase tracking-widest">Role para baixo</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}
