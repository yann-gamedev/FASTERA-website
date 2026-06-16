'use client';

import { motion } from 'framer-motion';
import { INSTAGRAM_URL } from '../utils/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-fastera-text text-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <h3 className="text-2xl font-bold font-heading mb-4">FASTERA 2026</h3>
            <p className="text-white opacity-80">
              Bridging logical thinking and AI implementation for the future generation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white opacity-80">
              <li>
                <a href="#about" className="hover:text-fastera-coral transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#tracks" className="hover:text-fastera-coral transition-colors">
                  Event Tracks
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-fastera-coral transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <motion.a
                href={INSTAGRAM_URL}
                className="w-10 h-10 bg-fastera-coral rounded-full flex items-center justify-center hover:bg-fastera-sunset transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text-white font-bold">ig</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-white opacity-20 pt-8">
          <p className="text-center text-white opacity-60">
            © {currentYear} FASTERA 2026. All rights reserved. | Made with passion for the future
            generation.
          </p>
        </div>
      </div>
    </footer>
  );
}
