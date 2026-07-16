"use client";

import { motion } from "framer-motion";
import { ExternalLink, Cpu, Shield, TrendingUp, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import MagneticButton from "../ui/MagneticButton";

// Abstract theme graphic overlays for projects
function ProjectGraphic({ id }: { id: string }) {
  if (id === "proj-1") {
    // AI Pipeline Theme: Nodes, lines, neural sparkles
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-bg-void to-cyan-950/20 flex items-center justify-center overflow-hidden">
        <div className="absolute w-[150px] h-[150px] bg-accent-violet/10 rounded-full blur-2xl top-4 left-4" />
        <div className="absolute w-[150px] h-[150px] bg-accent-cyan/10 rounded-full blur-2xl bottom-4 right-4" />
        <svg className="w-2/3 h-2/3 opacity-40 text-accent-cyan" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="30" r="6" stroke="currentColor" strokeWidth="1" />
          <circle cx="30" cy="65" r="5" stroke="currentColor" strokeWidth="1" />
          <circle cx="70" cy="65" r="5" stroke="currentColor" strokeWidth="1" />
          <path d="M50 36 L30 60 M50 36 L70 60" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
          <path d="M30 65 H70" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="10" stroke="#7C3AED" strokeWidth="1" className="animate-pulse" />
        </svg>
        <Sparkles className="absolute text-accent-cyan w-6 h-6 animate-bounce top-1/3 right-1/4" />
      </div>
    );
  }

  if (id === "proj-2") {
    // Healthcare Theme: Heartbeat grid & vitals
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-teal-950/30 via-bg-void to-cyan-950/20 flex items-center justify-center overflow-hidden">
        <div className="absolute w-[180px] h-[180px] bg-teal-500/5 rounded-full blur-3xl" />
        <svg className="w-full h-1/2 opacity-25 text-accent-cyan" viewBox="0 0 200 100" fill="none">
          <path
            d="M 10 50 L 50 50 L 60 20 L 70 80 L 80 50 L 120 50 L 130 10 L 140 90 L 150 50 L 190 50"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <Cpu className="absolute text-accent-cyan w-8 h-8 opacity-60" />
      </div>
    );
  }

  if (id === "proj-3") {
    // Kiosk System: Server stacks & security shield
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/30 via-bg-void to-slate-950/40 flex items-center justify-center overflow-hidden">
        <div className="absolute w-[150px] h-[150px] bg-accent-violet/10 rounded-full blur-2xl" />
        <svg className="w-1/2 h-1/2 opacity-30 text-accent-violet" viewBox="0 0 100 100" fill="none">
          <rect x="20" y="20" width="60" height="15" rx="2" stroke="currentColor" strokeWidth="1" />
          <rect x="20" y="45" width="60" height="15" rx="2" stroke="currentColor" strokeWidth="1" />
          <rect x="20" y="70" width="60" height="15" rx="2" stroke="currentColor" strokeWidth="1" />
          <circle cx="28" cy="27.5" r="2" fill="currentColor" />
          <circle cx="28" cy="52.5" r="2" fill="currentColor" />
          <circle cx="28" cy="77.5" r="2" fill="currentColor" />
        </svg>
        <Shield className="absolute text-accent-violet w-8 h-8 opacity-60" />
      </div>
    );
  }

  // Stock Forecasting Theme: Analytics graph & metrics
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/30 via-bg-void to-slate-950/40 flex items-center justify-center overflow-hidden">
      <div className="absolute w-[180px] h-[180px] bg-accent-glow/5 rounded-full blur-3xl" />
      <svg className="w-3/4 h-2/3 opacity-30 text-accent-glow" viewBox="0 0 120 80" fill="none">
        <path
          d="M 10 70 L 30 55 L 50 60 L 70 35 L 90 45 L 110 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 10 70 H 110"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
      </svg>
      <TrendingUp className="absolute text-accent-glow w-8 h-8 opacity-60" />
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            03. Case Studies
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            Featured Projects
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="h-full flex"
            >
              <GlassCard className="flex flex-col justify-between w-full h-full hover:border-accent-cyan/30 group">
                
                <div className="space-y-6">
                  {/* Project Banner Visual */}
                  <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/5 bg-slate-900/50">
                    <ProjectGraphic id={proj.id} />
                    
                    {/* Shadow masking overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-slate via-transparent to-transparent opacity-65" />
                  </div>

                  {/* Project metadata */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-space text-[10px] text-accent-cyan font-bold tracking-widest uppercase px-2.5 py-1 bg-accent-cyan/10 rounded-full">
                        {proj.id === "proj-1" || proj.id === "proj-3" ? "Backend Core" : "Intelligence ML"}
                      </span>
                    </div>

                    <h3 className="font-space text-xl font-bold text-white uppercase tracking-wider group-hover:text-accent-cyan transition-colors">
                      {proj.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                </div>

                {/* Tech tags and action CTAs */}
                <div className="mt-8 space-y-6">
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((tag) => (
                      <span
                        key={tag}
                        className="font-space text-[10px] text-gray-300 font-semibold bg-white/5 border border-white/5 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Link Row */}
                  <div className="flex items-center space-x-4 border-t border-white/5 pt-4">
                    <MagneticButton
                      href={proj.github}
                      className="flex items-center space-x-2 text-xs font-space font-semibold uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
                    >
                      <FaGithub size={14} />
                      <span>Source</span>
                    </MagneticButton>

                    <MagneticButton
                      href={proj.demo}
                      className="flex items-center space-x-2 text-xs font-space font-semibold uppercase tracking-wider text-accent-cyan hover:text-accent-glow transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </MagneticButton>
                  </div>
                </div>

              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
