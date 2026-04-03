import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Sparkles, Shield, Clock, Coffee, Music } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';

const features = [
  {
    icon: Award,
    title: 'Atendimento Premium',
    description: 'Experiência exclusiva com recepção personalizada e acompanhamento individual do seu estilo.',
  },
  {
    icon: Sparkles,
    title: 'Técnicas Modernas',
    description: 'Metodologias atualizadas e ferramentas de última geração para resultados impecáveis.',
  },
  {
    icon: Shield,
    title: 'Ambiente Profissional',
    description: 'Espaço climatizado, sterilized instruments e protocolos rigorosos de higiene.',
  },
  {
    icon: Clock,
    title: 'Pontualidade',
    description: 'Respeitamos seu tempo. Sem filas, sem espera. Seu horário é garantido.',
  },
  {
    icon: Coffee,
    title: 'Coffee & Drinks',
    description: 'Bebidas selectionadas para tornar sua experiência ainda mais confortável.',
  },
  {
    icon: Music,
    title: 'Trilha Sonora',
    description: 'Playlist curada para você relaxar e aproveitar o momento.',
  },
];

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-deep-black to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="Mais do que um corte, uma experiência completa.">
            A Experiência Lorin
          </SectionTitle>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, rotateX: 5 }}
              className="group p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-sm hover:border-orange/50 transition-all duration-300 cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange/20 to-orange/5 flex items-center justify-center mb-6 group-hover:shadow-[0_0_30px_rgba(255,106,0,0.3)] transition-shadow duration-300"
              >
                <feature.icon className="w-8 h-8 text-orange" />
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">
                {feature.title}
              </h3>
              <p className="text-gray leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
