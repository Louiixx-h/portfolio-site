import React, { useEffect, useRef } from "react";
import siteConfig from "../data/siteConfig.json";
import { sound } from "./SoundManager";

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
}

interface ClickEffect {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!siteConfig.enableParticles) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    let effects: ClickEffect[] = [];

    // Resize handler
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    // Initialize stars
    const initStars = () => {
      stars = [];
      const numStars = Math.floor((canvas.width * canvas.height) / 8000);
      const colors = ["#00f0ff", "#ff007f", "#ffffff", "#ffb800"];

      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speed: Math.random() * 0.5 + 0.1,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Spawn click particles (shoot laser/burst effect)
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      sound.playLaser();

      // Spawn retro pixel square burst
      const numParticles = 12;
      const colors = ["#00f0ff", "#ff007f", "#ffb800", "#39ff14"];
      for (let i = 0; i < numParticles; i++) {
        const angle = (i / numParticles) * Math.PI * 2 + Math.random() * 0.5;
        const speed = Math.random() * 3 + 2;
        effects.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 3 + 3, // square pixels
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 0,
          maxLife: Math.random() * 20 + 20,
        });
      }
    };

    window.addEventListener("click", handleCanvasClick);

    // Animation Loop
    const draw = () => {
      ctx.fillStyle = "rgba(10, 11, 18, 0.2)"; // trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Lines (moving slightly vertically)
      const time = Date.now() * 0.0005;
      const gridOffset = (time * 20) % 60;
      
      ctx.strokeStyle = "rgba(255, 255, 255, 0.007)";
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = 0; x < canvas.width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines (moving)
      for (let y = gridOffset; y < canvas.height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Update and draw stars
      stars.forEach((star) => {
        star.y += star.speed;
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Update and draw click effects (pixel squares)
      effects = effects.filter((effect) => {
        effect.x += effect.vx;
        effect.y += effect.vy;
        effect.vy += 0.05; // gravity
        effect.life++;

        const alpha = 1 - effect.life / effect.maxLife;
        ctx.fillStyle = effect.color;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillRect(effect.x - effect.size / 2, effect.y - effect.size / 2, effect.size, effect.size);
        ctx.globalAlpha = 1.0;

        return effect.life < effect.maxLife;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("click", handleCanvasClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!siteConfig.enableParticles) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
};
