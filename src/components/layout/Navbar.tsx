'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../common/MagneticButton';
import { Sparkles, Menu, X } from 'lucide-react';

const BMWMLogo = () => (
  <svg
    viewBox="0 0 22 24"
    className="h-5 w-auto inline-block align-middle mr-2"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Stripe 1: Light Blue */}
    <polygon points="4,2 10,2 6,22 0,22" fill="#00aad2" />
    {/* Stripe 2: Dark Blue */}
    <polygon points="10,2 16,2 12,22 6,22" fill="#0d2c6c" />
    {/* Stripe 3: Red */}
    <polygon points="16,2 22,2 18,22 12,22" fill="#d1252a" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Vision', href: '#vision' },
    { name: 'Design', href: '#design' },
    { name: 'Simulator', href: '#simulator' },
    { name: 'Specs', href: '#specs' },
    { name: 'About', href: '#about' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
        className="fixed top-0 left-0 w-full z-40 transition-all duration-500"
        style={{ 
          paddingLeft: '38px', 
          paddingRight: '38px', 
          paddingTop: scrolled ? '12px' : '24px' 
        }}
      >
        <div
          className={`w-full flex items-center justify-between transition-all duration-500 px-6 py-3 rounded-full ${
            scrolled
              ? 'glass-panel shadow-lg shadow-black/40 border border-white/5 py-2.5 backdrop-blur-md'
              : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center text-white font-semibold text-lg whitespace-nowrap" data-interactive="true">
            <BMWMLogo />
            <span className="font-display font-extrabold tracking-widest whitespace-nowrap mr-2">B M W</span>
            <span className="text-[10px] bg-accent-blue/10 border border-accent-blue/30 text-accent-blue px-2 py-0.5 rounded-full uppercase tracking-wider font-mono animate-pulse">
              M4 Coupe
            </span>
          </a>

          {/* Desktop Navigation Links (Unified Smooth Capsule Navigation Bar with explicit item padding) */}
          <div 
            className="hidden md:flex items-center bg-white/[0.03] border border-white/8 backdrop-blur-md rounded-full shadow-inner"
            style={{ padding: '0.625rem 1.5rem', gap: '1rem' }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                style={{ padding: '0.25rem 0.75rem', margin: '0 0.25rem' }}
                className="text-neutral-400 hover:text-white text-xs font-semibold tracking-widest uppercase transition-colors duration-300 relative group whitespace-nowrap flex items-center justify-center"
                data-interactive="true"
              >
                <span className="relative">
                  {item.name}
                  <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-accent-blue transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </div>

          {/* CTA Button (Remodeled Premium Experience Button) */}
          <div className="hidden md:flex items-center space-x-4 whitespace-nowrap">
            <a href="#configure" className="whitespace-nowrap">
              <MagneticButton
                className="bg-white text-black hover:bg-neutral-200 font-bold uppercase transition-all duration-300 rounded-full shadow-md hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] whitespace-nowrap"
                style={{ padding: '0.625rem 2rem', fontSize: '9.5px', letterSpacing: '0.2em' }}
                range={40}
                strength={0.25}
              >
                Experience
              </MagneticButton>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-1"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] z-30 bg-black/95 backdrop-blur-xl md:hidden px-8 py-12 flex flex-col justify-between"
          >
            <div className="flex flex-col space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white text-2xl font-display font-light tracking-wide border-b border-white/5 pb-4"
                >
                  {item.name}
                </a>
              ))}
            </div>
            <div className="flex flex-col space-y-4">
              <a
                href="#configure"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 text-center bg-white text-black rounded-full text-lg font-medium"
              >
                Experience
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
