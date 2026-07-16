"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth spring physics for rotation
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });
  
  // Transform values for card rotation
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);

  // Spotlight coordinates (gradient glow)
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Position coordinates between 0 and 1
    const relX = (e.clientX - left) / width;
    const relY = (e.clientY - top) / height;
    
    // Center-offset variables in range [-0.5, 0.5]
    x.set(relX - 0.5);
    y.set(relY - 0.5);
    
    setSpotlightPos({ x: e.clientX - left, y: e.clientY - top });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`glass-panel rounded-2xl relative overflow-hidden p-6 md:p-8 cursor-pointer ${className}`}
    >
      {/* Moving Spotlight Glow */}
      <div
        className="absolute pointer-events-none transition-opacity duration-300"
        style={{
          width: "300px",
          height: "300px",
          top: spotlightPos.y - 150,
          left: spotlightPos.x - 150,
          opacity: isHovered ? 0.15 : 0,
          background: "radial-gradient(circle, #00F5FF 0%, transparent 70%)",
          mixBlendMode: "screen",
        }}
      />
      {/* Contents with 3D depth */}
      <div style={{ transform: "translateZ(20px)" }} className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
}
