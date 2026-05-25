import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Sparkles, Heart, Activity } from "lucide-react";
import profileData from "../data/profile.json";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

export const AboutSection: React.FC = () => {
  const { unlockAchievement } = useAchievements();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: true });

  // Unlock achievement when viewing the bio
  useEffect(() => {
    if (isInView) {
      // Small delay before unlocking
      const timer = setTimeout(() => {
        unlockAchievement("read_bio");
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 border-t border-slate-900 bg-slate-950/40 relative"
    >
      <div className="container mx-auto px-4">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="retro-badge pink">WORLD 1-2 // CHARACTER PROFILE</span>
          <h2 className="retro-title block mt-4 text-2xl md:text-3xl font-bold uppercase">
            BIO & STATUS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Character Card (Left Column) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100 }}
              className="w-full max-w-[340px] bg-slate-900 border-4 border-cyan-500 rounded-lg p-5 shadow-lg relative overflow-hidden"
              style={{
                boxShadow: "0 0 15px rgba(0, 240, 255, 0.2), 4px 4px 0px #000",
              }}
            >
              {/* Header card info */}
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-cyan-950">
                <span className="font-gaming text-[8px] text-cyan-400">STATUS CARD</span>
                <span className="font-gaming text-[8px] text-yellow-400">LV. 99</span>
              </div>

              {/* Avatar SVG Pixel-art style */}
              <div className="flex justify-center mb-5">
                <div
                  className="w-32 h-32 bg-slate-950 border-4 border-slate-800 rounded-md relative flex items-center justify-center overflow-hidden hover:border-cyan-400 transition-colors"
                  onMouseEnter={() => sound.playSelect()}
                >
                  {/* SVG Pixel Retro Avatar */}
                  <svg
                    width="100"
                    height="100"
                    viewBox="0 0 100 100"
                    className="pixel-art-shadow w-full h-full"
                  >
                    {/* Background */}
                    <rect width="100" height="100" fill="#0f172a" />
                    
                    {/* Hair */}
                    <rect x="25" y="15" width="50" height="15" fill="#3b82f6" />
                    <rect x="20" y="20" width="10" height="30" fill="#3b82f6" />
                    <rect x="70" y="20" width="10" height="30" fill="#3b82f6" />
                    
                    {/* Face */}
                    <rect x="30" y="30" width="40" height="40" fill="#fed7aa" />
                    
                    {/* Eyes */}
                    <rect x="35" y="45" width="8" height="8" fill="#1e293b" />
                    <rect x="57" y="45" width="8" height="8" fill="#1e293b" />
                    <rect x="37" y="47" width="3" height="3" fill="#ffffff" />
                    <rect x="59" y="47" width="3" height="3" fill="#ffffff" />
                    
                    {/* Glasses Frame */}
                    <rect x="30" y="42" width="40" height="4" fill="#ff007f" />
                    <rect x="32" y="42" width="14" height="12" fill="none" stroke="#ff007f" strokeWidth="3" />
                    <rect x="54" y="42" width="14" height="12" fill="none" stroke="#ff007f" strokeWidth="3" />
                    
                    {/* Mouth */}
                    <rect x="44" y="60" width="12" height="4" fill="#f43f5e" />
                    
                    {/* Clothes */}
                    <rect x="25" y="70" width="50" height="30" fill="#0ea5e9" />
                    {/* Controller details on shirt */}
                    <rect x="40" y="80" width="20" height="8" fill="#ffffff" opacity="0.3" />
                    <circle cx="45" cy="84" r="2" fill="#ef4444" />
                    <circle cx="55" cy="84" r="2" fill="#eab308" />
                  </svg>
                </div>
              </div>

              {/* Character Details */}
              <div className="space-y-3 font-mono text-xs">
                <div className="text-center font-gaming text-sm text-white mb-2 tracking-wide">
                  {profileData.name}
                </div>
                <div className="text-center text-slate-400 text-[10px] uppercase font-gaming tracking-widest mb-4">
                  CLASS // ENGINEER
                </div>

                {/* RPG HP/MP Stats Bars */}
                <div className="space-y-1">
                  <div className="flex justify-between font-gaming text-[8px] text-red-400">
                    <span>HP (BATERIA)</span>
                    <span>100% / 100%</span>
                  </div>
                  <div className="w-full h-3.5 bg-slate-950 border-2 border-slate-700 p-0.5 rounded-sm">
                    <div className="h-full bg-red-500 rounded-sm" style={{ width: "100%" }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-gaming text-[8px] text-cyan-400">
                    <span>MP (CÓDIGO)</span>
                    <span>999 / 999</span>
                  </div>
                  <div className="w-full h-3.5 bg-slate-950 border-2 border-slate-700 p-0.5 rounded-sm">
                    <div className="h-full bg-cyan-500 rounded-sm" style={{ width: "100%" }}></div>
                  </div>
                </div>

                {/* Character Traits */}
                <div className="pt-3 border-t border-cyan-950 grid grid-cols-2 gap-2 text-[10px]">
                  <div className="flex items-center gap-1 text-slate-300">
                    <Shield size={10} className="text-cyan-400" />
                    <span>DEF: CLEAN CODE</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-300">
                    <Sparkles size={10} className="text-pink-500" />
                    <span>ATK: GAME FEEL</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-300">
                    <Heart size={10} className="text-red-400" />
                    <span>VIT: ANDROID</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-300">
                    <Activity size={10} className="text-green-400" />
                    <span>AGI: FAST BUILD</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats & Story (Right Column) */}
          <div className="lg:col-span-8 space-y-8 text-left z-10">
            {/* Story Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/60 border border-slate-800 p-6 rounded-lg"
            >
              <h3 className="font-gaming text-xs text-pink-500 mb-4 tracking-wider uppercase flex items-center gap-2">
                <span>STORY LINE</span>
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4 font-sans font-normal">
                {profileData.shortBio}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed font-sans font-light">
                {profileData.aboutText}
              </p>
            </motion.div>

            {/* RPG Status Bars */}
            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-lg">
              <h3 className="font-gaming text-xs text-cyan-400 mb-6 tracking-wider uppercase">
                ATTRIBUTES // SKILLS POWER
              </h3>
              <div className="space-y-4">
                {profileData.stats.map((stat, index) => (
                  <div key={stat.name} className="space-y-1">
                    <div className="flex justify-between items-end text-xs font-mono">
                      <span className="font-semibold text-slate-300">{stat.name}</span>
                      <span className="font-gaming text-[8px] text-pink-500">{stat.class}</span>
                    </div>
                    
                    <div className="w-full h-4 bg-slate-950 border border-slate-800 rounded relative overflow-hidden">
                      {/* Animated attributes progression */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stat.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1, type: "tween" }}
                        className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded"
                        style={{
                          boxShadow: "0 0 8px rgba(6, 182, 212, 0.4)",
                        }}
                      />
                      <span className="absolute right-2 top-0.5 text-[9px] font-bold text-cyan-200">
                        {stat.level}/100
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Perks/Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profileData.highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onMouseEnter={() => sound.playSelect()}
                  className="bg-slate-900/40 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/30 p-4 rounded transition-all cursor-pointer"
                >
                  <h4 className="font-semibold text-cyan-400 text-sm mb-2 font-gaming tracking-wide uppercase text-left text-[10px]">
                    {highlight.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed text-left">
                    {highlight.description}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
