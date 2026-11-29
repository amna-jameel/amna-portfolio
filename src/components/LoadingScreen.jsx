import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ onFinishLoading }) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Smooth progress simulation that guarantees rapid yet graceful loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Increment smoothly
        const step = Math.floor(Math.random() * 15) + 10;
        return Math.min(prev + step, 100);
      });
    }, 70);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setFadingOut(true);
        const exitTimer = setTimeout(() => {
          onFinishLoading();
        }, 600);
        return () => clearTimeout(exitTimer);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [progress, onFinishLoading]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF8F5] text-[#1E2022] transition-opacity duration-700 select-none ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle ivory background pattern */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#1A1918_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Main loading typography */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="w-12 h-12 rounded-full border border-[#D5CBBC] bg-[#F3EDE3] flex items-center justify-center font-serif font-bold text-lg text-[#201D1A] mb-8 shadow-sm">
          AJ
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.22em] font-semibold text-[#1F1D1A] uppercase mb-4">
          Amna Jameel
        </h1>

        <p className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-[#7D7365] mb-12">
          Full-Stack Developer & Creative Technologist
        </p>

        {/* Progress bar container */}
        <div className="w-64 sm:w-80 h-1 bg-[#E8E1D5] rounded-full overflow-hidden relative mb-4">
          <div
            className="h-full bg-[#24211D] transition-all duration-200 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between w-64 sm:w-80 text-[11px] font-mono text-[#8C8274]">
          <span className="tracking-wider">INITIALIZING 3D ENVIRONMENT</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}
