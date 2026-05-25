import React from "react";
import { RefreshCw, Heart } from "lucide-react";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

export const Footer: React.FC = () => {
  const { resetAchievements, unlockedIds } = useAchievements();

  const handleReset = () => {
    if (window.confirm("Deseja apagar suas conquistas e reiniciar a jornada?")) {
      resetAchievements();
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-10 text-center relative z-10">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4">
        
        {/* Scroll of ending credits style */}
        <div className="font-gaming text-[8px] text-slate-500 tracking-wider">
          GAME OVER // THANKS FOR PLAYING
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-4xl border-t border-slate-900 pt-6 mt-4 gap-4 text-xs font-mono">
          {/* Copyright info */}
          <div className="text-slate-400">
            © {new Date().getFullYear()} Alex Silva. Desenvolvido com{" "}
            <Heart size={10} className="inline text-red-500 animate-pulse" /> usando React & TS.
          </div>

          {/* Reset progression button */}
          {unlockedIds.length > 0 && (
            <button
              onClick={handleReset}
              onMouseEnter={() => sound.playSelect()}
              className="retro-btn btn-pink py-1.5 px-3 text-[8px] flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={10} />
              <span>REINICIAR JORNADA</span>
            </button>
          )}
        </div>

      </div>
    </footer>
  );
};
