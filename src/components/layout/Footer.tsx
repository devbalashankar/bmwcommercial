'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black border-t border-white/5 py-10 overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10 w-full">
        {/* Bottom bar only */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full text-center">
          <div className="text-[11px] text-neutral-500 font-mono">
            &copy; {currentYear} BMW AG. Developed by Shankar. For demonstrative purposes only.
          </div>
          
          <button
            onClick={handleScrollTop}
            className="flex items-center space-x-2 text-xs text-neutral-400 hover:text-white transition-colors duration-300 group"
            data-interactive="true"
          >
            <span>Back to top</span>
            <div className="w-6 h-6 rounded-full bg-neutral-900 flex items-center justify-center group-hover:bg-neutral-800 transition-colors">
              <span className="transform group-hover:-translate-y-0.5 transition-transform">&uarr;</span>
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
