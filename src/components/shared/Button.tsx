'use client';

import { motion } from 'framer-motion';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function Button({ label, onClick, href, variant = 'primary', className = '' }: ButtonProps) {
  const baseClasses =
    'px-8 py-3 rounded-lg font-semibold text-base transition-all duration-300 inline-block';

  const variantClasses = {
    primary: 'bg-fastera-coral text-white hover:shadow-soft-lg',
    secondary: 'border-2 border-fastera-coral text-fastera-coral hover:bg-fastera-coral hover:text-white',
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}
