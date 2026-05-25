import React, { createContext, useContext, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy, Gamepad2, BookOpen, Compass, Briefcase, Save, Mail, Award, X } from "lucide-react";
import profileData from "../data/profile.json";
import { sound } from "./SoundManager";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

interface AchievementContextType {
  unlockedIds: string[];
  unlockAchievement: (id: string) => void;
  resetAchievements: () => void;
}

const AchievementContext = createContext<AchievementContextType | undefined>(undefined);

export const useAchievements = () => {
  const context = useContext(AchievementContext);
  if (!context) {
    throw new Error("useAchievements must be used within an AchievementProvider");
  }
  return context;
};

const iconMap: Record<string, any> = {
  Gamepad2: Gamepad2,
  BookOpen: BookOpen,
  Briefcase: Briefcase,
  Compass: Compass,
  Trophy: Trophy,
  Save: Save,
  Mail: Mail,
};

export const AchievementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [activeToast, setActiveToast] = useState<Achievement | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("alex_portfolio_achievements");
    if (saved) {
      try {
        setUnlockedIds(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const unlockAchievement = (id: string) => {
    // Find achievement details
    const ach = profileData.achievements.find((a) => a.id === id);
    if (!ach) return;

    setUnlockedIds((prev) => {
      if (prev.includes(id)) return prev; // Already unlocked

      const next = [...prev, id];
      localStorage.setItem("alex_portfolio_achievements", JSON.stringify(next));

      // Trigger notification toast
      setActiveToast(ach);
      sound.playAchievement();

      return next;
    });
  };

  const resetAchievements = () => {
    localStorage.removeItem("alex_portfolio_achievements");
    setUnlockedIds([]);
    sound.playConfirm();
  };

  // Auto dismiss toast after 5s
  useEffect(() => {
    if (activeToast) {
      const timer = setTimeout(() => {
        setActiveToast(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [activeToast]);

  return (
    <AchievementContext.Provider value={{ unlockedIds, unlockAchievement, resetAchievements }}>
      {children}

      {/* Floating HUD Achievement Toast */}
      <AnimatePresence>
        {activeToast && (
          <AchievementToast
            achievement={activeToast}
            onClose={() => setActiveToast(null)}
          />
        )}
      </AnimatePresence>
    </AchievementContext.Provider>
  );
};

interface AchievementToastProps {
  achievement: Achievement;
  onClose: () => void;
}

const AchievementToast: React.FC<AchievementToastProps> = ({ achievement, onClose }) => {
  const IconComponent = iconMap[achievement.icon] || Award;

  return (
    <motion.div
      initial={{ x: 400, opacity: 0, scale: 0.8 }}
      animate={{ x: 0, opacity: 1, scale: 1 }}
      exit={{ x: 400, opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        pointerEvents: "auto",
      }}
      className="retro-toast"
    >
      <div className="retro-toast-border">
        <div className="retro-toast-content">
          <div className="retro-toast-icon-wrapper">
            <IconComponent className="retro-toast-icon animate-bounce" size={24} />
          </div>
          <div className="retro-toast-text">
            <div className="retro-toast-tag">CONQUISTA DESBLOQUEADA!</div>
            <div className="retro-toast-title">{achievement.title}</div>
            <div className="retro-toast-desc">{achievement.description}</div>
          </div>
          <button onClick={onClose} className="retro-toast-close" aria-label="Fechar">
            <X size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
