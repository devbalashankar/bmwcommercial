'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, Zap, Music } from 'lucide-react';

type ModeType = 'ease' | 'sport' | 'expressive';

interface ModeConfig {
  name: string;
  glowColor: string;
  textColor: string;
  speed: number;
  power: number;
  gear: string;
  status: string;
  hudMessage: string;
  trackName?: string;
  trackArtist?: string;
  specs: { label: string; value: string }[];
}

export default function CockpitSimulator() {
  const [activeMode, setActiveMode] = useState<ModeType>('sport'); // Default to Sport for M4!

  const modes: Record<ModeType, ModeConfig> = {
    ease: {
      name: 'M Comfort Mode',
      glowColor: 'rgba(226, 192, 141, 0.25)', // Gold/Amber
      textColor: 'text-accent-gold',
      speed: 82,
      power: 24,
      gear: 'D8',
      status: 'ADAPTIVE M SUSPENSION: COMFORT',
      hudMessage: 'Adaptive cruise active • Route cleared via A9 Autobahn',
      specs: [
        { label: 'Ambient Interior', value: 'Amber Warmth' },
        { label: 'Exhaust Valving', value: 'Closed (Silent)' },
        { label: 'Differential Lock', value: 'Comfort Adaptive' },
      ],
    },
    sport: {
      name: 'M Sport Mode',
      glowColor: 'rgba(44, 110, 255, 0.3)', // Gemini Blue
      textColor: 'text-accent-blue',
      speed: 185,
      power: 82,
      gear: 'S6',
      status: 'M SERVOTRONIC: SPORT STEERING ACTIVE',
      hudMessage: 'Peak response active • M dynamic mode engaged • 650Nm active',
      specs: [
        { label: 'Ambient Interior', value: 'Gemini Electric Blue' },
        { label: 'Exhaust Valving', value: 'Fully Open (Sport)' },
        { label: 'Differential Lock', value: 'M Sport (Locked 40%)' },
      ],
    },
    expressive: {
      name: 'M Track Mode',
      glowColor: 'rgba(134, 61, 255, 0.25)', // Purple
      textColor: 'text-accent-purple',
      speed: 264,
      power: 98,
      gear: 'S8',
      status: 'DSC DEACTIVATED • LAPTIMER ACTIVE',
      hudMessage: 'Lap 3: 1:42.54 • Sound Engine: M Performance Symphonic',
      trackName: 'M Performance Symphonic',
      trackArtist: 'Shankar',
      specs: [
        { label: 'Ambient Interior', value: 'Neon Obsidian Purple' },
        { label: 'Exhaust Valving', value: 'Bypassed (Track-Only)' },
        { label: 'Differential Lock', value: 'M Track (Locked 100%)' },
      ],
    },
  };

  const config = modes[activeMode];

  return (
    <section id="simulator" className="relative py-32 bg-background overflow-hidden dot-grid">
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full relative z-10 flex flex-col items-center">
        
        {/* Section Header (Centered) */}
        <div className="mb-16 text-center flex flex-col items-center justify-center max-w-3xl">
          <div className="flex items-center space-x-2 justify-center mb-4">
            <span className="h-[1px] w-8 bg-accent-blue" />
            <span className="text-xs uppercase tracking-widest text-accent-blue font-mono font-semibold">
              Interactive Dashboard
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
              THE DIGITAL <span className="font-semibold text-gradient-blue text-glow">SOUL</span>
            </motion.h2>
          </div>
          <p className="text-neutral-300 text-base md:text-lg max-w-2xl font-light leading-relaxed text-center mx-auto mb-0">
            Step inside the carbon cockpit of the BMW M4. Toggle driving profiles below to witness how the HUD display, steering metrics, and exhaust configurations morph dynamically.
          </p>
        </div>

        {/* Driving Mode Buttons: Centered and Horizontally Aligned with Spacing */}
        <div className="flex flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 w-full max-w-4xl mb-12">
          {(Object.keys(modes) as ModeType[]).map((modeKey) => {
            const item = modes[modeKey];
            const isActive = activeMode === modeKey;
            return (
              <button
                key={modeKey}
                onClick={() => setActiveMode(modeKey)}
                className={`glass-panel px-7 py-3 rounded-full border transition-all duration-500 flex items-center justify-center space-x-3 w-auto shadow-md mx-2 ${
                  isActive
                    ? 'border-white/20 bg-white/[0.04] shadow-[0_10px_25px_rgba(44,110,255,0.08)]'
                    : 'border-white/5 hover:border-white/10 bg-transparent'
                }`}
                data-interactive="true"
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    isActive ? 'bg-accent-blue scale-125 shadow-[0_0_8px_#2c6eff]' : 'bg-neutral-600'
                  }`}
                />
                <h3 className={`font-display text-sm font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-neutral-400'}`}>
                  {item.name}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Speed and Cockpit telemetry dashboard (Centered vertically below) */}
        <div className="w-full max-w-4xl relative">
          
          {/* Ambient Backlight Glow behind cockpit */}
          <div
            className="absolute inset-0 rounded-[32px] blur-[120px] opacity-45 pointer-events-none transition-all duration-1000"
            style={{ backgroundColor: config.glowColor }}
          />

          {/* Simulated Cockpit Panel */}
          <div className="relative glass-panel rounded-[32px] border border-white/12 overflow-hidden shadow-2xl bg-zinc-950/80 p-8 md:p-12 flex flex-col justify-between aspect-[16/10] w-full">
            
            {/* Windshield HUD (Centered) */}
            <div className="w-full">
              <span className="text-[9px] text-neutral-400 font-mono tracking-widest uppercase block mb-3 text-center">
                BMW M-PROJECTOR HUD (WINDSHIELD BASE)
              </span>
              
              <div className="w-full glass-panel border border-white/12 rounded-2xl px-6 py-4 flex items-center justify-between relative overflow-hidden backdrop-blur-md">
                <div
                  className="absolute inset-x-0 bottom-0 h-[2px] transition-all duration-1000"
                  style={{ backgroundColor: config.glowColor }}
                />
                <div className="flex items-center space-x-3 text-white">
                  <Zap size={14} className={config.textColor} />
                  <span className="text-xs md:text-sm font-light tracking-wide truncate max-w-[200px] md:max-w-md">
                    {config.hudMessage}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-white">
                  <span className="text-2xl font-bold font-mono tracking-wider">{config.speed}</span>
                  <span className="text-xs text-neutral-400 font-mono font-medium">KM/H</span>
                </div>
              </div>
            </div>

            {/* Centered Speedometer Visual Display */}
            <div className="flex-grow flex items-center justify-center my-6">
              <div className="relative w-full max-w-xs aspect-video flex flex-col items-center justify-center">
                
                {/* Speed Dial Ring */}
                <div className="relative w-44 h-44 rounded-full border border-white/5 flex items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full border border-transparent transition-all duration-1000"
                    style={{ boxShadow: `inset 0 0 25px ${config.glowColor}`, borderColor: config.glowColor }}
                  />
                  
                  {/* Speed value */}
                  <div className="text-center relative z-10">
                    <motion.div
                      key={config.speed}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-5xl md:text-6xl font-display font-semibold tracking-tight text-white"
                    >
                      {config.speed}
                    </motion.div>
                    <span className="text-[9px] text-neutral-400 font-mono tracking-widest uppercase mt-1 block">
                      SPEED KM/H
                    </span>
                  </div>

                  {/* Circular power bar */}
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle
                      cx="88"
                      cy="88"
                      r="80"
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="5"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="88"
                      cy="88"
                      r="80"
                      stroke={activeMode === 'sport' ? '#2c6eff' : activeMode === 'ease' ? '#e2c08d' : '#863dff'}
                      strokeWidth="5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 80}
                      animate={{ strokeDashoffset: 2 * Math.PI * 80 * (1 - config.power / 100) }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                    />
                  </svg>
                </div>

                {/* Drive state badge */}
                <div className="absolute bottom-[-15px] bg-black/80 border border-white/10 backdrop-blur-md px-5 py-2 rounded-full flex items-center space-x-2 shadow-lg z-20">
                  <span className="text-[10px] text-neutral-400 font-mono">DRIVE MODE:</span>
                  <span className={`text-[11px] font-mono font-bold ${config.textColor}`}>{config.gear}</span>
                </div>
              </div>
            </div>

            {/* Symmetrical Telemetry readout inside the cockpit screen */}
            <div className="w-full mt-4 pt-5 border-t border-white/5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                {config.specs.map((spec, i) => (
                  <div key={i} className="glass-card px-4 py-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-center">
                    <span className="text-[9px] text-neutral-400 font-mono tracking-wider uppercase mb-1">{spec.label}</span>
                    <span className="text-xs text-white font-semibold font-mono truncate">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Cockpit Bottom details */}
            <div className="w-full flex items-center justify-between border-t border-white/5 pt-4 mt-4">
              <div className="flex items-center space-x-2">
                <Sliders size={12} className="text-neutral-400" />
                <span className="text-[9px] text-neutral-400 font-mono tracking-widest uppercase truncate max-w-[150px] md:max-w-none">
                  {config.status}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <AnimatePresence mode="wait">
                  {activeMode === 'expressive' ? (
                    <motion.div
                      key="music"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="flex items-center space-x-2 text-right"
                    >
                      <div className="text-[9px]">
                        <span className="text-white font-medium block">M Power Wave</span>
                        <span className="text-neutral-400 block">by Shankar</span>
                      </div>
                      <Music size={14} className="text-accent-purple animate-bounce" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="standard"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center space-x-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[10px] text-neutral-400 font-mono">TELEMETRY SYNCED</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
