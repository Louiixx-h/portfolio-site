import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Gamepad2, Volume2, VolumeX, Menu, X, Trophy } from "lucide-react";
import siteConfig from "../data/siteConfig.json";
import profileData from "../data/profile.json";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

export const Navbar: React.FC = () => {
  const { unlockedIds } = useAchievements();
  const [isMuted, setIsMuted] = useState(sound.getMuteState());
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleMuteToggle = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleNavClick = (sectionId: string) => {
    sound.playConfirm();
    setIsOpen(false);

    // If on Project Details page, navigate back to home with hash
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navItems = [
    { label: "START", id: "hero" },
    { label: "LORE", id: "about" },
    { label: "SKILLS", id: "skills" },
    { label: "STAGES", id: "projects" },
    { label: "QUESTS", id: "links" },
    { label: "SAVE", id: "contact" },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
      className="glass-panel border-b border-slate-800 backdrop-blur-md"
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo/Home Link */}
        <Link
          to="/"
          onClick={() => {
            sound.playConfirm();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 font-mono text-cyan-400 hover:text-pink-500 transition-colors"
          style={{ textDecoration: "none" }}
        >
          <Gamepad2 className="animate-pulse" size={24} />
          <span className="font-bold tracking-widest text-sm md:text-base font-gaming">
            {siteConfig.siteTitle.split(" // ")[0]}
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              onMouseEnter={() => sound.playSelect()}
              className="text-xs tracking-wider text-slate-300 hover:text-cyan-400 transition-colors font-gaming relative py-1 px-2 border border-transparent hover:border-cyan-500/30 hover:bg-cyan-500/10 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Widgets (Sound, Trophy, Menu) */}
        <div className="flex items-center gap-4">
          {/* Achievement Trophy Display */}
          <div
            className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-700 hover:border-yellow-400/50 transition-colors cursor-pointer group"
            title="Sua Pontuação de Conquistas"
            onClick={() => handleNavClick("about")}
            onMouseEnter={() => sound.playSelect()}
          >
            <Trophy
              size={16}
              className={`text-yellow-400 ${
                unlockedIds.length === profileData.achievements.length
                  ? "animate-bounce"
                  : "group-hover:rotate-12 transition-transform"
              }`}
            />
            <span className="text-xs font-semibold font-gaming text-yellow-400/90">
              {unlockedIds.length}/{profileData.achievements.length}
            </span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={handleMuteToggle}
            onMouseEnter={() => sound.playSelect()}
            className={`p-2 border cursor-pointer transition-all ${
              isMuted
                ? "border-slate-700 bg-slate-800 text-slate-500 hover:text-slate-300"
                : "border-cyan-500/30 bg-cyan-950/20 text-cyan-400 hover:bg-cyan-900/30"
            }`}
            title={isMuted ? "Ligar som" : "Mutar som"}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              sound.playConfirm();
              setIsOpen(!isOpen);
            }}
            className="md:hidden p-2 border border-slate-700 text-slate-300 hover:text-cyan-400 cursor-pointer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-slate-800 flex flex-col p-4 gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              onMouseEnter={() => sound.playSelect()}
              className="w-full text-left py-3 px-4 border border-slate-800 text-xs font-gaming text-slate-300 hover:text-cyan-400 hover:bg-slate-900 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
