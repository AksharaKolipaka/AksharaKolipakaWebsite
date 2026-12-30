"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, type HTMLAttributes } from "react";
import { createNoise3D } from "simplex-noise";
import { useAnimationActive } from "@/hooks/use-animation-active";

type WavyBackgroundProps = HTMLAttributes<HTMLDivElement> & {
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
};

export function WavyBackground({ children, className, containerClassName, colors,
  waveWidth = 50, backgroundFill = "black", blur = 10, speed = "fast", waveOpacity = 0.5,
  ...props }: WavyBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const active = useAnimationActive(containerRef);
  const colorKey = (colors ?? ["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"]).join(",");
  const phase = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;
    const noise = createNoise3D();
    const palette = colorKey.split(",");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;

    const draw = () => {
      if (!width || !height) return;
      const verticalScale = height / window.innerHeight;
      ctx.fillStyle = backgroundFill;
      ctx.globalAlpha = waveOpacity;
      ctx.fillRect(0, 0, width, height);
      ctx.filter = `blur(${Math.max(1, blur * verticalScale)}px)`;
      for (let index = 0; index < 5; index++) {
        ctx.beginPath();
        ctx.lineWidth = waveWidth * verticalScale;
        ctx.strokeStyle = palette[index % palette.length];
        for (let x = 0; x <= width; x += 5) {
          const y = noise(x / 800, 0.3 * index, phase.current) * 100 * verticalScale;
          ctx.lineTo(x, y + height * 0.5);
        }
        ctx.stroke();
      }
      ctx.filter = "none";
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const render = (time: number) => {
      if (time - lastTime >= 1000 / 30) {
        const delta = lastTime ? Math.min(time - lastTime, 100) : 1000 / 30;
        phase.current += (speed === "slow" ? 0.001 : 0.002) * delta / (1000 / 60);
        draw();
        lastTime = time;
      }
      frame = requestAnimationFrame(render);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    if (active) frame = requestAnimationFrame(render);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [active, backgroundFill, blur, colorKey, speed, waveOpacity, waveWidth]);

  return (
    <div ref={containerRef} className={cn("relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-black", containerClassName)}>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className={cn("relative z-10 w-full", className)} {...props}>{children}</div>
    </div>
  );
}
