import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, ExternalLink, HelpCircle, Gamepad, Zap, CheckCircle2 } from "lucide-react";
import projectsData from "../data/projects.json";
import type { Project } from "../types";
import { sound } from "../components/SoundManager";
import { useAchievements } from "../components/AchievementTracker";

// Same Mockup renderer as ProjectCard to keep it visually consistent
const ProjectMockup: React.FC<{ projectId: string; projectType: string }> = ({
  projectId,
  projectType,
}) => {
  return (
    <div className="w-full h-64 bg-slate-950 border-2 border-slate-800 rounded-lg relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-grid-line opacity-10 pointer-events-none" />

      {/* Render mockup graphics based on projectId */}
      {projectId === "game-verse" && (
        <div className="w-36 h-56 bg-slate-900 border-4 border-slate-700 rounded-xl p-3 flex flex-col gap-2 shadow-2xl">
          <div className="h-4 bg-cyan-600 rounded flex items-center justify-between px-2">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <div className="w-12 h-1 bg-slate-800 rounded-full" />
            <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
          </div>
          <div className="w-full h-16 bg-slate-950 border-2 border-slate-800 rounded flex items-center justify-center">
            <span className="text-[7px] font-gaming text-cyan-400 animate-pulse">GAME VERSE STORE</span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            <div className="bg-slate-800 rounded border border-slate-700 p-1 flex flex-col justify-between">
              <div className="h-2 w-full bg-cyan-500" />
              <div className="h-2 w-1/2 bg-slate-600" />
            </div>
            <div className="bg-slate-800 rounded border border-slate-700 p-1 flex flex-col justify-between">
              <div className="h-2 w-full bg-pink-500" />
              <div className="h-2 w-2/3 bg-slate-600" />
            </div>
          </div>
        </div>
      )}

      {projectId === "taskflow-mobile" && (
        <div className="w-36 h-56 bg-slate-900 border-4 border-slate-700 rounded-xl p-4 flex flex-col gap-3 shadow-2xl">
          <div className="h-1 bg-slate-700 w-10 mx-auto rounded-full" />
          <div className="flex flex-col gap-2.5 flex-1">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-green-700" />
              <div className="h-2 bg-slate-700 w-16 rounded" />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-800 border-2 border-slate-700 rounded" />
              <div className="h-2 bg-slate-700 w-20 rounded" />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-800 border-2 border-slate-700 rounded" />
              <div className="h-2 bg-slate-700 w-12 rounded" />
            </div>
          </div>
        </div>
      )}

      {projectId === "neon-starfall" && (
        <div className="w-full h-full relative flex items-center justify-center">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8">
            <div className="w-6 h-6 bg-cyan-400 border-2 border-cyan-300 rotate-45 animate-bounce" />
            <div className="w-10 h-8 bg-pink-500 border-2 border-pink-400 flex justify-center items-end relative">
              <div className="w-2 h-6 bg-orange-500 absolute top-full animate-pulse" />
            </div>
          </div>
          <div className="absolute w-1 h-24 bg-cyan-400 top-12 left-[calc(50%-2px)] animate-pulse" />
        </div>
      )}

      {projectId === "alien-rogue" && (
        <div className="w-48 h-40 bg-slate-900 border-4 border-slate-800 rounded p-3 flex flex-col gap-2 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-full border border-slate-800 flex items-center justify-center opacity-40">
            <div className="w-32 h-24 border-2 border-dashed border-slate-700 rounded-full" />
          </div>
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-6 h-6 bg-green-500 border-2 border-green-400 rounded-full animate-ping" />
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-6 h-6 bg-green-500 border-2 border-green-400 rounded-full" />
          <div className="absolute top-1/3 right-1/4 w-5 h-5 bg-yellow-500 border-2 border-yellow-300 rotate-45" />
          <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-red-500 border-2 border-red-400 rounded-full" />
        </div>
      )}

      {projectType === "backend" && (
        <div className="flex gap-4">
          <div className="w-16 h-28 bg-slate-900 border-4 border-slate-700 rounded p-2 flex flex-col justify-between shadow-lg">
            <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" /><div className="w-2.5 h-2.5 rounded-full bg-cyan-400" /></div>
            <div className="h-2 bg-slate-700 w-full rounded" />
            <div className="h-2 bg-slate-700 w-4/5 rounded" />
          </div>
          <div className="w-16 h-28 bg-slate-900 border-4 border-slate-700 rounded p-2 flex flex-col justify-between shadow-lg">
            <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-green-400" /><div className="w-2.5 h-2.5 rounded-full bg-green-400" /></div>
            <div className="h-2 bg-slate-700 w-full rounded" />
            <div className="h-2 bg-slate-700 w-3/5 rounded" />
          </div>
        </div>
      )}

      <span className="absolute top-3 right-3 text-[8px] font-gaming retro-badge bg-slate-950">
        {projectType.toUpperCase()}
      </span>
    </div>
  );
};

export const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { unlockAchievement } = useAchievements();

  const project = projectsData.find((p) => p.id === id) as Project | undefined;

  // Scroll to top and unlock achievement on mount
  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (project) {
      unlockAchievement("view_project");
    }
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-[calc(100vh-60px)] flex flex-col justify-center items-center p-6 text-center">
        <h2 className="font-gaming text-cyan-400 text-lg mb-4 animate-pulse">404 // LEVEL NOT FOUND</h2>
        <p className="text-slate-400 text-xs font-mono max-w-sm mb-6">
          O projeto especificado não pôde ser carregado na base de dados do cartucho.
        </p>
        <button
          onClick={() => {
            sound.playConfirm();
            navigate("/");
          }}
          className="retro-btn btn-cyan"
        >
          <ArrowLeft size={14} />
          <span>RETORNAR AO MENU</span>
        </button>
      </div>
    );
  }

  const isPlayable = project.type === "game" && !!project.playUrl;

  const handlePlayNow = () => {
    sound.playSuccess();
    unlockAchievement("play_game");
  };

  return (
    <div className="min-h-screen py-10 z-10 relative">
      <div className="container mx-auto px-4 max-w-4xl text-left">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/#projects"
            onClick={() => sound.playConfirm()}
            onMouseEnter={() => sound.playSelect()}
            className="retro-btn text-[9px] md:text-xs flex items-center gap-2 w-fit"
            style={{ textDecoration: "none" }}
          >
            <ArrowLeft size={14} />
            <span>VOLTAR AO MAPA SELECT</span>
          </Link>
        </div>

        {/* Quest Info Box */}
        <div className="bg-slate-900 border-4 border-slate-700 p-6 rounded-lg shadow-xl relative overflow-hidden mb-8">
          <div className="absolute inset-0 bg-grid-line opacity-5 pointer-events-none" />

          {/* CRT Header panel info */}
          <div className="flex flex-wrap justify-between items-center pb-4 border-b border-slate-800 mb-6 gap-3">
            <div>
              <span className="retro-badge cyan text-[8px] font-gaming">{project.categoryLabel}</span>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-2 font-gaming tracking-wide">
                {project.title}
              </h1>
            </div>
            {/* Top Action buttons */}
            <div className="flex gap-2">
              {isPlayable ? (
                <a
                  href={project.playUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handlePlayNow}
                  className="retro-btn btn-pink py-2 px-4 text-xs animate-bounce"
                >
                  <Play size={12} />
                  <span>JOGAR NA WEB</span>
                </a>
              ) : (
                project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sound.playConfirm()}
                    className="retro-btn btn-gold py-2 px-4 text-xs"
                  >
                    <ExternalLink size={12} />
                    <span>VER DEMO</span>
                  </a>
                )
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playConfirm()}
                  className="retro-btn py-2 px-4 text-xs"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: "12px", height: "12px", display: "inline-block", marginRight: "6px", verticalAlign: "middle" }}>
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>CÓDIGO FONTE</span>
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Mockup Column */}
            <div className="md:col-span-5 w-full">
              <ProjectMockup projectId={project.id} projectType={project.type} />
              
              {/* Stats/Tech table */}
              <div className="mt-6 bg-slate-950 border border-slate-800 rounded p-4">
                <span className="font-gaming text-[8px] text-cyan-400 block mb-3">TEC STACK</span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-[9px] font-mono bg-slate-900 border border-slate-800 px-2 py-1 text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Description Details Column */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="font-gaming text-[8px] text-pink-500 block mb-2">RESUMO DA MISSÃO</span>
                <p className="text-slate-300 text-sm leading-relaxed font-light">
                  {project.longDescription}
                </p>
              </div>

              {project.problemSolved && (
                <div className="p-4 bg-slate-950 border-l-4 border-cyan-400 rounded-r">
                  <span className="font-gaming text-[8px] text-cyan-400 block mb-2">PROBLEMA RESOLVIDO</span>
                  <p className="text-slate-300 text-xs leading-relaxed font-mono">
                    {project.problemSolved}
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Detailed Sections (Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          {/* Key Features card */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg">
              <h3 className="font-gaming text-[10px] text-yellow-500 mb-4 flex items-center gap-2">
                <Zap size={14} />
                <span>FUNCIONALIDADES PRINCIPAIS</span>
              </h3>
              <ul className="space-y-3">
                {project.keyFeatures.map((feat) => (
                  <li key={feat} className="flex gap-2.5 items-start text-slate-300 text-xs leading-relaxed">
                    <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Challenges card */}
          {project.technicalChallenges && project.technicalChallenges.length > 0 && (
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg">
              <h3 className="font-gaming text-[10px] text-pink-500 mb-4 flex items-center gap-2">
                <HelpCircle size={14} />
                <span>DESAFIOS TÉCNICOS & SOLUÇÕES</span>
              </h3>
              <ul className="space-y-4">
                {project.technicalChallenges.map((challenge, idx) => (
                  <li key={idx} className="text-xs leading-relaxed border-l-2 border-slate-700 pl-3">
                    <span className="text-slate-400 block font-semibold">{challenge.split(":")[0]}</span>
                    <span className="text-slate-300 block mt-1">{challenge.split(":")[1]}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* Gameplay & Controls (Only for Games) */}
        {project.type === "game" && project.gameplay && (
          <div className="bg-slate-900 border-2 border-pink-500/20 p-6 rounded-lg mb-8">
            <h3 className="font-gaming text-[10px] text-pink-500 mb-6 flex items-center gap-2">
              <Gamepad size={14} />
              <span>GAMEPLAY LOG & MECÂNICAS</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Controls Column */}
              <div>
                <span className="font-gaming text-[8px] text-slate-400 block mb-3 uppercase">MAREAMENTO DE CONTROLES</span>
                <div className="bg-slate-950 border border-slate-800 rounded p-3 divide-y divide-slate-800">
                  {project.gameplay.controls.map((ctrl) => (
                    <div key={ctrl.action} className="flex justify-between py-2.5 text-xs">
                      <span className="text-slate-400 font-mono">{ctrl.action}</span>
                      <span className="font-gaming text-[8px] bg-slate-900 border border-slate-700 px-1.5 py-0.5 text-yellow-500 uppercase rounded">
                        {ctrl.key}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mechanics Column */}
              <div>
                <span className="font-gaming text-[8px] text-slate-400 block mb-3 uppercase">REGRAS DO JOGO</span>
                <ul className="space-y-3 font-mono text-xs text-slate-300">
                  {project.gameplay.mechanics.map((mech, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-pink-500 font-bold shrink-0">▸</span>
                      <span>{mech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Learnings Box */}
        {project.learnings && project.learnings.length > 0 && (
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-lg mb-8">
            <h3 className="font-gaming text-[10px] text-green-400 mb-4 flex items-center gap-2">
              <CheckCircle2 size={14} />
              <span>APRENDIZADOS & LEVEL UP</span>
            </h3>
            <ul className="space-y-2.5 font-mono text-xs text-slate-300">
              {project.learnings.map((learning, idx) => (
                <li key={idx} className="flex gap-2 items-start">
                  <span className="text-cyan-400 font-bold shrink-0">✦</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
};
