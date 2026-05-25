import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Home } from "../pages/Home";
import { ProjectDetails } from "../pages/ProjectDetails";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { CustomCursor } from "../components/CustomCursor";
import { AchievementProvider } from "../components/AchievementTracker";

export const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <AchievementProvider>
        {/* Retro Game Elements */}
        <AnimatedBackground />
        <CustomCursor />
        <div className="scanlines" />

        {/* Core Layout Structure */}
        <div className="game-layout">
          <Navbar />
          
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </AchievementProvider>
    </BrowserRouter>
  );
};
