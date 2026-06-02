'use client';

import React, { useRef } from 'react';
import { useScroll, motion, useTransform } from 'framer-motion';

export default function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Framer Motion scroll tracker (expanded scroll runway to h-[300vh] for 4 stages)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Card 1 (blue-bmw-01.jpg) animations: zooms, then tilts left and slides out left
  const card1Scale = useTransform(scrollYProgress, [0, 0.25], [0.95, 1.05]);
  const card1Opacity = useTransform(scrollYProgress, [0, 0.20, 0.35], [1, 1, 0]);
  const card1X = useTransform(scrollYProgress, [0.20, 0.35], ['0%', '-120%']);
  const card1Rotate = useTransform(scrollYProgress, [0.20, 0.35], [0, -12]);

  // Card 2 (blue-bmw-02.png) animations: slides in, stays, then tilts left and slides out left
  const card2Scale = useTransform(scrollYProgress, [0.20, 0.32, 0.48, 0.60], [0.9, 1, 1, 1.05]);
  const card2Opacity = useTransform(scrollYProgress, [0.20, 0.30, 0.48, 0.60], [0, 1, 1, 0]);
  const card2X = useTransform(scrollYProgress, [0.20, 0.32, 0.48, 0.60], ['120%', '0%', '0%', '-120%']);
  const card2Rotate = useTransform(scrollYProgress, [0.20, 0.32, 0.48, 0.60], [12, 0, 0, -12]);

  // Card 3 (blue-bmw-03.png) animations: slides in, stays, then tilts left and slides out left
  const card3Scale = useTransform(scrollYProgress, [0.46, 0.58, 0.74, 0.86], [0.9, 1, 1, 1.05]);
  const card3Opacity = useTransform(scrollYProgress, [0.46, 0.56, 0.74, 0.86], [0, 1, 1, 0]);
  const card3X = useTransform(scrollYProgress, [0.46, 0.58, 0.74, 0.86], ['120%', '0%', '0%', '-120%']);
  const card3Rotate = useTransform(scrollYProgress, [0.46, 0.58, 0.74, 0.86], [12, 0, 0, -12]);

  // Card 4 (blue-bmw-04.png) animations: slides in, stays and zooms
  const card4Scale = useTransform(scrollYProgress, [0.72, 0.84, 1], [0.9, 1, 1.05]);
  const card4Opacity = useTransform(scrollYProgress, [0.72, 0.82, 1], [0, 1, 0.8]);
  const card4X = useTransform(scrollYProgress, [0.72, 0.84], ['120%', '0%']);
  const card4Rotate = useTransform(scrollYProgress, [0.72, 0.84], [12, 0]);

  // Shared blur transition (exit blur removed to keep final image perfectly sharp)
  const blurValue = useTransform(
    scrollYProgress, 
    [0, 0.15, 0.35, 0.58, 0.82, 1], 
    ['blur(4px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(0px)']
  );

  return (
    <div
      ref={containerRef}
      id="design"
      className="relative bg-background h-[300vh] w-full"
    >
      {/* Sticky Presentation Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center px-8 md:px-16">
        
        {/* Shimmering background halo simulating Gemini blue gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(44,110,255,0.06)_0%,transparent_60%)] pointer-events-none" />

        {/* High-Resolution Overlay Stack for Cinematic Transitions */}
        <div className="relative w-full max-w-5xl aspect-video z-10">
          
          {/* Card 1: blue-bmw-01.jpg */}
          <motion.div
            style={{ 
              scale: card1Scale, 
              opacity: card1Opacity,
              x: card1X,
              rotate: card1Rotate,
              filter: blurValue
            }}
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 z-10 pointer-events-none" />
            <img
              src="/blue-bmw-01.jpg"
              alt="BMW Alpine White M Competition - Front View"
              className="w-full h-full object-cover scale-[1.10] origin-center"
            />
          </motion.div>

          {/* Card 2: blue-bmw-02.png */}
          <motion.div
            style={{ 
              scale: card2Scale, 
              opacity: card2Opacity,
              x: card2X,
              rotate: card2Rotate,
              filter: blurValue
            }}
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 z-10 pointer-events-none" />
            <img
              src="/blue-bmw-02.png"
              alt="BMW Alpine White M Competition - Profile View"
              className="w-full h-full object-cover scale-[1.10] origin-center"
            />
          </motion.div>

          {/* Card 3: blue-bmw-03.png */}
          <motion.div
            style={{ 
              scale: card3Scale, 
              opacity: card3Opacity,
              x: card3X,
              rotate: card3Rotate,
              filter: blurValue
            }}
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 z-10 pointer-events-none" />
            <img
              src="/blue-bmw-03.png"
              alt="BMW Alpine White M Competition - Detail View"
              className="w-full h-full object-cover scale-[1.10] origin-center"
            />
          </motion.div>

          {/* Card 4: blue-bmw-04.png */}
          <motion.div
            style={{ 
              scale: card4Scale, 
              opacity: card4Opacity,
              x: card4X,
              rotate: card4Rotate,
              filter: blurValue
            }}
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.8)]"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 z-10 pointer-events-none" />
            <img
              src="/blue-bmw-04.png"
              alt="BMW Alpine White M Competition - Perspective View"
              className="w-full h-full object-cover scale-[1.10] origin-center"
            />
          </motion.div>

        </div>

      </div>
    </div>
  );
}
