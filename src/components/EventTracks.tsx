'use client';

import { AnimatedHeading } from './shared/AnimatedHeading';
import { Card } from './shared/Card';
import { TRACK_DETAILS } from '../utils/constants';

export function EventTracks() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-fastera-bg">
      <div className="max-w-6xl mx-auto">
        <AnimatedHeading>
          <h2 className="text-4xl lg:text-5xl font-bold font-heading text-fastera-text text-center mb-12">
            Event Tracks
          </h2>
        </AnimatedHeading>

        <div className="grid md:grid-cols-2 gap-8">
          <Card gradient="blue" hover>
            <div className="mb-4">
              <span className="inline-block bg-fastera-coral text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {TRACK_DETAILS.fastalk.type}
              </span>
              <h3 className="text-3xl font-bold text-fastera-text">{TRACK_DETAILS.fastalk.title}</h3>
            </div>
            <p className="text-fastera-text mb-6 opacity-90">{TRACK_DETAILS.fastalk.description}</p>
            <ul className="space-y-3">
              {TRACK_DETAILS.fastalk.items.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-fastera-coral text-xl mr-3 font-bold">✓</span>
                  <span className="text-fastera-text">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card gradient="mint" hover>
            <div className="mb-4">
              <span className="inline-block bg-fastera-sunset text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {TRACK_DETAILS.fastech.type}
              </span>
              <h3 className="text-3xl font-bold text-fastera-text">{TRACK_DETAILS.fastech.title}</h3>
            </div>
            <p className="text-fastera-text mb-6 opacity-90">{TRACK_DETAILS.fastech.description}</p>
            <ul className="space-y-3">
              {TRACK_DETAILS.fastech.items.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-fastera-sunset text-xl mr-3 font-bold">✓</span>
                  <span className="text-fastera-text">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
