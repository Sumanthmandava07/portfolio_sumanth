"use client";

import { motion } from "framer-motion";
import { ArrowUp, Code, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { PROFILE } from "@/utils/constants";
import MagneticButton from "../ui/MagneticButton";

export default function Footer() {
  const handleScrollToTop = () => {
    const hero = document.getElementById("home");
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative w-full border-t border-white/5 bg-bg-void/40 backdrop-blur-sm py-12 px-6 md:px-12 mt-12 overflow-hidden select-none">
      
      {/* Absolute decorative glow lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/10 to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Animated Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToTop();
            }}
            whileHover={{ scale: 1.05 }}
            className="text-lg font-space font-bold tracking-widest text-white hover:text-accent-cyan transition-colors"
          >
            M P V S S
          </motion.a>
          <span className="font-space text-[10px] text-gray-500 tracking-wider">
            &copy; {new Date().getFullYear()} MANDAVA SUMANTH. ALL RIGHTS RESERVED.
          </span>
        </div>

        {/* Social Icons row */}
        <div className="flex items-center space-x-4">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={PROFILE.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <Code size={18} />
          </a>
          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Back to Top */}
        <MagneticButton
          onClick={handleScrollToTop}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 border border-white/5 hover:border-accent-cyan/30 text-gray-400 hover:text-white font-space text-xs uppercase tracking-widest font-semibold rounded-lg transition-colors cursor-pointer"
        >
          <span>Scroll Top</span>
          <ArrowUp size={12} className="animate-bounce" />
        </MagneticButton>

      </div>
    </footer>
  );
}
