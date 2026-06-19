import { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type ButtonVariant = 'primary' | 'outline' | 'outline-white';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-blue text-white hover:bg-brand-blue-dark hover:shadow-lg hover:scale-[1.03] active:scale-100',
  outline:
    'bg-white text-heading-navy border border-border-light hover:bg-eyebrow-bg hover:border-brand-blue hover:scale-[1.03] active:scale-100',
  'outline-white':
    'bg-white text-brand-blue border border-white hover:bg-opacity-90 hover:shadow-md hover:scale-[1.03] active:scale-100',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  withArrow?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  withArrow = false,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        text-btn font-semibold rounded-full
        px-7 py-[18px] transition-all duration-300 ease-out
        focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
      {withArrow && (
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </button>
  );
}
