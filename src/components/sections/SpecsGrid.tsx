'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Eye, Sliders, Wind, Zap, ArrowUpRight } from 'lucide-react';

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
    style={{ marginRight: '12px' }}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function SpecsGrid() {
  const cards = [
    {
      icon: <Zap size={20} className="text-accent-blue" />,
      title: 'M TwinPower Turbo Inline-6',
      desc: 'High-revving 3.0-litre engine generating 510 HP and 650 Nm of torque. Twin mono-scroll turbochargers feed charge-air straight to cylinder rows.',
      extra: 'Forged crankshaft • 3D printed cylinder head core',
    },
    {
      icon: <Sliders size={20} className="text-accent-purple" />,
      title: 'Active M Differential',
      desc: 'Active locking differential monitors wheel speeds to optimize rear-wheel power distribution during high-speed cornering drift maneuvers.',
      extra: 'Torque vectoring • Adaptive locks (0% to 100%)',
    },
    {
      icon: <Wind size={20} className="text-accent-gold" />,
      title: 'Aerodynamics Cd 0.28',
      desc: 'Functional carbon roof vents, M side gills, active cooling air flaps, and wheel spoilers direct high-speed flow around rear arches.',
      extra: 'Carbon splitter • Dynamic air guides',
    },
    {
      icon: <Eye size={20} className="text-accent-blue" />,
      title: 'Intelligent M-xDrive AWD',
      desc: 'Rear-biased all-wheel system with fully configurable driving modes. Choose between 4WD, 4WD Sport, or absolute 2WD rear-only layouts.',
      extra: 'Multi-plate clutch • Differential integration',
    },
  ];

  return (
    <section id="specs" className="relative py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
        
        {/* Header (Centered) */}
        <div className="mb-20 text-center flex flex-col items-center justify-center">
          <div className="flex items-center space-x-2 justify-center mb-4">
            <span className="h-[1px] w-8 bg-accent-blue" />
            <span className="text-xs uppercase tracking-widest text-accent-blue font-mono font-semibold">
              SPECIFICATIONS
            </span>
            <span className="h-[1px] w-8 bg-accent-blue" />
          </div>
          <div className="overflow-hidden w-full py-1.5 flex justify-center">
            <motion.h2
              initial={{ y: '110%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-6xl font-light tracking-tight text-white mb-6 text-center"
            >
              ELEVATED <span className="font-semibold text-gradient-blue text-glow">ENGINEERING</span>
            </motion.h2>
          </div>
          <p className="text-neutral-300 text-base md:text-lg max-w-2xl font-light leading-relaxed text-center mx-auto mb-0">
            The BMW M4 Coupe marries motorsports engineering directly to production dynamics. Every mechanical asset operates under precise digital coordination.
          </p>
        </div>

        {/* Grid Layout (Symmetrical 2x2 grid, all cards have md:col-span-6) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as any }}
              className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 flex flex-col justify-between items-center text-center min-h-[320px] border-metallic md:col-span-6"
            >
              <div className="flex flex-col items-center text-center w-full">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-8 mx-auto">
                  {card.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-display font-medium text-white mb-4 text-center">{card.title}</h3>
                <p className="text-neutral-300 text-sm md:text-base font-light leading-relaxed max-w-xl mb-0 text-center mx-auto">{card.desc}</p>
              </div>

              {card.extra && (
                <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-center text-[10px] text-neutral-400 font-mono tracking-wider w-full">
                  <span className="text-center w-full">{card.extra}</span>
                </div>
              )}
            </motion.div>
          ))}

          {/* Symmetrical Custom Credits Card (Full width at bottom) */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-panel p-8 md:p-12 rounded-3xl border border-accent-blue/15 bg-gradient-to-br from-black via-zinc-950 to-accent-blue/5 md:col-span-12 flex flex-col items-center justify-center text-center gap-10 border-metallic shadow-2xl"
          >
            <div className="max-w-3xl flex flex-col items-center justify-center">
              <div className="flex items-center space-x-2 text-accent-blue text-xs font-mono font-semibold tracking-widest uppercase mb-4 justify-center">
                <Cpu size={14} className="animate-spin" style={{ animationDuration: '4s' }} />
                <span>EXPERIENCE DEVELOPER</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-4 text-center">
                Crafted by Shankar
              </h3>
              <p className="text-neutral-300 text-sm md:text-base font-light leading-relaxed mb-0 text-center">
                This digital experience stands at the intersection of high-fidelity web technology and automotive art. Sourced from direct photographic materials, visual layers and grids center perfectly on screen configurations to deliver fluid performance.
              </p>
            </div>

            <a
              href="https://instagram.com/monkey.d.luffy.94"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-2.5 bg-black/40 hover:bg-accent-blue/10 text-white font-bold border border-white/10 hover:border-accent-blue/40 rounded-full uppercase transition-all duration-300 shadow-md"
              style={{ padding: '0.875rem 3.5rem', fontSize: '9.5px', letterSpacing: '0.2em' }}
              data-interactive="true"
            >
              <InstagramIcon size={14} className="mr-3" />
              <span>Contact Shankar</span>
              <ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
