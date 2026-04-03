import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useGalleryStore } from '../store/useGalleryStore';
import { categories } from '../data/gallery';
import { cn } from '../utils/cn';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Calendar, Star } from 'lucide-react';
import type { GalleryItem } from '../types/gallery.types';

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const {
    filteredItems,
    activeFilter,
    setFilter,
    selectedItem,
    isModalOpen,
    openModal,
    closeModal,
  } = useGalleryStore();

  return (
    <section id="galeria" ref={ref} className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-deep-black to-black" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle subtitle="Cada corte é uma obra de arte. Escolha o seu estilo.">
            Nossa Galeria
          </SectionTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category.id)}
              className={cn(
                'px-6 py-3 rounded-full font-semibold text-sm uppercase tracking-wider transition-all duration-300',
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-orange to-orange/80 text-white shadow-[0_0_30px_rgba(255,106,0,0.4)]'
                  : 'bg-white/5 border border-white/10 text-gray hover:text-white hover:border-orange/50'
              )}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <GalleryCard item={item} onClick={() => openModal(item)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        {selectedItem && (
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-64 lg:h-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-orange/20 text-orange text-xs uppercase tracking-wider rounded-full">
                  {selectedItem.category}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-orange fill-orange" />
                  <span className="text-sm text-gray">{selectedItem.popularity}%</span>
                </div>
              </div>
              <h3 className="text-3xl font-black uppercase tracking-wider mb-4">
                {selectedItem.name}
              </h3>
              <p className="text-gray text-lg mb-8 leading-relaxed">
                {selectedItem.description}
              </p>
              <Button size="lg" icon={Calendar} onClick={() => {
                closeModal();
                document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Agendar esse corte
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

function GalleryCard({ item, onClick }: { item: GalleryItem; onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-[3/4] overflow-hidden">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.5 }}
        />
      </div>
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60"
        animate={{ opacity: isHovered ? 0.9 : 0.6 }}
        transition={{ duration: 0.3 }}
      />
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-orange/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <motion.div
          animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-orange text-xs uppercase tracking-widest mb-2 block">
            {item.category}
          </span>
          <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-orange fill-orange" />
            <span className="text-sm text-gray">{item.popularity}% popular</span>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-0 border-2 border-transparent group-hover:border-orange/50 rounded-2xl transition-colors duration-300"
      />
    </motion.div>
  );
}
