"use client";

import Image from "next/image";
import { cn } from "@/utils/cn";
import { motion, useMotionTemplate, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useAnimationActive } from "@/hooks/use-animation-active";

function GradientLayer({ x, y, color, opacity, multiplier }: {
  x: MotionValue<number>; y: MotionValue<number>; color: string; opacity: number; multiplier: number;
}) {
  const positionX = useTransform(x, value => value * multiplier);
  const positionY = useTransform(y, value => value * multiplier);
  const background = useMotionTemplate`radial-gradient(circle at ${positionX}px ${positionY}px, ${color} 0%, transparent 50%)`;
  return <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ opacity, background }} />;
}

type NoiseBackgroundProps = {
  children?: ReactNode; className?: string; containerClassName?: string;
  gradientColors?: string[]; noiseIntensity?: number; speed?: number;
  backdropBlur?: boolean; animating?: boolean;
};

export function NoiseBackground({ children, className, containerClassName,
  gradientColors = ["rgb(255, 100, 150)", "rgb(100, 150, 255)", "rgb(255, 200, 100)"],
  noiseIntensity = 0.2, speed = 0.1, backdropBlur = false, animating = true,
}: NoiseBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const active = useAnimationActive(ref, animating);
  const bounds = useRef({ width: 0, height: 0 });

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const resize = () => {
      const rect = container.getBoundingClientRect();
      bounds.current = { width: rect.width, height: rect.height };
      x.set(rect.width / 2);
      y.set(rect.height / 2);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [x, y]);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let lastTime = 0;
    let directionChanged = 0;
    let velocity = { x: speed, y: speed / 2 };
    const render = (time: number) => {
      if (time - lastTime >= 1000 / 30) {
        const delta = lastTime ? Math.min(time - lastTime, 100) : 1000 / 30;
        if (time - directionChanged > 2400) {
          const angle = Math.random() * Math.PI * 2;
          velocity = { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed };
          directionChanged = time;
        }
        const { width, height } = bounds.current;
        const nextX = x.get() + velocity.x * delta;
        const nextY = y.get() + velocity.y * delta;
        if (nextX < 0 || nextX > width) velocity.x *= -1;
        if (nextY < 0 || nextY > height) velocity.y *= -1;
        x.set(Math.max(0, Math.min(width, nextX)));
        y.set(Math.max(0, Math.min(height, nextY)));
        lastTime = time;
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [active, speed, x, y]);

  return (
    <div ref={ref} className={cn("group relative overflow-hidden rounded-2xl bg-neutral-200 p-2 backdrop-blur-sm dark:bg-neutral-800", "shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)]", backdropBlur && "backdrop-blur-lg", containerClassName)} style={{ "--noise-opacity": noiseIntensity } as CSSProperties}>
      <GradientLayer x={x} y={y} color={gradientColors[0]} opacity={0.4} multiplier={1} />
      <GradientLayer x={x} y={y} color={gradientColors[1] ?? gradientColors[0]} opacity={0.3} multiplier={0.7} />
      <GradientLayer x={x} y={y} color={gradientColors[2] ?? gradientColors[0]} opacity={0.25} multiplier={1.2} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-80 blur-sm" style={{ background: `linear-gradient(to right, ${gradientColors.join(", ")})` }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image src="/textures/noise.webp" alt="" fill loading="eager" fetchPriority="low" sizes="(max-width: 767px) 320px, 900px" className="object-cover opacity-[var(--noise-opacity)] mix-blend-overlay" />
      </div>
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}
