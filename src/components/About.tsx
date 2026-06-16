'use client';

import { AnimatedHeading } from './shared/AnimatedHeading';
import { Card } from './shared/Card';

export function About() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <AnimatedHeading>
          <h2 className="text-4xl lg:text-5xl font-bold font-heading text-fastera-text text-center mb-12">
            About FASTERA
          </h2>
        </AnimatedHeading>

        <div className="grid md:grid-cols-3 gap-8">
          <Card gradient="blue">
            <h3 className="text-2xl font-bold text-fastera-text mb-4">Our Mission</h3>
            <p className="text-fastera-text">
              FASTERA 2026 aims to empower the next generation of AI developers by emphasizing logical
              thinking and systematic problem-solving before diving into implementation.
            </p>
          </Card>

          <Card gradient="mint">
            <h3 className="text-2xl font-bold text-fastera-text mb-4">Why Logic First?</h3>
            <p className="text-fastera-text">
              Strong logical thinking forms the foundation of effective AI implementation. We believe
              understanding the "why" before the "how" leads to better solutions and sustainable skills.
            </p>
          </Card>

          <Card gradient="none">
            <h3 className="text-2xl font-bold text-fastera-text mb-4">What We Offer</h3>
            <p className="text-fastera-text">
              A blend of webinars (FasTalk) for theory and a hands-on bootcamp (FasTech) for practical
              skills. Learn from experts, build real projects, and join a thriving community.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
