"use client";
import React from "react";
import { cn } from "@/utils/cn";
import { NoiseBackground } from "@/components/ui/noise-background";

type NavItem = { name: string; link: string; icon: React.ReactNode };

export const FloatingNav = ({ navItems, className }: { navItems: NavItem[]; className?: string }) => {
  return (
    <div className={cn("fixed top-6 md:top-8 inset-x-0 mx-auto z-[5000] flex justify-center w-[95%] max-w-7xl", className)}>
      <NoiseBackground
        containerClassName="max-w-full rounded-full bg-black/80 border border-white/[0.1] shadow-2xl flex items-center justify-center p-[1px] backdrop-blur-sm"
        gradientColors={[
            "rgba(255, 100, 150, 0.3)", 
            "rgba(100, 150, 255, 0.3)", 
            "rgba(255, 200, 100, 0.3)"
        ]}
        noiseIntensity={0.1}
      >
        <nav aria-label="Main navigation" className="flex items-center justify-center gap-x-2 sm:gap-x-4 md:gap-x-8 lg:gap-x-16 px-4 sm:px-8 py-2 md:px-8 lg:px-12 md:py-3 w-full">
          {navItems.map((navItem) => (
            <a
              key={navItem.link}
              href={navItem.link}
              aria-label={navItem.name}
              className={cn(
                "relative flex min-h-11 min-w-11 items-center justify-center space-x-2 rounded-sm text-neutral-50 hover:text-white transition-colors duration-200 motion-reduce:transition-none group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              )}
            >
              {/* Icon for mobile */}
              <span aria-hidden="true" className="block md:hidden scale-110">{navItem.icon}</span>
              
              <span className="hidden md:block text-sm font-bold tracking-[0.15em] uppercase">
                {navItem.name}
              </span>
              
              
            </a>
          ))}
        </nav>
      </NoiseBackground>
    </div>
  );
};
