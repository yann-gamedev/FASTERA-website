'use client';

import { motion } from 'framer-motion';
import { Button } from './shared/Button';
import { FloatingElement } from './shared/FloatingElement';
import { GOOGLE_FORM_URL } from '../utils/constants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-fastera-bg via-white to-fastera-sky-blue">
      <div className="absolute inset-0 overflow-hidden">
        <FloatingElement shape="circle" size={300} color="#FF7A59" top="10%" left="5%" opacity={0.05} />
        <FloatingElement
          shape="square"
          size={250}
          color="#FFC857"
          top="60%"
          left="80%"
          opacity={0.05}
          delay={1}
        />
        <FloatingElement
          shape="circle"
          size={200}
          color="#DFF7F2"
          top="70%"
          left="10%"
          opacity={0.08}
          delay={2}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-heading text-fastera-text mb-6 leading-tight">
            From Insight to
            <motion.span
              className="block text-transparent bg-clip-text bg-gradient-to-r from-fastera-coral to-fastera-sunset"
              animate={{ backgroundPosition: ['0%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
            >
              Implementation
            </motion.span>
          </h1>

          <motion.p
            className="text-lg sm:text-xl text-fastera-text mb-8 opacity-90 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Join FASTERA 2026: A comprehensive technology program designed to bridge logical thinking
            and AI implementation. Learn from industry experts, build real projects, and launch your AI
            career.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button label="Register Now" href={GOOGLE_FORM_URL} variant="primary" />
            <Button
              label="View Guidebook"
              onClick={() => alert('Guidebook coming soon!')}
              variant="secondary"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div
            className="inline-block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <svg
              className="w-8 h-8 text-fastera-coral"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
