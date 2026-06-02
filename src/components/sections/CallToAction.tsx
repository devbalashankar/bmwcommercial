'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import MagneticButton from '../common/MagneticButton';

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

export default function CallToAction() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="configure"
      className="relative py-44 bg-background overflow-hidden flex flex-col items-center justify-center text-center w-full"
    >
      {/* Concentric glowing circular vectors */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-white/[0.03] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full border border-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full border border-white/[0.01] pointer-events-none" />

      {/* Gemini Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-accent-blue/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        
        {/* Title */}
        <div className="overflow-hidden w-full py-2 flex justify-center">
          <motion.h2
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-7xl font-extralight tracking-tight text-white mb-8 text-center"
          >
            THE APEX DRIVING <br />
            <span className="font-semibold text-gradient-blue text-glow">EXPERIENCE.</span>
          </motion.h2>
        </div>
        
        <p className="text-neutral-300 text-base md:text-lg max-w-xl font-light leading-relaxed mb-16 text-center">
          Reserve your slot for standard vehicle configurator release or consult with{' '}
          <a
            href="https://instagram.com/monkey.d.luffy.94"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-accent-blue underline decoration-accent-blue/40 hover:decoration-accent-blue transition-all font-medium"
            data-interactive="true"
          >
            Shankar
          </a>{' '}
          on interface designs.
        </p>

        {/* Interactive email form / Thank you message */}
        <div className="w-full max-w-md relative min-h-[60px] mb-10">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="flex items-center glass-panel border border-white/12 p-2 rounded-full w-full shadow-lg"
              >
                <input
                  type="email"
                  placeholder="Enter email for updates"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-transparent border-none text-white text-sm px-5 py-2 focus:outline-none flex-grow placeholder:text-neutral-500 font-light"
                  style={{ cursor: 'text' }}
                />
                
                <MagneticButton
                  type="submit"
                  disabled={loading}
                  className="bg-white hover:bg-neutral-200 text-black font-bold uppercase rounded-full shadow-lg"
                  style={{ padding: '0.75rem 2.5rem', fontSize: '9.5px', letterSpacing: '0.2em' }}
                  range={30}
                  strength={0.2}
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin block" />
                  ) : (
                    <span className="flex items-center space-x-2">
                      <span>Reserve</span>
                      <ArrowRight size={12} />
                    </span>
                  )}
                </MagneticButton>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel border border-emerald-500/20 bg-emerald-500/5 px-8 py-4 rounded-full flex items-center justify-center space-x-3 max-w-md mx-auto shadow-lg"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <Check size={12} className="text-emerald-500" />
                </div>
                <span className="text-sm font-semibold text-emerald-400 font-mono tracking-wider">
                  RESERVATION RECORDED.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="text-[10px] text-neutral-500 font-mono">
          Interactive concept interface by Shankar • No actual payments or data leaks.
        </p>

      </div>
    </section>
  );
}
