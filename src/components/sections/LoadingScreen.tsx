"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onFinish: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

export default function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isExiting, setIsExiting] = useState(false);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // Lock scroll on mount
    document.body.style.overflow = "hidden";

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    const particlesCount = 380;
    const particles: Particle[] = [];

    // Helper to spawn a particle from the entire bottom edge of the screen
    const spawnParticle = (p: Partial<Particle> = {}): Particle => {
      return {
        x: p.x !== undefined ? p.x : Math.random() * canvas.width, // Spawn anywhere along the width
        y: p.y !== undefined ? p.y : canvas.height + Math.random() * 40, // Spawn just below bottom edge
        vx: (Math.random() - 0.5) * 1.6, // Slight horizontal sway
        vy: -(Math.random() * 5 + 3.0), // Travel upward
        radius: Math.random() * 2 + 1.0,
        alpha: Math.random() * 0.6 + 0.4,
        color: "rgba(255, 255, 255, ",
      };
    };

    // Pre-populate particles to have them already floating upward when page loads
    for (let i = 0; i < particlesCount; i++) {
      if (i < 200) {
        // Pre-spread vertically
        const startX = Math.random() * canvas.width;
        const startY = Math.random() * canvas.height;
        particles.push(spawnParticle({ x: startX, y: startY }));
      } else {
        particles.push(spawnParticle());
      }
    }

    // Animation Loop
    const animate = () => {
      ctx.fillStyle = "rgba(10, 10, 10, 0.22)"; // Trails
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // If particle leaves top of screen, respawn it from the bottom
        if (p.y < -20 || p.x < -20 || p.x > canvas.width + 20) {
          particles[idx] = spawnParticle();
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.shadowColor = "#00D4FF";
        ctx.shadowBlur = 1.5;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Trigger exit transition after 2.2 seconds (gives time for dots to float up)
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      
      // Stop looping and trigger finish (0.8s slide buffer)
      const completeTimer = setTimeout(() => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        document.body.style.overflow = "unset";
        onFinish();
      }, 800);

      return () => clearTimeout(completeTimer);
    }, 2200);

    return () => {
      clearTimeout(exitTimer);
      window.removeEventListener("resize", handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      document.body.style.overflow = "unset";
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }} // Slide straight UP (same direction as particles)
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 bg-[#0A0A0A] z-[9999] overflow-hidden flex items-center justify-center select-none"
        >
          {/* Canvas particle renderer */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

          {/* Central LOADING... Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 pointer-events-none text-center"
          >
            <h1 className="font-space text-2xl md:text-3xl font-bold tracking-[0.6em] text-white pl-[0.6em] uppercase drop-shadow-[0_0_15px_rgba(0,212,255,0.4)]">
              LOADING...
            </h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
