'use client';

import { motion } from 'framer-motion';
import { AnimatedHeading } from './shared/AnimatedHeading';
import { TIMELINE_STEPS } from '../utils/constants';

export function Timeline() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <AnimatedHeading>
          <h2 className="text-4xl lg:text-5xl font-bold font-heading text-fastera-text text-center mb-12">
            Your Learning Journey
          </h2>
        </AnimatedHeading>

        <div className="relative">
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-fastera-coral via-fastera-sunset to-fastera-coral transform lg:-translate-x-1/2"></div>

          <div className="space-y-12 lg:space-y-16">
            {TIMELINE_STEPS.map((step, index) => (
              <motion.div
                key={index}
                className={`relative flex ${index % 2 === 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, margin: '-100px' }}
              >
                <div className="w-full lg:w-1/2 lg:px-12">
                  <div className="absolute left-0 lg:left-auto lg:right-0 w-12 h-12 -translate-x-1/2 lg:translate-x-1/2 -translate-y-1/2 top-0 bg-fastera-coral rounded-full border-4 border-white shadow-soft-md"></div>

                  <div className="ml-16 lg:ml-0">
                    <span className="inline-block text-fastera-coral font-bold text-sm uppercase tracking-widest mb-2">
                      {step.phase}
                    </span>
                    <h3 className="text-2xl font-bold text-fastera-text mb-2">{step.title}</h3>
                    <p className="text-fastera-text opacity-80">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
