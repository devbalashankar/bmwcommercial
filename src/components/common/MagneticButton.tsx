'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps extends React.ComponentPropsWithoutRef<typeof motion.button> {
  children: React.ReactNode;
  className?: string;
  range?: number; // Attraction distance
  strength?: number; // Movement multiplier
}

export default function MagneticButton({
  children,
  className = '',
  range = 60,
  strength = 0.35,
  style,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Position coordinates for the container
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs
  const springConfig = { damping: 15, stiffness: 150, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Parallax coordinates for the text/content inside the button
  const textX = useMotionValue(0);
  const textY = useMotionValue(0);
  const textSpringX = useSpring(textX, springConfig);
  const textSpringY = useSpring(textY, springConfig);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const btnX = rect.left + rect.width / 2;
      const btnY = rect.top + rect.height / 2;

      const distanceX = e.clientX - btnX;
      const distanceY = e.clientY - btnY;

      // Distance formula
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      if (distance < range) {
        setIsHovered(true);
        // Pull button container
        x.set(distanceX * strength);
        y.set(distanceY * strength);

        // Pull text inner content (slightly less for depth effect, avoiding edge clipping)
        textX.set(distanceX * (strength * 0.2));
        textY.set(distanceY * (strength * 0.2));
      } else {
        setIsHovered(false);
        x.set(0);
        y.set(0);
        textX.set(0);
        textY.set(0);
      }
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      x.set(0);
      y.set(0);
      textX.set(0);
      textY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (button) button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [range, strength, x, y, textX, textY]);

  return (
    <motion.button
      ref={ref as any}
      style={{ x: springX, y: springY, ...style }}
      className={`relative inline-flex items-center justify-center border-metallic overflow-hidden rounded-full transition-all duration-300 ${className}`}
      data-interactive="true"
      {...props}
    >
      {/* Background Glow Layer */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 pointer-events-none rounded-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Moving Content Parallax Layer */}
      <motion.span
        style={{ x: textSpringX, y: textSpringY }}
        className="relative z-10 flex items-center justify-center"
      >
        {children}
      </motion.span>
    </motion.button>
  );
}
