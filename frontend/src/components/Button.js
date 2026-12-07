'use client';
import { clsx } from 'clsx';

/**
 * Tombol CTA besar, aksesibel — min 56x56px
 * variant: 'primary' | 'secondary' | 'danger' | 'ghost'
 */
export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  className = '',
  icon = null,
  fullWidth = true,
}) {
  const base = clsx(
    'flex items-center justify-center gap-3 font-semibold text-body',
    'rounded-xl2 px-8 min-h-touch transition-all duration-200',
    'focus:outline-none focus:ring-4 active:scale-95',
    fullWidth && 'w-full',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
  );

  const variants = {
    primary:   'bg-primary text-white hover:bg-primary-hover focus:ring-primary/30',
    secondary: 'bg-white text-primary border-2 border-primary hover:bg-blue-50 focus:ring-primary/30',
    danger:    'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300',
    ghost:     'bg-transparent text-primary hover:bg-blue-50 focus:ring-primary/20',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(base, variants[variant], className)}
    >
      {icon && <span className="text-2xl" aria-hidden="true">{icon}</span>}
      {children}
    </button>
  );
}
