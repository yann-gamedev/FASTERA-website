'use client';

import { motion } from 'framer-motion';
import { AnimatedHeading } from './shared/AnimatedHeading';
import { Card } from './shared/Card';
import { WHY_JOIN } from '../utils/constants';

export function WhyJoin() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedHeading>
          <h2 className="text-4xl lg:text-5xl font-bold font-heading text-fastera-text text-center mb-12">
            Why Join FASTERA?
          </h2>
        </AnimatedHeading>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {WHY_JOIN.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <Card
                gradient={index === 0 ? 'blue' : index === 1 ? 'mint' : 'none'}
                hover
                className="h-full"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-4">
                    <motion.div
                      className="flex items-center justify-center h-12 w-12 rounded-lg bg-fastera-coral text-white font-bold text-xl"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {index + 1}
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-fastera-text mb-2">{item.title}</h3>
                    <p className="text-fastera-text opacity-80">{item.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
