"use client";

import { motion } from "framer-motion";
import { EXPERIENCE_TIMELINE } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import { Briefcase, Code, Award, Trophy, Zap } from "lucide-react";

const TIMELINE_ICONS: Record<string, React.ReactNode> = {
  briefcase: <Briefcase className="text-accent-cyan" size={14} />,
  code: <Code className="text-accent-violet" size={14} />,
  achievement: <Trophy className="text-accent-glow" size={14} />,
  journey: <Zap className="text-accent-cyan" size={14} />
};

export default function Experience() {
  // Filter events related to Internships, Coding Journey, Achievements
  const workAndJourneyEvents = EXPERIENCE_TIMELINE.filter(
    (item) => item.type === "internship" || item.type === "journey" || item.type === "achievement"
  );

  return (
    <section
      id="experience"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            04. Chronicle
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            Experience & Journey
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Timeline Path Container */}
        <div className="relative border-l border-white/5 pl-7 xs:pl-8 md:pl-12 space-y-10 xs:space-y-12 ml-3 xs:ml-4 md:ml-6 py-4">
          
          {/* Animated vertical track highlight */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent-cyan via-accent-violet to-transparent opacity-30" />

          {workAndJourneyEvents.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline Bullet Ring */}
              <span className="absolute -left-[41px] xs:-left-[45px] md:-left-[61px] top-2 flex h-8 w-8 items-center justify-center rounded-full bg-bg-void border-2 border-white/10 text-white shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:border-accent-cyan transition-colors">
                <span className="flex h-full w-full items-center justify-center rounded-full bg-slate-900 border border-white/5 hover:border-accent-cyan">
                  {TIMELINE_ICONS[event.icon] || TIMELINE_ICONS.code}
                </span>
              </span>

              {/* Event Card */}
              <GlassCard className="hover:border-accent-violet/30 group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  
                  {/* Event Title */}
                  <div className="space-y-1">
                    <h3 className="font-space text-lg font-bold text-white uppercase tracking-wider group-hover:text-accent-cyan transition-colors">
                      {event.title}
                    </h3>
                    <span className="font-space text-xs font-semibold text-gray-400 uppercase tracking-widest block">
                      {event.organization}
                    </span>
                  </div>

                  {/* Date Capsule */}
                  <span className="font-space text-xs text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1 rounded-full w-fit h-fit">
                    {event.date}
                  </span>

                </div>

                {/* Event Description */}
                <p className="text-gray-300 text-sm leading-relaxed max-w-4xl">
                  {event.description}
                </p>

                {/* Micro interaction highlights */}
                <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-space text-accent-cyan uppercase tracking-widest font-semibold flex items-center">
                    Verified node <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan ml-2 animate-ping" />
                  </span>
                </div>

              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
