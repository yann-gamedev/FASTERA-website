'use client';

import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { EventTracks } from '../components/EventTracks';
import { Timeline } from '../components/Timeline';
import { Benefits } from '../components/Benefits';
import { WhyJoin } from '../components/WhyJoin';
import { FAQ } from '../components/FAQ';
import { CTA } from '../components/CTA';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <EventTracks />
      <Timeline />
      <Benefits />
      <WhyJoin />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
