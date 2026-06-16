'use client';

import { motion } from 'framer-motion';
import { AnimatedHeading } from './shared/AnimatedHeading';
import { Card } from './shared/Card';
import { BENEFITS } from '../utils/constants';

export function Benefits() {
  const colors = ['bg-fastera-sky-blue', 'bg-fastera-soft-mint', 'bg-fastera-coral/10'];

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-fastera-bg">
      <div className="max-w-6xl mx-auto">
        <AnimatedHeading>
          <h2 className="text-4xl lg:text-5xl font-bold font-heading text-fastera-text text-center mb-12">
            What You'll Get
          </h2>
        </AnimatedHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Card gradient={index % 3 === 0 ? 'blue' : index % 3 === 1 ? 'mint' : 'none'} hover>
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-fastera-text mb-2">{benefit.title}</h3>
                <p className="text-fastera-text opacity-80">{benefit.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
