import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, CheckCircle2, MessageSquare, Send } from "lucide-react";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

export const ContactSection: React.FC = () => {
  const { unlockAchievement } = useAchievements();
  
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Loading/Saving states
  const [isSaving, setIsSaving] = useState(false);
  const [savePercent, setSavePercent] = useState(0);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    sound.playConfirm();
    setIsSaving(true);
    setSavePercent(0);

    // Simulate retro console saving progress bar
    const intervalTime = 60; // ms
    const increment = 4;
    const interval = setInterval(() => {
      setSavePercent((prev) => {
        if (prev + increment >= 100) {
          clearInterval(interval);
          setIsSaving(false);
          setSaveSuccess(true);
          sound.playSuccess();
          unlockAchievement("send_contact");

          // Reset form fields
          setName("");
          setEmail("");
          setMessage("");

          // Clear success message after 4s
          setTimeout(() => {
            setSaveSuccess(false);
          }, 4000);

          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);
  };

  return (
    <section id="contact" className="py-20 border-t border-slate-900 bg-slate-950/20 relative">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="retro-badge gold">WORLD 1-6 // SAVE GAME</span>
          <h2 className="retro-title block mt-4 text-2xl md:text-3xl font-bold uppercase">
            SAVE STATION
          </h2>
        </div>

        <div className="max-w-xl mx-auto z-10 relative">
          <div
            className="retro-border border-4 p-6 bg-slate-900 rounded-lg relative overflow-hidden text-left"
            style={{
              boxShadow: "0 15px 35px rgba(0,0,0,0.5), 6px 6px 0px #000",
            }}
          >
            {/* Terminal Top Info */}
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-6 font-mono text-[9px] text-slate-500">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>SAVE SLOT 01: READY TO WRITE</span>
              </div>
              <span>MEMORY CARD 8MB</span>
            </div>

            <div className="flex items-center gap-3 mb-6 text-slate-300">
              <MessageSquare className="text-cyan-400" size={20} />
              <p className="text-xs font-mono">
                Quer conversar sobre desenvolvimento Android, jogos, tecnologia ou propor um projeto? Envie sua mensagem e salve seu progresso.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name field */}
              <div className="flex flex-col gap-1.5">
                <label className="font-gaming text-[8px] text-slate-400 uppercase">
                  NOME / PLAYER NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => sound.playSelect()}
                  className="w-full bg-slate-950 border-2 border-slate-800 focus:border-cyan-400 focus:outline-none p-2.5 text-xs text-white rounded font-mono"
                  placeholder="EX: CLOUD STRIFE"
                />
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-1.5">
                <label className="font-gaming text-[8px] text-slate-400 uppercase">
                  EMAIL / EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => sound.playSelect()}
                  className="w-full bg-slate-950 border-2 border-slate-800 focus:border-cyan-400 focus:outline-none p-2.5 text-xs text-white rounded font-mono"
                  placeholder="EX: CLOUD@SECTOR7.COM"
                />
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-1.5">
                <label className="font-gaming text-[8px] text-slate-400 uppercase">
                  MENSAGEM / LOG CONTENT
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => sound.playSelect()}
                  className="w-full bg-slate-950 border-2 border-slate-800 focus:border-cyan-400 focus:outline-none p-2.5 text-xs text-white rounded font-mono resize-none"
                  placeholder="INSIRA SUA MENSAGEM AQUI..."
                />
              </div>

              {/* Form Action Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving || saveSuccess}
                  onMouseEnter={() => sound.playSelect()}
                  className="retro-btn btn-cyan w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={14} />
                  <span>SALVAR PROGRESSO</span>
                </button>
              </div>
            </form>

            {/* Retro Loading Saving State */}
            <AnimatePresence>
              {isSaving && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-950/90 flex flex-col justify-center items-center p-6 z-20"
                >
                  <RefreshCw className="animate-spin text-cyan-400 mb-4" size={32} />
                  <div className="font-gaming text-[9px] text-white tracking-widest animate-pulse mb-3">
                    SALVANDO ESTADO DO JOGO...
                  </div>
                  {/* Progress bar */}
                  <div className="w-4/5 h-4 bg-slate-900 border-2 border-slate-700 p-0.5 rounded-sm overflow-hidden">
                    <div className="h-full bg-cyan-400" style={{ width: `${savePercent}%` }} />
                  </div>
                  <div className="font-mono text-xs text-cyan-400 mt-2">{savePercent}%</div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success Saving State */}
            <AnimatePresence>
              {saveSuccess && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-950/90 flex flex-col justify-center items-center p-6 z-20"
                >
                  <CheckCircle2 className="text-green-400 mb-4 animate-bounce" size={40} />
                  <div className="font-gaming text-[10px] text-green-400 tracking-wider mb-2">
                    SALVO COM SUCESSO!
                  </div>
                  <div className="font-mono text-xs text-slate-400 text-center max-w-[280px]">
                    Sua mensagem foi enviada. Arthur entrará em contato em breve!
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
};
