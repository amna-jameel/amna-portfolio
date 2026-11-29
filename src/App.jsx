import React, { useState, useEffect } from 'react';
import Workspace3D from './components/Workspace3D';
import PortfolioWebsite from './components/PortfolioWebsite';
import ProjectsPage from './components/ProjectsPage';
import { FastForward } from 'lucide-react';

export default function App() {
  /**
   * Original Cinematic Pipeline:
   * 1. 'workspace': 3D developer workspace appears. Computer monitor displays the actual
   *                 portfolio website directly on the screen. Camera smoothly glides into the monitor.
   * 2. 'portfolio': Seamless transition into the full-screen scrollable portfolio website.
   * (No smoke effect, no black screen pauses).
   */
  const [stage, setStage] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'portfolio';
    }
    // Keep direct portfolio links useful while showing the intro on normal visits.
    if (typeof window !== 'undefined' && window.location.search.includes('portfolio')) {
      return 'portfolio';
    }
    return 'workspace';
  });

  const [currentView, setCurrentView] = useState('home'); // 'home' | 'projects'
  const [hasWebGL, setHasWebGL] = useState(true);

  // Check WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        setStage('portfolio');
      }
    } catch (e) {
      setHasWebGL(false);
      setStage('portfolio');
    }
  }, []);

  const handleTransitionDone = () => {
    // Seamlessly switches from 3D monitor screen to the full-screen scrollable website
    setStage('portfolio');
  };

  const handleSkipIntro = () => {
    setStage('portfolio');
  };

  const handleReenter3D = () => {
    if (hasWebGL) {
      setStage('workspace');
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#130D12] text-[#F5EFF2]">
      {/* 1. ORIGINAL 3D PC WORKSPACE (Displaying actual portfolio inside monitor screen) */}
      {stage === 'workspace' && hasWebGL && (
        <div className="fixed inset-0 z-40 w-screen h-screen overflow-hidden">
          <Workspace3D onTransitionDone={handleTransitionDone} />

          {/* Minimalist skip option */}
          <div className="absolute top-6 right-6 z-50 pointer-events-auto">
            <button
              onClick={handleSkipIntro}
              className="group touch-target-friendly inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-[#211720]/90 border border-[#3A2934] hover:border-[#B6FF59] text-[#F5EFF2] hover:text-[#B6FF59] text-xs font-mono tracking-wider transition-all shadow-md transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              aria-label="Skip intro and enter portfolio"
            >
              <span>Skip Intro</span>
              <FastForward className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* 2. FULL SCROLLABLE PORTFOLIO WEBSITE OR ALL PROJECTS PAGE */}
      {stage === 'portfolio' && (
        <div className="w-full relative z-30 transition-opacity duration-500 opacity-100">
          {currentView === 'home' ? (
            <PortfolioWebsite
              onReenter3D={hasWebGL ? handleReenter3D : null}
              onNavigateToProjects={() => setCurrentView('projects')}
            />
          ) : (
            <ProjectsPage onBackToHome={() => setCurrentView('home')} />
          )}
        </div>
      )}
    </div>
  );
}
