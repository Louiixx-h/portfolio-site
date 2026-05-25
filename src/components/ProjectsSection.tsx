import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ListFilter } from "lucide-react";
import projectsData from "../data/projects.json";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "../types";
import { sound } from "./SoundManager";

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "android" | "game" | "backend" | "web">("all");

  const handleFilterChange = (newFilter: typeof filter) => {
    sound.playConfirm();
    setFilter(newFilter);
  };

  const filteredProjects = projectsData.filter((project) => {
    if (filter === "all") return true;
    return project.type === filter;
  }) as Project[];

  const filterButtons = [
    { label: "TODOS", value: "all" as const },
    { label: "ANDROID", value: "android" as const },
    { label: "JOGOS", value: "game" as const },
    { label: "BACKEND", value: "backend" as const },
    { label: "WEB", value: "web" as const },
  ];

  return (
    <section id="projects" className="py-20 border-t border-slate-900 bg-slate-950/20 relative">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="retro-badge gold">WORLD 1-4 // STAGE SELECT</span>
          <h2 className="retro-title block mt-4 text-2xl md:text-3xl font-bold uppercase">
            LEVEL SELECT
          </h2>
        </div>

        {/* Level Select Filters (World Map Selection theme) */}
        <div className="flex flex-col items-center mb-12">
          <div className="flex items-center gap-2 mb-4 text-slate-400 font-mono text-xs uppercase">
            <ListFilter size={14} className="text-cyan-400" />
            <span>Mundo / Categoria de Missões</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 md:gap-3 bg-slate-900/60 p-2 border border-slate-800 rounded-lg max-w-xl">
            {filterButtons.map((btn) => {
              const isActive = filter === btn.value;
              return (
                <button
                  key={btn.value}
                  onClick={() => handleFilterChange(btn.value)}
                  onMouseEnter={() => sound.playSelect()}
                  className={`retro-btn py-1.5 px-3 text-[9px] md:text-[10px] cursor-pointer ${
                    isActive
                      ? "border-pink-500 bg-pink-950/20 text-pink-400 shadow-[0_0_8px_rgba(236,72,153,0.3)]"
                      : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping mr-1 inline-block" />}
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Level Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty status message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-slate-900/30 border border-slate-800 border-dashed rounded-lg max-w-xl mx-auto">
            <div className="font-gaming text-xs text-slate-500">NENHUMA FASE ENCONTRADA</div>
            <div className="text-slate-600 text-xs mt-2">Selecione outro nível no seletor acima.</div>
          </div>
        )}

      </div>
    </section>
  );
};
