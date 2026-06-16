'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  gradient?: 'blue' | 'mint' | 'none';
  hover?: boolean;
}

export function Card({ children, className = '', gradient = 'none', hover = true }: CardProps) {
  const gradientClasses = {
    blue: 'bg-fastera-sky-blue',
    mint: 'bg-fastera-soft-mint',
    none: 'bg-white',
  };

  const baseClasses = `${gradientClasses[gradient]} rounded-lg shadow-soft p-6 lg:p-8`;

  return (
    <motion.div
      className={`${baseClasses} ${className}`}
      whileHover={hover ? { y: -8, boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)' } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
