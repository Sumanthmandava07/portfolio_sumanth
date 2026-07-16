"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PROFILE, EXPERIENCE_TIMELINE } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import { Award, GraduationCap, MapPin, Phone, Mail } from "lucide-react";

export default function About() {
  // Extract education milestones for the About timeline cards
  const educationMilestones = EXPERIENCE_TIMELINE.filter(
    (item) => item.type === "education" || item.title.includes("B.Tech")
  );

  return (
    <section
      id="about"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            01. Perspective
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            About Me
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Section Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Photo Frame & Details */}
          <div className="col-span-1 lg:col-span-5 flex flex-col space-y-6 w-full max-w-[320px] mx-auto lg:max-w-none">
            <GlassCard className="relative overflow-hidden group">
              <div className="aspect-[4/5] relative rounded-lg overflow-hidden border border-white/5 bg-slate-900 flex items-center justify-center">
                <Image
                  src="/images/profile.webp"
                  alt={PROFILE.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0"
                />
                
                {/* Glowing borders */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-void/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                <div className="absolute inset-0 border border-accent-cyan/10 group-hover:border-accent-cyan/40 transition-colors pointer-events-none" />
              </div>

              {/* Bio Details */}
              <div className="mt-6 space-y-3 font-space text-sm">
                <div className="flex items-center space-x-3 text-gray-400">
                  <MapPin size={16} className="text-accent-cyan" />
                  <span>{PROFILE.location}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Mail size={16} className="text-accent-cyan" />
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">
                    {PROFILE.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Phone size={16} className="text-accent-cyan" />
                  <span>{PROFILE.phone}</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right Side: Description & Timeline */}
          <div className="col-span-1 lg:col-span-7 flex flex-col space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-space font-bold text-white uppercase">
                Bridging Systems Engineering & Artificial Intelligence
              </h3>
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {PROFILE.bio}
              </p>
            </div>

            {/* Timeline Cards Container */}
            <div className="space-y-6">
              <h4 className="font-space text-sm text-gray-400 uppercase tracking-widest font-semibold flex items-center">
                <GraduationCap size={18} className="mr-2 text-accent-cyan" />
                Education Journey
              </h4>

              <div className="relative border-l border-white/5 pl-6 md:pl-8 space-y-8 ml-3">
                {educationMilestones.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative"
                  >
                    {/* Timeline Node Dot */}
                    <span className="absolute -left-[35px] md:-left-[43px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#111827] border border-white/10 text-accent-cyan">
                      <GraduationCap size={12} />
                    </span>

                    {/* Timeline Card */}
                    <div className="glass-panel rounded-xl p-5 hover:border-accent-violet/30 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 mb-2">
                        <h5 className="font-space text-base font-bold text-white uppercase">
                          {item.title}
                        </h5>
                        <span className="font-space text-xs text-accent-cyan bg-accent-cyan/10 px-2.5 py-1 rounded-full w-fit">
                          {item.date}
                        </span>
                      </div>
                      <span className="font-space text-xs font-semibold text-gray-400 block mb-3 uppercase">
                        {item.organization}
                      </span>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
