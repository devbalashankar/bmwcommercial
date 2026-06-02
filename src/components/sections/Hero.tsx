'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Activity, ChevronDown } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  const specCards = [
    { icon: <Zap size={18} className="text-accent-blue" />, label: '0-100 KM/H', value: '3.5s' },
    { icon: <Activity size={18} className="text-accent-purple" />, label: 'TWINPOWER TURBO', value: '510 HP' },
    { icon: <ShieldCheck size={18} className="text-accent-gold" />, label: 'TORQUE OUTPUT', value: '650 NM' },
  ];

  return (
    <section
      id="vision"
      className="relative min-h-screen flex flex-col justify-between pt-40 pb-20 overflow-hidden bg-background dot-grid"
    >
      {/* Floating Gemini mesh glows */}
      <div className="absolute top-[15%] left-[10%] w-[450px] h-[450px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-accent-purple/80 rounded-full blur-[150px] opacity-[0.07] pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />

      {/* Large watermark background typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none overflow-hidden">
        <h1 className="font-display text-[15vw] font-black text-center text-white/[0.012] tracking-[0.18em] leading-none text-glow">
          PERFORMANCE
        </h1>
      </div>

      {/* Margins for spacious centering */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full flex-grow flex flex-col justify-center items-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-center flex flex-col items-center justify-center"
        >
          {/* Tagline */}
          <motion.div variants={itemVariants} className="mb-8 flex items-center justify-center space-x-3">
            <span className="h-[1px] w-8 bg-accent-blue" />
            <span className="text-xs uppercase tracking-widest text-accent-blue font-mono font-semibold">
              BMW M PERFORMANCE SELECTION
            </span>
            <span className="h-[1px] w-8 bg-accent-blue" />
          </motion.div>

          {/* Headline Masks */}
          <div className="space-y-4 mb-10 text-center w-full">
            <div className="overflow-hidden flex justify-center">
              <motion.h2
                variants={itemVariants}
                className="font-display text-5xl md:text-8xl font-extralight tracking-tight text-white leading-[1.05] text-center"
              >
                THE ULTIMATE
              </motion.h2>
            </div>
            <div className="overflow-hidden flex justify-center">
              <motion.h2
                variants={itemVariants}
                className="font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[1.05] text-gradient-blue text-glow text-center"
              >
                M4 COUPE.
              </motion.h2>
            </div>
          </div>

          {/* Divider line */}
          <motion.div
            variants={lineVariants}
            className="h-[1px] bg-gradient-to-r from-transparent via-accent-blue/30 to-transparent w-full max-w-2xl mb-10"
          />

          {/* Subtext and Action Buttons */}
          <motion.p
            variants={itemVariants}
            className="text-neutral-300 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-12 text-center"
          >
            A pure manifestation of motorsport-derived engineering. Equipped with a 510 HP inline 6-cylinder engine, M-xDrive all-wheel capabilities, and carbon composite aerodynamics. Sourced in high-resolution detail.
          </motion.p>

          <motion.div variants={itemVariants} className="flex justify-center items-center">
            <a href="#design">
              {/* Enlarged button size */}
              <MagneticButton
                className="bg-black/60 hover:bg-accent-blue/10 text-white font-semibold uppercase border border-accent-blue/40 hover:border-accent-blue shadow-[0_0_20px_rgba(44,110,255,0.15)] hover:shadow-[0_0_30px_rgba(44,110,255,0.3)] transition-all duration-300 rounded-full"
                style={{ padding: '0.875rem 3.5rem', fontSize: '11px', letterSpacing: '0.2em' }}
                range={50}
                strength={0.2}
              >
                <span>Experience Gallery</span>
              </MagneticButton>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Symmetrical Stats Cards */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full relative z-10">
        <div className="flex flex-col items-center justify-center gap-12 w-full">
          {/* Centered & Symmetrical Spec Cards */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-5xl mx-auto"
          >
            {specCards.map((card, index) => (
              <div
                key={index}
                className="glass-card px-8 py-5 rounded-2xl flex items-center justify-center space-x-5 border-metallic shadow-lg w-full"
              >
                <div className="p-3 bg-white/[0.03] rounded-xl border border-white/5 flex items-center justify-center">
                  {card.icon}
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
                    {card.label}
                  </div>
                  <div className="text-xl font-semibold tracking-wide text-white">
                    {card.value}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: 1 }}
            className="hidden lg:flex flex-col items-center space-y-2 cursor-pointer pb-2"
          >
            <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
              Scroll to explore
            </span>
            <ChevronDown size={14} className="text-neutral-400" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
