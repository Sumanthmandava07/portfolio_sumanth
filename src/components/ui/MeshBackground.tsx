"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useEffect, useState } from "react";

export default function MeshBackground() {
  const mouse = useMousePosition();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-bg-void">
      {/* Grid Overlay */}
      <div className="grid-overlay" />

      {/* Noise Texture */}
      <div className="noise-overlay" />

      {/* Aurora Backdrop Blobs */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
      </div>

      {/* Global Mouse Reactive Lighting Spotlight */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none opacity-40 blur-[130px] mix-blend-screen transition-transform duration-200"
        style={{
          background: "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, rgba(6, 182, 212, 0.04) 50%, transparent 70%)",
          transform: `translate(${mouse.x - 300}px, ${mouse.y - 300}px)`,
        }}
      />
    </div>
  );
}
