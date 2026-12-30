"use client";

import React from "react";

export const HeroText = ({ title }: { title?: string }) => {
  return (
    <div className="hero-copy relative z-10 pt-10 pb-4 sm:pt-28 md:pt-40 lg:pt-60 md:pb-0 flex flex-col items-center gap-4 bg-transparent">
      
      {/* Name Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-regular pb-2 px-4 text-center">
        <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-100 to-neutral-300">
          {title || "Akshara Kolipaka"}
        </span>
      </h1>

      {/* Sub-header with Blue Glow */}
      <span 
        className="uppercase tracking-[0.15em] text-xs md:text-base font-bold text-center px-6"
        style={{ 
          color: "#3b82f6", 
          textShadow: "0 0 8px rgba(59, 130, 246, 0.8), 0 0 16px rgba(59, 130, 246, 0.4)" 
        }}
      >
        <span className="inline-block">SOFTWARE ENGINEER</span>{" — "}<span className="inline-block">AI RESEARCHER</span>
      </span>

      {/* Description Text */}
      <div className="text-sm md:text-xl font-medium text-center text-neutral-400 max-w-lg mx-auto leading-relaxed px-6">
        An engineer by training, a researcher by curiosity, and a creative at heart.
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-3 px-6 pt-2">
        <a
          href="#projects"
          className="inline-flex min-h-11 max-w-full items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/10 px-6 py-3 text-center text-sm font-medium text-blue-200 transition-all duration-300 hover:border-blue-400 hover:bg-blue-500/20 hover:text-white motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        >
          Explore My Work
        </a>
        <a
          href="/AksharaKolipakaResume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 max-w-full items-center justify-center rounded-full border border-white/15 bg-black/50 px-6 py-3 text-center text-sm font-medium text-neutral-300 transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        >
          Résumé<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

    </div>
  );
};
