"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/utils/cn";

type EncryptedTextProps = {
  text: string; className?: string; revealDelayMs?: number; charset?: string;
  flipDelayMs?: number; encryptedClassName?: string; revealedClassName?: string;
};

export function EncryptedText({ text, className, revealDelayMs = 50,
  charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", flipDelayMs = 50,
  encryptedClassName, revealedClassName }: EncryptedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const [frame, setFrame] = useState({ text, characters: text, revealed: text.length });

  useEffect(() => {
    if (!inView || reducedMotion || !text) return;
    let animation = 0;
    let start: number | undefined;
    let lastFlip = -Infinity;
    let lastReveal = -1;
    let characters = text;
    const update = (now: number) => {
      start ??= now;
      const revealed = Math.min(text.length, Math.floor((now - start) / Math.max(1, revealDelayMs)));
      const flip = now - lastFlip >= Math.max(16, flipDelayMs);
      if (flip) {
        characters = Array.from(text).map((character, index) => index < revealed || character === " "
          ? character : (charset[Math.floor(Math.random() * charset.length)] ?? character)).join("");
        lastFlip = now;
      }
      if (revealed !== lastReveal || flip) {
        setFrame({ text, characters, revealed });
        lastReveal = revealed;
      }
      if (revealed < text.length) animation = requestAnimationFrame(update);
    };
    animation = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animation);
  }, [inView, reducedMotion, text, charset, revealDelayMs, flipDelayMs]);

  return (
    <motion.span ref={ref} className={className} aria-label={text}>
      {Array.from(text).map((character, index) => {
        const revealed = reducedMotion || frame.text !== text || index < frame.revealed;
        return <span key={index} aria-hidden="true" className={cn(revealed ? revealedClassName : encryptedClassName)}>
          {revealed ? character : (frame.characters[index] ?? character)}
        </span>;
      })}
    </motion.span>
  );
}
