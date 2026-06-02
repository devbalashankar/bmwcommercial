import React from 'react';
import Hero from '@/components/sections/Hero';
import ScrollCanvas from '@/components/sections/ScrollCanvas';
import CockpitSimulator from '@/components/sections/CockpitSimulator';
import SpecsGrid from '@/components/sections/SpecsGrid';
import About from '@/components/sections/About';
import CallToAction from '@/components/sections/CallToAction';

export default function Home() {
  return (
    <div className="relative bg-black w-full min-h-screen">
      {/* 1. Hero Introduction */}
      <Hero />

      {/* 2. Scroll-Bound Canvas Wireframe Model (Sticky 300vh Section) */}
      <ScrollCanvas />

      {/* 3. Interactive Cabin Cockpit Dashboard Simulator */}
      <CockpitSimulator />

      {/* 4. Specifications Grid */}
      <SpecsGrid />

      {/* 5. Dedicated About & Credits Section */}
      <About />

      {/* 6. Reservator configuration closing section */}
      <CallToAction />
    </div>
  );
}
