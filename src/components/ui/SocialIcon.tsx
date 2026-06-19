import { ReactNode } from 'react';

interface SocialIconProps {
  href?: string;
  label: string;
  children: ReactNode;
}

export default function SocialIcon({ href, label, children }: SocialIconProps) {
  return (
    <a
      href={href ?? '#'}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-white
      hover:bg-white/35 hover:scale-110 active:scale-100
      transition-all duration-300 ease-out
      focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-blue"
    >
      {children}
    </a>
  );
}
