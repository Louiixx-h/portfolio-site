import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, User, HelpCircle } from "lucide-react";
import siteConfig from "../data/siteConfig.json";
import { sound } from "./SoundManager";
import { useAchievements } from "./AchievementTracker";

export const HeroSection: React.FC = () => {
  const { unlockAchievement } = useAchievements();
  const gameCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Play Sound & Unlock achievement on click of Start
  const handleStartGame = () => {
    sound.playSuccess();
    unlockAchievement("press_start");
    setIsPlaying(true);
    // Smooth scroll to Projects after a short delay
    setTimeout(() => {
      const element = document.getElementById("projects");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 800);
  };

  const handleScrollTo = (id: string) => {
    sound.playConfirm();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Mini retro screen simulation (canvas game loop)
  useEffect(() => {
    const canvas = gameCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    // Small arcade-style elements
    let shipX = canvas.width / 2;
    let shipY = canvas.height - 40;
    let shipDirection = 0;
    let lasers: { x: number; y: number; speed: number }[] = [];
    let targets: { x: number; y: number; label: string; speed: number; hit: boolean }[] = [
      { x: 30, y: 40, label: "KOTLIN", speed: 0.5, hit: false },
      { x: 120, y: 70, label: "GODOT", speed: -0.6, hit: false },
      { x: 210, y: 30, label: "UNITY", speed: 0.4, hit: false },
      { x: 280, y: 80, label: "REACT", speed: -0.5, hit: false },
    ];

    const resizeCanvas = () => {
      canvas.width = 320;
      canvas.height = 220;
    };
    resizeCanvas();

    let autoFireTimer = 0;

    const drawGame = () => {
      ctx.fillStyle = "#0c0d1e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // CRT scanline emulation inside mini canvas
      ctx.fillStyle = "rgba(0, 240, 255, 0.05)";
      for (let y = 0; y < canvas.height; y += 4) {
        ctx.fillRect(0, y, canvas.width, 2);
      }

      // Draw starry backdrop inside console
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 15; i++) {
        const starX = (Math.sin(i * 999) + 1) * canvas.width * 0.5;
        const starY = ((Date.now() * 0.02 + i * 50) % canvas.height);
        ctx.fillRect(starX, starY, 1, 1);
      }

      // Draw Spaceship
      ctx.fillStyle = "#ff007f";
      ctx.beginPath();
      ctx.moveTo(shipX, shipY);
      ctx.lineTo(shipX - 10, shipY + 16);
      ctx.lineTo(shipX + 10, shipY + 16);
      ctx.closePath();
      ctx.fill();

      // Ship thruster fire
      ctx.fillStyle = Math.random() > 0.5 ? "#ffb800" : "#ff3c00";
      ctx.fillRect(shipX - 3, shipY + 17, 6, 4 + Math.random() * 4);

      // Move Ship automatically side to side
      shipX += shipDirection;
      if (shipX > canvas.width - 20) {
        shipDirection = -1;
      } else if (shipX < 20) {
        shipDirection = 1;
      }
      if (shipDirection === 0) shipDirection = 1;

      // Auto Fire Lasers
      autoFireTimer++;
      if (autoFireTimer > 40) {
        lasers.push({ x: shipX, y: shipY, speed: 4 });
        autoFireTimer = 0;
        // play retro beep inside screen quietly
        if (isPlaying) {
          sound.playLaser();
        }
      }

      // Update and Draw Lasers
      ctx.fillStyle = "#00f0ff";
      lasers = lasers.filter((laser) => {
        laser.y -= laser.speed;
        ctx.fillRect(laser.x - 1, laser.y, 2, 8);

        // Collision check with targets
        targets.forEach((target) => {
          if (!target.hit && Math.abs(laser.x - target.x) < 25 && Math.abs(laser.y - target.y) < 15) {
            target.hit = true;
            sound.playHit();
            setTimeout(() => {
              target.hit = false;
              target.x = Math.random() * (canvas.width - 60) + 30;
              target.y = Math.random() * 80 + 30;
            }, 1000);
          }
        });

        return laser.y > 0;
      });

      // Update and Draw Targets (Skills)
      targets.forEach((target) => {
        target.x += target.speed;
        if (target.x > canvas.width - 40 || target.x < 10) {
          target.speed *= -1;
        }

        if (target.hit) {
          // Explosion particle
          ctx.fillStyle = "#ffb800";
          ctx.fillRect(target.x - 5, target.y - 5, 10, 10);
          ctx.fillStyle = "#ff0000";
          ctx.font = "8px 'Press Start 2P'";
          ctx.fillText("100", target.x - 10, target.y - 10);
        } else {
          ctx.fillStyle = "#00f0ff";
          // Draw target box
          ctx.strokeStyle = "rgba(0, 240, 255, 0.4)";
          ctx.strokeRect(target.x - 20, target.y - 8, 40, 16);
          ctx.font = "7px 'Press Start 2P'";
          ctx.textAlign = "center";
          ctx.fillText(target.label, target.x, target.y + 4);
        }
      });

      // HUD Text
      ctx.fillStyle = "#ffffff";
      ctx.font = "6px 'Press Start 2P'";
      ctx.textAlign = "left";
      ctx.fillText("SCORE: " + (isPlaying ? "99990" : "00000"), 10, 15);
      ctx.textAlign = "right";
      ctx.fillText("STG: 01", canvas.width - 10, 15);

      if (!isPlaying) {
        // Overlay screen with "PRESS START" text
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = "9px 'Press Start 2P'";
        if (Math.floor(Date.now() / 500) % 2 === 0) {
          ctx.fillText("INSERT COIN", canvas.width / 2, canvas.height / 2 - 10);
          ctx.fillStyle = "#ffb800";
          ctx.fillText("CLICK START", canvas.width / 2, canvas.height / 2 + 10);
        } else {
          ctx.fillText("INSERT COIN", canvas.width / 2, canvas.height / 2 - 10);
        }
      }

      animationFrameId = requestAnimationFrame(drawGame);
    };

    drawGame();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying]);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-60px)] flex items-center py-10 overflow-hidden"
    >
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Info Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="retro-badge cyan mb-4"
          >
            WORLD 1-1 // START STAGE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-2 leading-tight"
          >
            {siteConfig.heroTitle}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl font-semibold text-cyan-400 font-mono tracking-wider mb-6 border-b border-cyan-500/20 pb-2 w-full lg:w-fit"
          >
            {siteConfig.heroSubtitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-slate-300 text-sm md:text-base leading-relaxed mb-8 max-w-xl"
          >
            {siteConfig.heroPhrase}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleStartGame}
              onMouseEnter={() => sound.playSelect()}
              className="retro-btn btn-cyan w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              <Play className="group-hover:translate-x-1 transition-transform" size={14} />
              {siteConfig.playButtonText}
            </button>

            <button
              onClick={() => handleScrollTo("about")}
              onMouseEnter={() => sound.playSelect()}
              className="retro-btn btn-pink w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <User size={14} />
              {siteConfig.aboutButtonText}
            </button>

            <button
              onClick={() => handleScrollTo("links")}
              onMouseEnter={() => sound.playSelect()}
              className="retro-btn btn-gold w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <HelpCircle size={14} />
              {siteConfig.linksButtonText}
            </button>
          </motion.div>
        </div>

        {/* Console / Arcade Screen Column */}
        <div className="lg:col-span-5 flex justify-center items-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="w-full max-w-[400px] bg-slate-900 border-4 border-slate-700 p-6 rounded-3xl shadow-2xl relative overflow-hidden"
            style={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 2px 4px rgba(255,255,255,0.1), 4px 4px 0px var(--border-color)",
            }}
          >
            {/* Console Branding */}
            <div className="flex justify-between items-center mb-4">
              <div className="w-16 h-2 bg-slate-800 rounded"></div>
              <div className="text-[9px] font-gaming text-slate-500 tracking-wider">RETRO CONSOLE v1.0</div>
              <div className="flex gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${isPlaying ? "bg-red-500 animate-ping" : "bg-red-950"}`} />
                <div className={`w-2.5 h-2.5 rounded-full ${isPlaying ? "bg-red-500" : "bg-red-950"}`} />
              </div>
            </div>

            {/* CRT Screen Outer Frame */}
            <div className="bg-slate-950 p-3 rounded-xl border-4 border-slate-950 relative">
              
              {/* Actual CRT glass curvature and gloss overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-lg z-20"></div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.4))] pointer-events-none rounded-lg z-20"></div>

              {/* Game screen */}
              <div className="relative rounded overflow-hidden border-2 border-slate-800">
                <canvas
                  ref={gameCanvasRef}
                  onClick={handleStartGame}
                  className="w-full h-auto block cursor-pointer transition-transform hover:scale-105 active:scale-95"
                />
              </div>
            </div>

            {/* Console Controls D-pad & Buttons */}
            <div className="grid grid-cols-3 items-center mt-6">
              
              {/* D-Pad */}
              <div className="flex flex-col items-center">
                <div className="w-6 h-6 bg-slate-800 border-2 border-slate-600 rounded flex items-center justify-center relative shadow">
                  <div className="absolute w-14 h-4 bg-slate-700 border border-slate-600 rounded-sm"></div>
                  <div className="absolute h-14 w-4 bg-slate-700 border border-slate-600 rounded-sm"></div>
                  <div className="absolute w-3.5 h-3.5 bg-slate-800 rounded-full z-10"></div>
                </div>
              </div>

              {/* Console branding logo */}
              <div className="text-center">
                <div className="w-10 h-1 bg-slate-800 mx-auto rounded mb-1"></div>
                <div className="text-[7px] font-gaming text-slate-400">PLAY</div>
              </div>

              {/* Action Buttons A & B */}
              <div className="flex gap-4 justify-center items-center">
                <button
                  onClick={handleStartGame}
                  className="w-8 h-8 rounded-full bg-pink-600 hover:bg-pink-500 border-2 border-pink-800 flex items-center justify-center font-gaming text-xs text-white shadow-md active:scale-90 transition-transform cursor-pointer"
                  title="Botão A"
                >
                  A
                </button>
                <button
                  onClick={() => handleScrollTo("about")}
                  className="w-8 h-8 rounded-full bg-cyan-600 hover:bg-cyan-500 border-2 border-cyan-800 flex items-center justify-center font-gaming text-xs text-white shadow-md active:scale-90 transition-transform cursor-pointer"
                  title="Botão B"
                >
                  B
                </button>
              </div>
            </div>
            
          </motion.div>
        </div>
        
      </div>
    </section>
  );
};
