import { cn } from '../../utils/cn';

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export function SectionTitle({ children, subtitle, className, centered = true }: SectionTitleProps) {
  return (
    <div className={cn('mb-12', centered && 'text-center', className)}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-wider text-white mb-4">
        {children}
      </h2>
      {subtitle && (
        <p className="text-gray text-lg md:text-xl max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
