"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Award, Calendar, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import MagneticButton from "../ui/MagneticButton";

export default function Certificates() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % CERTIFICATIONS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length);
  };

  return (
    <section
      id="certificates"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            06. Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            Certifications
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Carousel Deck Container */}
        <div className="relative w-full flex flex-col items-center">
          
          <div className="relative w-full min-h-[280px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-2xl px-4"
              >
                <GlassCard className="border-accent-cyan/10 hover:border-accent-cyan/30 text-center flex flex-col items-center justify-center p-8 md:p-12 relative overflow-hidden group">
                  
                  {/* Decorative glowing background badge */}
                  <div className="absolute w-[200px] h-[200px] bg-accent-cyan/5 rounded-full blur-[60px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                  <span className="p-4 bg-accent-cyan/10 border border-accent-cyan/20 rounded-full text-accent-cyan mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Award size={36} />
                  </span>

                  <h3 className="font-space text-2xl font-bold text-white uppercase tracking-wider mb-2">
                    {CERTIFICATIONS[currentIndex].title}
                  </h3>

                  <span className="font-space text-xs font-bold text-accent-cyan uppercase tracking-widest mb-6">
                    Issued by {CERTIFICATIONS[currentIndex].issuer}
                  </span>

                  <div className="flex items-center space-x-6 text-gray-400 text-xs font-space mb-8">
                    <div className="flex items-center space-x-2">
                      <Calendar size={14} className="text-accent-violet" />
                      <span>Year: {CERTIFICATIONS[currentIndex].date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ShieldCheck size={14} className="text-accent-violet" />
                      <span>Verified Node</span>
                    </div>
                  </div>

                  <MagneticButton
                    href={CERTIFICATIONS[currentIndex].credential}
                    className="px-6 py-3 bg-white text-bg-void font-space text-xs uppercase tracking-widest font-bold rounded-lg shadow-md hover:bg-accent-cyan hover:shadow-cyan-400/25 transition-all"
                  >
                    Verify Credential
                  </MagneticButton>

                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation Controller Controls */}
          <div className="flex items-center space-x-4 mt-8">
            <MagneticButton
              onClick={handlePrev}
              className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <ChevronLeft size={20} />
            </MagneticButton>

            {/* Slide Index Progress indicators */}
            <div className="flex items-center space-x-2">
              {CERTIFICATIONS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? "w-8 bg-accent-cyan" 
                      : "w-2 bg-white/10 hover:bg-white/20"
                  }`}
                />
              ))}
            </div>

            <MagneticButton
              onClick={handleNext}
              className="p-3 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
            >
              <ChevronRight size={20} />
            </MagneticButton>
          </div>

        </div>

      </div>
    </section>
  );
}
