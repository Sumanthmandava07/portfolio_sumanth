"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SKILL_CATEGORIES } from "@/utils/constants";
import GlassCard from "../ui/GlassCard";
import { 
  Database, 
  Cpu, 
  Globe, 
  Server, 
  Terminal, 
  Code,
  Layers,
  Cloud
} from "lucide-react";

// Map categories to specific icons
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "Backend": <Server className="text-accent-cyan" size={20} />,
  "Frontend": <Globe className="text-accent-violet" size={20} />,
  "Database": <Database className="text-accent-glow" size={20} />,
  "AI & ML": <Cpu className="text-accent-cyan" size={20} />,
  "Cloud & Dev": <Cloud className="text-accent-violet" size={20} />
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...SKILL_CATEGORIES.map((cat) => cat.name)];

  const filteredCategories = selectedCategory === "All" 
    ? SKILL_CATEGORIES 
    : SKILL_CATEGORIES.filter((cat) => cat.name === selectedCategory);

  return (
    <section
      id="skills"
      className="min-h-screen py-20 xs:py-24 relative flex items-center justify-center px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-2">
          <span className="text-accent-cyan font-space text-sm tracking-widest uppercase font-semibold">
            02. Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-space font-bold tracking-tight text-white uppercase">
            Technical Arsenal
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-accent-cyan to-accent-violet mt-2" />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pb-4">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 font-space text-xs tracking-wider uppercase font-semibold rounded-full border transition-all cursor-pointer ${
                  isActive 
                    ? "bg-white text-bg-void border-white shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
                    : "bg-white/5 text-gray-400 border-white/5 hover:text-white hover:border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-start">
          {filteredCategories.map((category, catIdx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            >
              <GlassCard className="hover:border-accent-cyan/20">
                
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-white/5">
                  <span className="p-2 rounded-lg bg-white/5 border border-white/10">
                    {CATEGORY_ICONS[category.name] || <Terminal size={20} />}
                  </span>
                  <h3 className="font-space text-lg font-bold text-white uppercase tracking-wider">
                    {category.name}
                  </h3>
                </div>

                {/* Skills inside Category */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center text-sm font-space">
                        <span className="text-gray-300 font-medium tracking-wide">
                          {skill.name}
                        </span>
                        <span className="text-accent-cyan font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Custom Progress Bar */}
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: skillIdx * 0.05 }}
                          className="h-full bg-gradient-to-r from-accent-violet via-accent-glow to-accent-cyan rounded-full relative"
                        >
                          {/* Inner glowing tip */}
                          <div className="absolute right-0 top-0 h-full w-2 bg-white blur-[2px]" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>

              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
