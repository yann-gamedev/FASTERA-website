'use client';

import { motion } from 'framer-motion';

interface FloatingElementProps {
  shape: 'circle' | 'square' | 'triangle';
  size: number;
  color: string;
  top: string;
  left: string;
  duration?: number;
  delay?: number;
  opacity?: number;
}

export function FloatingElement({
  shape,
  size,
  color,
  top,
  left,
  duration = 6,
  delay = 0,
  opacity = 0.1,
}: FloatingElementProps) {
  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-lg',
    triangle: 'transform rotate-45',
  };

  return (
    <motion.div
      className={`absolute pointer-events-none ${shapeClasses[shape]}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        top,
        left,
        opacity,
      }}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
