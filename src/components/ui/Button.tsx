import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  icon?: LucideIcon;
  download?: boolean;
  external?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-dm text-sm font-medium transition-colors duration-200 active:scale-[0.98] focus-visible:ring-offset-navy-950';

const variants: Record<Variant, string> = {
  primary:
    'bg-electric-400 text-navy-950 shadow-sm shadow-black/20 hover:bg-electric-300',
  secondary:
    'glass text-slate-100 hover:border-electric-300/30 hover:text-electric-300',
};

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  icon: Icon,
  download,
  external,
  disabled = false,
  ariaLabel,
  className = '',
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${disabled ? 'cursor-not-allowed opacity-45' : ''} ${className}`;
  const content = (
    <>
      {children}
      {Icon && <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />}
    </>
  );

  if (href) {
    const isExternal = external ?? href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        download={download || undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel} disabled={disabled}>
      {content}
    </button>
  );
}
