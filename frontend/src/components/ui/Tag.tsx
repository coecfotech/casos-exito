import { cn } from '@/lib/utils';

interface TagProps {
  children: React.ReactNode;
  /** industry: pill verde (14px) · tech: pill gris (11–12px) */
  variant?: 'industry' | 'tech';
  /** Tamaño reducido para las tarjetas (en mobile baja a 12px / 10px) */
  compact?: boolean;
  className?: string;
}

const SIZES = {
  industry: {
    default: 'rounded-[20px] bg-chip-green px-4 py-2 text-[14px] leading-[15.714px] tracking-[1.5714px]',
    compact: 'rounded-[15.2px] bg-chip-green px-3 py-1.5 text-xs leading-[11.953px] tracking-[1.1953px] lg:rounded-[20px] lg:px-4 lg:py-2 lg:text-[14px] lg:leading-[15.714px] lg:tracking-[1.5714px]',
  },
  tech: {
    default: 'rounded-[20px] bg-grey-10 px-4 py-2 text-xs leading-[15.714px] tracking-[1.5714px] lg:text-[11px]',
    compact: 'rounded-[15.2px] bg-grey-10 px-[18px] py-1.5 text-[10px] leading-[11.953px] tracking-[1.1953px] lg:rounded-[20px] lg:px-6 lg:py-2 lg:text-[11px] lg:leading-[15.714px] lg:tracking-[1.5714px]',
  },
} as const;

export default function Tag({ children, variant = 'tech', compact = false, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-start whitespace-nowrap font-bold uppercase text-gray-dark',
        SIZES[variant][compact ? 'compact' : 'default'],
        className
      )}
    >
      {children}
    </span>
  );
}
