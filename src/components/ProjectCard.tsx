import React from "react";
import { Link } from "react-router-dom";
import { Play, Info } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "../types";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

interface ProjectCardProps {
  project: Project;
}

// Renders an interactive CSS/SVG-based preview mock of each project
const ProjectMockup: React.FC<{ projectId: string; projectType: string }> = ({
  projectId,
  projectType,
}) => {
  return (
    <div className="w-full h-40 bg-slate-950 border-b-2 border-slate-800 relative overflow-hidden group-hover:border-cyan-500/30 transition-colors flex items-center justify-center">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-line opacity-10 pointer-events-none" />

      {/* 1. GAME VERSE (Android App) */}
      {projectId === "game-verse" && (
        <div className="w-24 h-36 bg-slate-900 border-2 border-slate-700 rounded-lg p-1.5 flex flex-col gap-1 transition-transform group-hover:scale-105 group-hover:rotate-1 duration-300">
          <div className="h-3 bg-cyan-600 rounded-sm flex items-center justify-between px-1">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            <div className="w-8 h-1 bg-slate-800 rounded-full" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
          </div>
          <div className="w-full h-8 bg-slate-950 border border-slate-800 rounded flex items-center justify-center">
            <span className="text-[5px] font-gaming text-cyan-400 animate-pulse">STEAM CLONE</span>
          </div>
          <div className="grid grid-cols-2 gap-1 flex-1">
            <div className="bg-slate-800 rounded-sm border border-slate-700 flex flex-col p-0.5 justify-end">
              <div className="h-1 w-full bg-cyan-500" />
            </div>
            <div className="bg-slate-800 rounded-sm border border-slate-700 flex flex-col p-0.5 justify-end">
              <div className="h-1 w-full bg-pink-500" />
            </div>
          </div>
        </div>
      )}

      {/* 2. TASKFLOW MOBILE (Android App) */}
      {projectId === "taskflow-mobile" && (
        <div className="w-24 h-36 bg-slate-900 border-2 border-slate-700 rounded-lg p-2 flex flex-col gap-2 transition-transform group-hover:scale-105 group-hover:-rotate-1 duration-300">
          <div className="h-1 bg-slate-800 w-6 mx-auto rounded-full" />
          <div className="flex flex-col gap-1.5 flex-1">
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 border border-green-700" />
              <div className="h-1 bg-slate-700 w-10 rounded" />
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 bg-slate-800 border border-slate-700 rounded" />
              <div className="h-1 bg-slate-700 w-12 rounded" />
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 bg-slate-800 border border-slate-700 rounded" />
              <div className="h-1 bg-slate-700 w-8 rounded" />
            </div>
          </div>
        </div>
      )}

      {/* 3. NEON STARFALL (Web Game) */}
      {projectId === "neon-starfall" && (
        <div className="w-full h-full relative flex items-center justify-center">
          {/* Moving spaceships preview */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6">
            <div className="w-3 h-3 bg-cyan-400 border border-cyan-300 rotate-45 animate-bounce" />
            <div className="w-5 h-4 bg-pink-500 border border-pink-400 flex justify-center items-end relative transition-transform group-hover:-translate-y-2">
              <div className="w-1 h-3 bg-orange-500 absolute top-full" />
            </div>
          </div>
          {/* Laser lines */}
          <div className="absolute w-0.5 h-12 bg-cyan-400 top-12 left-[calc(50%-1px)] animate-pulse" />
        </div>
      )}

      {/* 4. ALIEN ROGUE (Game) */}
      {projectId === "alien-rogue" && (
        <div className="w-32 h-28 bg-slate-900 border-2 border-slate-800 rounded p-1.5 flex flex-col gap-1 relative overflow-hidden transition-transform group-hover:scale-105 duration-300">
          {/* Cave maze lines */}
          <div className="absolute top-0 left-0 w-full h-full border border-slate-800 flex items-center justify-center opacity-30">
            <div className="w-20 h-16 border-2 border-dashed border-slate-700 rounded-full" />
          </div>
          {/* Alien and resources */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-4 h-4 bg-green-500 border border-green-400 rounded-full animate-[pulse_1s_infinite]" />
          <div className="absolute top-1/3 right-1/4 w-3.5 h-3.5 bg-yellow-500 border border-yellow-300 rotate-45" />
          <div className="absolute bottom-1/4 right-1/3 w-2.5 h-2.5 bg-red-500 border border-red-400 rounded-full" />
        </div>
      )}

      {/* 5. GAME VERSE API (Backend API) */}
      {projectType === "backend" && (
        <div className="flex gap-2 transition-transform group-hover:scale-105 duration-300">
          <div className="w-10 h-16 bg-slate-900 border-2 border-slate-700 rounded p-1 flex flex-col justify-between">
            <div className="flex gap-1"><div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" /><div className="w-1.5 h-1.5 rounded-full bg-cyan-400" /></div>
            <div className="h-1 bg-slate-700 w-full rounded" />
            <div className="h-1 bg-slate-700 w-4/5 rounded" />
          </div>
          <div className="w-10 h-16 bg-slate-900 border-2 border-slate-700 rounded p-1 flex flex-col justify-between">
            <div className="flex gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-400" /><div className="w-1.5 h-1.5 rounded-full bg-green-400" /></div>
            <div className="h-1 bg-slate-700 w-full rounded" />
            <div className="h-1 bg-slate-700 w-3/5 rounded" />
          </div>
          <div className="w-10 h-16 bg-slate-900 border-2 border-slate-700 rounded p-1 flex flex-col justify-between">
            <div className="flex gap-1"><div className="w-1.5 h-1.5 rounded-full bg-pink-400" /><div className="w-1.5 h-1.5 rounded-full bg-pink-400" /></div>
            <div className="h-1 bg-slate-700 w-full rounded" />
            <div className="h-1 bg-slate-700 w-4/5 rounded" />
          </div>
        </div>
      )}

      {/* Overlay status tag */}
      <span className="absolute top-2 right-2 text-[7px] font-gaming retro-badge bg-slate-950">
        {projectType.toUpperCase()}
      </span>
    </div>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const { unlockAchievement } = useAchievements();
  const isPlayable = project.type === "game" && !!project.playUrl;

  const handlePlayNow = () => {
    sound.playSuccess();
    unlockAchievement("play_game");
  };

  const handleDetailsClick = () => {
    sound.playConfirm();
    unlockAchievement("view_project");
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="retro-border border-2 flex flex-col h-full hover:glow-border group cursor-pointer"
      onMouseEnter={() => sound.playSelect()}
    >
      {/* Mock Graphic Visual */}
      <ProjectMockup projectId={project.id} projectType={project.type} />

      {/* Project Data */}
      <div className="p-4 flex-1 flex flex-col justify-between text-left">
        <div>
          {/* Badges line */}
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="retro-badge text-[7px] font-gaming bg-cyan-950/20 text-cyan-400 border-cyan-800">
              {project.categoryLabel}
            </span>
            {isPlayable && (
              <span className="retro-badge text-[7px] font-gaming bg-green-950/20 text-green-400 border-green-800 animate-pulse">
                🎮 PLAYABLE
              </span>
            )}
          </div>

          <h3 className="font-semibold text-base font-gaming text-white group-hover:text-cyan-400 transition-colors mb-2 text-[11px] md:text-xs">
            {project.title}
          </h3>

          <p className="text-slate-400 text-xs leading-relaxed mb-4">
            {project.description}
          </p>
        </div>

        <div>
          {/* Tech badges */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="text-[8px] font-mono font-bold bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-400">
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[8px] font-mono font-bold bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-cyan-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* Action buttons panel */}
          <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-950">
            <Link
              to={`/projects/${project.id}`}
              onClick={handleDetailsClick}
              className="retro-btn btn-cyan text-center flex items-center justify-center gap-1.5 py-2 px-3 text-[9px] w-full sm:flex-1"
            >
              <Info size={11} />
              <span>DETALHES</span>
            </Link>

            {isPlayable ? (
              <a
                href={project.playUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handlePlayNow}
                className="retro-btn btn-pink text-center flex items-center justify-center gap-1.5 py-2 px-3 text-[9px] w-full sm:flex-1 animate-bounce"
              >
                <Play size={11} />
                <span>JOGAR</span>
              </a>
            ) : (
              project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playConfirm()}
                  className="retro-btn text-center flex items-center justify-center gap-1.5 py-2 px-3 text-[9px] w-full sm:flex-1"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "11px", height: "11px" }}>
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>GITHUB</span>
                </a>
              )
            )}
          </div>
        </div>
      </div>
      
      {/* Custom grid line mockup styles */}
      <style>{`
        .bg-grid-line {
          background-size: 15px 15px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        }
      `}</style>
    </motion.div>
  );
};
