"use client";

// Adapted from Aceternity UI's Typewriter Effect:
// https://ui.aceternity.com/components/typewriter-effect
// Keep every character in flow to reserve the finished paragraph's exact size.
import { stagger, useAnimate, useInView, useReducedMotion } from "motion/react";
import { useEffect } from "react";

type Phrase = { text: string; className?: string };

export function TypewriterEffect({ phrases, className }: { phrases: Phrase[]; className?: string }) {
  const [scope, animate] = useAnimate<HTMLParagraphElement>();
  const isInView = useInView(scope, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView && !reduceMotion) return;
    const animation = animate(
      "[data-typewriter-character]",
      { opacity: 1 },
      { duration: reduceMotion ? 0 : 0.04, delay: reduceMotion ? 0 : stagger(0.008), ease: "linear" },
    );
    return () => animation.stop();
  }, [animate, isInView, reduceMotion]);

  return (
    <p ref={scope} className={className}>
      <span className="sr-only">{phrases.map((phrase) => phrase.text).join("")}</span>
      <span aria-hidden="true">
        {phrases.map((phrase, phraseIndex) => (
          <span key={phraseIndex} className={phrase.className}>
            {phrase.text.split(/(\s+)/).map((word, wordIndex) => (
              /\s/.test(word) ? word : (
                <span key={wordIndex} className="inline-block">
                  {Array.from(word).map((character, characterIndex) => (
                    <span key={characterIndex} data-typewriter-character className="motion-safe:opacity-0 motion-reduce:!opacity-100">
                      {character}
                    </span>
                  ))}
                </span>
              )
            ))}
          </span>
        ))}
      </span>
    </p>
  );
}
