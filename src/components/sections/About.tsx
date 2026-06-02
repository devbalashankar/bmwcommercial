'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowUpRight, Award, ShieldAlert } from 'lucide-react';

const InstagramIcon = ({ size = 16, className = '' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function About() {
  return (
    <section id="about" className="relative py-36 bg-background overflow-hidden border-t border-white/5 w-full">
      {/* Background gradients */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] bg-accent-purple/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container (Centered block element matching specs grid width) */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10 mt-12 text-center flex flex-col items-center">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col items-center justify-center text-center">
          <div className="flex items-center space-x-2 justify-center mb-4">
            <span className="h-[1px] w-8 bg-accent-blue" />
            <span className="text-xs uppercase tracking-widest text-accent-blue font-mono font-semibold">
              ABOUT THE PROJECT
            </span>
            <span className="h-[1px] w-8 bg-accent-blue" />
          </div>
          <div className="overflow-hidden w-full py-1.5 flex justify-center">
            <motion.h2
              initial={{ y: '110%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-5xl font-light tracking-tight text-white mb-6 text-center"
            >
              CREATIVE <span className="font-semibold text-gradient-blue text-glow">ENGINEERING</span>
            </motion.h2>
          </div>
        </div>

        {/* Large Glassmorphic Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as any }}
          className="w-full glass-panel border-metallic rounded-[32px] p-8 md:p-12 shadow-2xl flex flex-col items-center justify-center text-center gap-10"
        >
          {/* Brand Statement */}
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-light tracking-widest text-white mb-4 uppercase">
              BMW <span className="text-accent-blue font-semibold">M4 COUPE</span>
            </h3>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-0">
              An experience in electrical engineering, design, and immersive digital connectivity. Built to inspire the next era of mobility.
            </p>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/5 w-full max-w-md" />

          {/* Creator Credentials */}
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center space-x-2 text-accent-gold text-xs font-mono font-semibold tracking-widest uppercase mb-3 justify-center">
              <Award size={14} />
              <span>Creative Engineer</span>
            </div>
            <p className="text-white font-medium text-lg md:text-xl mb-2">
              Concept, design & frontend code by{' '}
              <a
                href="https://instagram.com/monkey.d.luffy.94"
                target="_blank"
                rel="noopener noreferrer"
                className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-purple to-accent-gold font-bold tracking-wide hover:underline decoration-accent-blue"
                style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}
                data-interactive="true"
              >
                Shankar
              </a>
            </p>
            <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-md mb-0">
              Crafted with Next.js, Framer Motion, and HTML5 Vector Projection.
            </p>
          </div>

        </motion.div>

        {/* Small Telemetry and Disclaimer detail */}
        <div className="mt-10 flex items-center justify-center space-x-2 text-[10px] text-neutral-500 font-mono">
          <ShieldAlert size={12} className="text-neutral-600" />
          <span>Interactive concept interface by Shankar • Developed for illustrative portfolios.</span>
        </div>

      </div>
    </section>
  );
}
