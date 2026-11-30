import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  /** primary: verde · secondary: gris oscuro */
  variant?: 'primary' | 'secondary';
  className?: string;
  external?: boolean;
}

export default function Button({ href, children, variant = 'primary', className, external }: ButtonProps) {
  return (
    <Link
      href={href}
      {...(external ? { rel: 'noopener' } : {})}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-4 text-base font-bold leading-5 text-white transition-opacity hover:opacity-90',
        variant === 'primary' ? 'bg-green-cfo' : 'bg-gray-dark border border-black',
        className
      )}
    >
      {children}
    </Link>
  );
}
