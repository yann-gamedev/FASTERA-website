'use client';

import { motion } from 'framer-motion';
import { Button } from './shared/Button';
import { GOOGLE_FORM_URL } from '../utils/constants';

export function CTA() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-fastera-coral via-fastera-sunset to-fastera-coral">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold font-heading text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Start Your AI Journey Today
        </motion.h2>

        <motion.p
          className="text-lg text-white opacity-90 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Join thousands of learners who are transforming their careers with FASTERA 2026. Limited
          slots available!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Button
            label="Register Now"
            href={GOOGLE_FORM_URL}
            variant="secondary"
            className="border-white text-white hover:bg-white hover:text-fastera-coral"
          />
        </motion.div>
      </div>
    </section>
  );
}
