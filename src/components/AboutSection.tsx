"use client";

import { TypewriterEffect } from "./ui/typewriter-effect";

const phrases = [
  { text: "Hello! ", className: "text-neutral-100" },
  { text: "I'm a " },
  { text: "Computer Science and Statistics", className: "text-[#B1C5FF]" },
  { text: " student at " },
  { text: "UNC Chapel Hill", className: "text-[#4FABFF]" },
  { text: ", pursuing a combined " },
  { text: "BS–MS degree", className: "text-neutral-100" },
  { text: " with a minor in Data Science. I'm curious about " },
  { text: "human-centered AI", className: "text-[#B1C5FF]" },
  { text: " and " },
  { text: "creative technology", className: "text-[#FFB7C5]" },
  { text: ". Outside of code, you'll find me collecting vintage art prints and exploring new creative outlets." },
];

function ChromeStar({ className, id }: { className: string; id: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f5f5f5" />
          <stop offset=".4" stopColor="#B1C5FF" />
          <stop offset=".55" stopColor="#52525b" />
          <stop offset="1" stopColor="#e5e5e5" />
        </linearGradient>
      </defs>
      <path d="M16 1 20 12 31 16 20 20 16 31 12 20 1 16 12 12Z" fill={`url(#${id})`} />
    </svg>
  );
}

export default function AboutSection() {
  return (
    <section id="about" aria-label="About me" className="scroll-mt-28 bg-black px-6 md:px-20">
      <div className="relative mx-auto max-w-5xl py-16 md:py-20">
        <ChromeStar id="about-star-one" className="absolute left-0 top-4 size-5 -rotate-12 opacity-75 md:left-8" />
        <ChromeStar id="about-star-two" className="absolute bottom-4 left-8 size-3 rotate-12 opacity-60 md:left-24" />
        <TypewriterEffect phrases={phrases} className="mx-auto max-w-3xl text-center text-base font-medium leading-[1.9] text-neutral-400 md:text-xl" />
      </div>
    </section>
  );
}
