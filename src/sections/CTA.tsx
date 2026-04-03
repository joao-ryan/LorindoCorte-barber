import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Scissors, Phone } from 'lucide-react';

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-deep-black to-black" />

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange/20 rounded-full blur-[200px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-wider text-white mb-6"
          >
            Pronto para
            <br />
            <span className="bg-gradient-to-r from-orange to-orange/70 bg-clip-text text-transparent">
              Transformar seu Estilo?
            </span>
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray mb-10 max-w-2xl mx-auto"
          >
            Agende seu horário agora e venha viver a experiência Lorin do Corte
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                icon={Scissors}
                onClick={() => document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Trabalhos
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="secondary"
                icon={Phone}
                onClick={() => document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Agendar Agora
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 flex flex-wrap justify-center gap-8 text-center"
          >
            <div>
              <p className="text-3xl font-bold text-orange">Seg - Sáb</p>
              <p className="text-gray text-sm">Horário de Funcionamento</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange">09:00 - 20:00</p>
              <p className="text-gray text-sm">Com agendamento</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange">(85) 99177-9064</p>
              <p className="text-gray text-sm">WhatsApp</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
