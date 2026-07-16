"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { PROFILE } from "@/utils/constants";
import MagneticButton from "../ui/MagneticButton";

// Dynamically import Three.js canvas to avoid SSR errors
const FloatingCanvas3D = dynamic(
  () => import("../canvas/FloatingCanvas3D"),
  { ssr: false, loading: () => <div className="w-full h-full min-h-[350px] flex items-center justify-center text-gray-500 font-space text-sm">Initializing 3D Core...</div> }
);

function Typewriter({ words }: { words: string[] }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[wordIndex];

    const typeSpeed = isDeleting ? 40 : 80;
    
    if (!isDeleting && currentText === fullWord) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText(
          isDeleting
            ? fullWord.substring(0, currentText.length - 1)
            : fullWord.substring(0, currentText.length + 1)
        );
      }, typeSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, words]);

  return (
    <span className="relative">
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-glow to-accent-violet">
        {currentText}
      </span>
      <span className="absolute -right-1 bottom-0 w-[2px] h-[90%] bg-accent-cyan animate-pulse" />
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-20 xs:pt-24 pb-10 xs:pb-12 overflow-hidden px-4 sm:px-6 md:px-12 w-full hero-background-gradient"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full z-10">
        
        {/* Left Content Side */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center text-left space-y-5 xs:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center space-x-2"
          >
            <span className="h-[1px] w-8 bg-accent-cyan" />
            <span className="font-space text-xs xs:text-sm text-accent-cyan font-semibold tracking-widest uppercase">
              Hello, I'm
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-space font-extrabold tracking-tight text-white leading-tight uppercase"
          >
            MANDAVA PURNA
            <br />
            VENKATA SAI
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-accent-cyan/80">
              SUMANTH
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-space text-base xs:text-lg sm:text-2xl md:text-3xl font-medium tracking-wide text-gray-300 min-h-[40px] flex items-center"
          >
            <span className="mr-2 xs:mr-3">A dedicated</span>
            <Typewriter words={PROFILE.titles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-sm xs:text-base sm:text-lg max-w-xl leading-relaxed"
          >
            Specialized in crafting scalable server architectures, resilient APIs, and intelligence pipelines. Combining core Java engineering with modern AI multi-agent workflows.
          </motion.p>

          {/* Action CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 xs:pt-4"
          >
            {/* View Projects */}
            <MagneticButton
              href="#projects"
              className="flex items-center space-x-2 px-4 xs:px-6 py-2.5 xs:py-3.5 bg-white text-bg-void font-space text-xs xs:text-sm tracking-wider uppercase font-bold rounded-lg shadow-lg hover:bg-accent-cyan hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all"
            >
              <span>View Projects</span>
              <ArrowRight size={14} />
            </MagneticButton>

            {/* Let's Connect */}
            <MagneticButton
              href="#contact"
              className="flex items-center space-x-2 px-4 xs:px-6 py-2.5 xs:py-3.5 bg-white/5 border border-white/10 hover:border-accent-cyan/50 text-white font-space text-xs xs:text-sm tracking-wider uppercase font-bold rounded-lg transition-all"
            >
              <span>Let's Connect</span>
            </MagneticButton>

            {/* Download Resume */}
            <MagneticButton
              href="/resume.pdf" 
              download="Mandava_Sumanth_Resume.pdf"
              className="flex items-center space-x-2 px-4 xs:px-6 py-2.5 xs:py-3.5 bg-transparent text-gray-400 hover:text-white font-space text-xs xs:text-sm tracking-wider uppercase font-bold transition-colors"
            >
              <Download size={14} />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Content Side: Profile Image with 3D Particles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="col-span-1 lg:col-span-5 flex items-center justify-center relative min-h-[300px] xs:min-h-[400px]"
        >
          {/* 3D Particle Canvas floating in the background */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <FloatingCanvas3D />
          </div>

          {/* Glowing Profile Image Frame */}
          <div className="relative z-10 w-[200px] h-[200px] xs:w-[240px] xs:h-[240px] sm:w-[280px] sm:h-[280px] rounded-full p-[2px] bg-gradient-to-tr from-accent-cyan to-accent-violet shadow-[0_0_40px_rgba(0,212,255,0.25)] group hover:shadow-[0_0_50px_rgba(0,212,255,0.4)] transition-all duration-500">
            <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center relative">
              <Image
                src="/images/profile.webp"
                alt={PROFILE.name}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Glow outer ring */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet opacity-30 blur-md -z-10 group-hover:opacity-50 transition-opacity" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
