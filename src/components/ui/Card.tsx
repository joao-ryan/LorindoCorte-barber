import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function Card({ children, className, hover = false, glow = false }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
      className={cn(
        'bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden',
        hover && 'cursor-pointer transition-all duration-300 hover:border-orange/50',
        glow && 'hover:shadow-[0_0_30px_rgba(255,106,0,0.3)]',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
