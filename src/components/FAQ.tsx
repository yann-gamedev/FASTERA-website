'use client';

import { AnimatedHeading } from './shared/AnimatedHeading';
import { AccordionItem } from './shared/Accordion';
import { FAQ_ITEMS } from '../utils/constants';

export function FAQ() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-fastera-bg">
      <div className="max-w-3xl mx-auto">
        <AnimatedHeading>
          <h2 className="text-4xl lg:text-5xl font-bold font-heading text-fastera-text text-center mb-12">
            Frequently Asked Questions
          </h2>
        </AnimatedHeading>

        <div className="bg-white rounded-lg shadow-soft overflow-hidden">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem
              key={index}
              question={item.question}
              answer={item.answer}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
