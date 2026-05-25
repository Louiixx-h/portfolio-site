import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import linksData from "../data/links.json";
import { sound } from "./SoundManager";

const getIcon = (iconName: string) => {
  const IconComponent = (Icons as any)[iconName];
  return IconComponent ? <IconComponent size={20} /> : <Icons.HelpCircle size={20} />;
};

export const InterestingLinksSection: React.FC = () => {
  return (
    <section id="links" className="py-20 border-t border-slate-900 bg-slate-900/10 relative">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="retro-badge pink">WORLD 1-5 // SIDE QUESTS</span>
          <h2 className="retro-title block mt-4 text-2xl md:text-3xl font-bold uppercase">
            QUEST BOARD
          </h2>
        </div>

        {/* Quest List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          {linksData.map((link, index) => (
            <motion.a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playConfirm()}
              onMouseEnter={() => sound.playSelect()}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{
                y: -6,
                borderColor: "#bd00ff",
                boxShadow: "0 6px 20px rgba(189, 0, 255, 0.25), 4px 4px 0px #000",
              }}
              style={{ textDecoration: "none" }}
              className="bg-slate-900 border-2 border-slate-800 p-5 rounded-lg flex flex-col justify-between h-48 cursor-pointer relative group"
            >
              {/* Card Ribbon / Quest Header */}
              <div className="flex justify-between items-center pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5 text-cyan-400 group-hover:text-pink-500 transition-colors">
                  {getIcon(link.icon)}
                  <span className="font-gaming text-[9px] tracking-widest uppercase">
                    {link.title}
                  </span>
                </div>
                <span className="font-gaming text-[8px] text-slate-500 group-hover:text-cyan-400 transition-colors">
                  [GO]
                </span>
              </div>

              {/* Quest Description */}
              <p className="text-slate-400 text-xs leading-relaxed mt-4 flex-1">
                {link.description}
              </p>

              {/* Card Footer / Reward tag */}
              <div className="flex justify-between items-center pt-3 border-t border-slate-800/80 mt-2">
                <span className="text-[8px] font-gaming text-yellow-500/80">RECOMPENSA: +500 XP</span>
                <Icons.ExternalLink size={12} className="text-slate-500 group-hover:text-cyan-400" />
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};
