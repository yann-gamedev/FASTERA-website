'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface AccordionItemProps {
  question: string;
  answer: string;
  index: number;
}

export function AccordionItem({ question, answer, index }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-gray-200 last:border-b-0"
      initial="collapsed"
      animate={isOpen ? 'open' : 'collapsed'}
    >
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
        layout
      >
        <span className="font-semibold text-fastera-text text-lg">{question}</span>
        <motion.span
          variants={{
            open: { rotate: 180 },
            collapsed: { rotate: 0 },
          }}
          transition={{ duration: 0.3 }}
          className="text-fastera-coral text-2xl"
        >
          +
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-fastera-text text-base leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
