"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { LEETCODE_STATS, PROFILE } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import { Award, Zap, BarChart2, CheckCircle2, Award as BadgeIcon } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";

// High-performance viewport-triggered counter
function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const stepTime = 15;
    const stepsCount = (duration * 1000) / stepTime;
    const stepValue = end / stepsCount;

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function LeetCode() {
  return (
    <section
      id="leetcode"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            05. Algorithmics
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            LeetCode Metrics
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Problems Solved */}
          <GlassCard className="hover:border-accent-cyan/20">
            <div className="flex justify-between items-start mb-6">
              <span className="p-3 bg-accent-cyan/10 border border-accent-cyan/20 rounded-xl text-accent-cyan">
                <CheckCircle2 size={24} />
              </span>
              <span className="font-space text-[10px] text-accent-cyan font-bold tracking-widest uppercase bg-accent-cyan/10 px-2 py-0.5 rounded">
                Accuracy Focus
              </span>
            </div>
            <h3 className="font-space text-gray-400 font-bold uppercase tracking-wider text-xs mb-1">
              Problems Solved
            </h3>
            <div className="font-space text-4xl md:text-5xl font-black text-white mb-4">
              <AnimatedCounter value={LEETCODE_STATS.solved} />
              <span className="text-accent-cyan text-2xl font-bold ml-1">+</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Consistently practicing data structures, sorting protocols, and algorithms.
            </p>
          </GlassCard>

          {/* Card 2: Current Streak */}
          <GlassCard className="hover:border-accent-violet/20">
            <div className="flex justify-between items-start mb-6">
              <span className="p-3 bg-accent-violet/10 border border-accent-violet/20 rounded-xl text-accent-violet">
                <Zap size={24} />
              </span>
              <span className="font-space text-[10px] text-accent-violet font-bold tracking-widest uppercase bg-accent-violet/10 px-2 py-0.5 rounded">
                Consistency
              </span>
            </div>
            <h3 className="font-space text-gray-400 font-bold uppercase tracking-wider text-xs mb-1">
              Active Streak
            </h3>
            <div className="font-space text-4xl md:text-5xl font-black text-white mb-4">
              <AnimatedCounter value={LEETCODE_STATS.streak} />
              <span className="text-accent-violet text-sm font-semibold ml-2 uppercase tracking-widest">
                Days
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Daily code submissions targeting arrays, strings, binary search, and dynamic programming.
            </p>
          </GlassCard>

          {/* Card 3: Contest Rating */}
          <GlassCard className="hover:border-accent-glow/20">
            <div className="flex justify-between items-start mb-6">
              <span className="p-3 bg-accent-glow/10 border border-accent-glow/20 rounded-xl text-accent-glow">
                <BarChart2 size={24} />
              </span>
              <span className="font-space text-[10px] text-accent-glow font-bold tracking-widest uppercase bg-accent-glow/10 px-2 py-0.5 rounded">
                Ranked
              </span>
            </div>
            <h3 className="font-space text-gray-400 font-bold uppercase tracking-wider text-xs mb-1">
              Contest Rating
            </h3>
            <div className="font-space text-4xl md:text-5xl font-black text-white mb-4">
              <AnimatedCounter value={LEETCODE_STATS.rating} />
              <span className="text-accent-glow text-xs font-semibold ml-2 uppercase tracking-widest">
                Top 8%
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Participating in weekly virtual contests, solving high-level array/graph challenges.
            </p>
          </GlassCard>

        </div>

        {/* LeetCode Badges & Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
          
          {/* Left: Badges */}
          <div className="lg:col-span-8">
            <GlassCard className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <BadgeIcon className="text-accent-cyan" size={18} />
                  <h3 className="font-space text-base font-bold text-white uppercase tracking-wider">
                    Earned Badges
                  </h3>
                </div>
                <div className="flex flex-wrap gap-4">
                  {LEETCODE_STATS.badges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 px-4 py-3 bg-white/5 border border-white/5 rounded-xl hover:border-accent-cyan/30 transition-colors cursor-default"
                    >
                      <span className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-accent-violet flex items-center justify-center text-bg-void font-bold text-xs">
                        {idx + 1}
                      </span>
                      <span className="font-space text-sm font-semibold text-gray-200 uppercase tracking-wide">
                        {badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/5 pt-4 flex justify-between items-center">
                <span className="font-space text-xs text-gray-500">
                  Profile ID: sumanth_mandava_07
                </span>
                <MagneticButton
                  href={PROFILE.leetcode}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white text-gray-400 hover:text-bg-void font-space text-xs uppercase tracking-widest font-bold border border-white/10 hover:border-white rounded-lg transition-all"
                >
                  View Profile
                </MagneticButton>
              </div>
            </GlassCard>
          </div>

          {/* Right: Abstract algorithm visualization */}
          <div className="lg:col-span-4 hidden lg:block">
            <GlassCard className="h-full flex flex-col items-center justify-center text-center relative overflow-hidden bg-slate-900/40">
              <svg className="w-2/3 h-2/3 opacity-20 text-accent-cyan animate-spin-slow" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
                <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" />
                <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-t from-bg-slate via-transparent to-transparent" />
              <div className="relative z-10 space-y-2">
                <h4 className="font-space text-sm font-bold text-white uppercase tracking-wider">
                  Complexity Analyzer
                </h4>
                <p className="text-gray-400 text-xs font-mono">
                  Time: O(log N) <br /> Space: O(1)
                </p>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
