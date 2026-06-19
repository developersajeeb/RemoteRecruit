import { ReactNode } from 'react';

interface EyebrowPillProps {
  children: ReactNode;
  className?: string;
}

export default function EyebrowPill({ children, className = '' }: EyebrowPillProps) {
  return (
    <span
      className={`
        inline-block bg-eyebrow-bg text-heading-navy
        text-eyebrow font-medium
        px-5 py-2.5 rounded-full
        ${className}
      `}
    >
      {children}
    </span>
  );
}
