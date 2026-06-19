import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FaqItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export default function FaqItem({ question, answer, defaultOpen = false }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const shouldReduce = useReducedMotion();

  return (
    <div className="border-b border-border-light last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-6 text-left gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-inset group"
        aria-expanded={open}
      >
        <span className="text-faq-q font-medium text-heading-navy">{question}</span>
        <ChevronDown
          size={22}
          className={`flex-shrink-0 text-brand-blue transition-transform duration-300 ease-out ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduce ? 0 : 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-faq-a text-body-gray pb-6 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
