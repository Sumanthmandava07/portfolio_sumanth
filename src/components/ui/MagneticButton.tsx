"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  download?: string;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  download,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    // Magnetic pull sensitivity
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const buttonProps = {
    className,
    onClick,
    animate: { x: position.x, y: position.y },
    transition: { type: "spring", stiffness: 200, damping: 15, mass: 0.1 },
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block interactive"
    >
      {href ? (
        <motion.a 
          href={href} 
          download={download}
          {...(buttonProps as any)}
        >
          {children}
        </motion.a>
      ) : (
        <motion.button 
          type="button"
          {...(buttonProps as any)}
        >
          {children}
        </motion.button>
      )}
    </div>
  );
}
