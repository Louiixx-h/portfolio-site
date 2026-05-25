import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import skillsData from "../data/skills.json";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

// Icon mapping dictionary to resolve strings dynamically
const getIcon = (iconName: string) => {
  const IconComponent = (Icons as any)[iconName];
  return IconComponent ? <IconComponent size={20} /> : <Icons.HelpCircle size={20} />;
};

export const SkillsSection: React.FC = () => {
  const { unlockAchievement } = useAchievements();
  const [activeTab, setActiveTab] = useState(skillsData.categories[0].id);
  const visitedTabs = useRef<Set<string>>(new Set([skillsData.categories[0].id]));

  // Track visited tabs to unlock achievement
  const handleTabChange = (tabId: string) => {
    sound.playConfirm();
    setActiveTab(tabId);
    visitedTabs.current.add(tabId);
    // Check if all categories are visited
    if (visitedTabs.current.size === skillsData.categories.length) {
      unlockAchievement("inspect_skills");
    }
  };

  const currentCategory = skillsData.categories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="py-20 border-t border-slate-900 bg-slate-900/10">
      <div className="container mx-auto px-4">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="retro-badge cyan">WORLD 1-3 // INVENTORY</span>
          <h2 className="retro-title block mt-4 text-2xl md:text-3xl font-bold uppercase">
            SKILLS & ABILITIES
          </h2>
        </div>

        {/* Inventory Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10 max-w-2xl mx-auto">
          {skillsData.categories.map((cat) => {
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                onClick={() => handleTabChange(cat.id)}
                className={`retro-btn flex items-center gap-2 text-[10px] md:text-xs cursor-pointer ${
                  isActive
                    ? "border-cyan-400 bg-cyan-950/20 text-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.3)]"
                    : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700"
                }`}
              >
                {getIcon(cat.icon)}
                <span>{cat.title.split(" ")[0].toUpperCase()}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Inventory Category Details */}
        <AnimatePresence mode="wait">
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              {/* Category Info Header */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-t-lg text-left flex items-start gap-4 mb-6">
                <div className="p-3 bg-cyan-950 border border-cyan-800 text-cyan-400 rounded">
                  {getIcon(currentCategory.icon)}
                </div>
                <div>
                  <h3 className="font-gaming text-xs text-white tracking-wide uppercase">
                    {currentCategory.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                    {currentCategory.description}
                  </p>
                </div>
              </div>

              {/* Grid of Skill Cards (Items in Inventory) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {currentCategory.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    whileHover={{
                      scale: 1.05,
                      y: -4,
                      borderColor: "#00f0ff",
                      boxShadow: "0 4px 12px rgba(0, 240, 255, 0.2)",
                    }}
                    onMouseEnter={() => sound.playSelect()}
                    className="bg-slate-950 border border-slate-800 p-4 rounded-md flex flex-col justify-between h-28 cursor-pointer relative overflow-hidden group"
                  >
                    {/* Background glow sweep */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none" />

                    <div className="flex justify-between items-start">
                      <div className="text-cyan-400">{getIcon(skill.icon)}</div>
                      <span className="font-gaming text-[8px] text-pink-500 font-bold">
                        {skill.level >= 90 ? "MAX" : `${skill.level}%`}
                      </span>
                    </div>

                    <div className="text-left mt-3">
                      <div className="font-mono text-xs font-semibold text-slate-200 tracking-wide">
                        {skill.name}
                      </div>

                      {/* Small visual power-meter bar */}
                      <div className="w-full h-1.5 bg-slate-900 border border-slate-800 rounded-sm mt-2 overflow-hidden">
                        <div
                          className="h-full bg-cyan-400"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
      
      {/* Dynamic Keyframes for Shimmer effect */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </section>
  );
};
