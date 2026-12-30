"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { ArrowLeft, ArrowRight, ExternalLink, Trophy, Linkedin } from "lucide-react";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  color: string;
  image: string;
  isAwardWinner: boolean;
  linkType: "linkedin" | "devpost" | "website" | "demo";
  linkUrl: string;
};

const projects: Project[] = [
  {
    title: "Cualli Biosciences",
    subtitle: "Client Project | 2026",
    description: "A responsive biotechnology website translating complex scientific research into an accessible, visually engaging digital experience.",
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    color: "#B1C5FF",
    image: "/photos/cualli.webp",
    isAwardWinner: false,
    linkType: "website",
    linkUrl: "https://cualli.bio/",
  },
  {
    title: "FinPet",
    subtitle: "Best Use of Vultr | Pearl Hacks 2026",
    description: "A gamified financial literacy platform featuring a virtual bunny, interactive lessons, budgeting tools, and a conversational voice AI companion.",
    tech: ["Python", "Flask", "SQLite", "JavaScript", "ElevenLabs"],
    color: "#FFB7C5",
    image: "/photos/finpet.webp",
    isAwardWinner: true,
    linkType: "devpost",
    linkUrl: "https://devpost.com/software/finpet-qg6sz8",
  },
  {
    title: "Space Economy Hunger Games",
    subtitle: "Business Track Winner | CDC 2025",
    description: "Interactive RShiny analytics platform processing multi-dimensional economic datasets to forecast employment and GDP across space sectors.",
    tech: ["RShiny", "Python ETL", "Data Viz", "Forecasting"],
    color: "#4FABFF",
    image: "/photos/cdc.png",
    isAwardWinner: true,
    linkType: "demo",
    linkUrl: "https://aksharak.shinyapps.io/The_Space_Economy_Arena/",
  },
  {
    title: "Ctrl + Alt + Study",
    subtitle: "HackNC 2026",
    description: "A nostalgic, Frutiger Aero-inspired desktop environment combining productivity tools, campus exploration, and an AI-powered study companion.",
    tech: ["Next.js", "React", "TypeScript", "98.css"],
    color: "#4FABFF",
    image: "/photos/study.webp",
    isAwardWinner: false,
    linkType: "demo",
    linkUrl: "https://www.404grassnotfound.tech/",
  },
  {
    title: "FLUNC",
    subtitle: "UNC Track Winner | HackNC 2024",
    description: "A financial literacy platform for 30,000+ students featuring an AI advisor and amortization calculators. Saves users an average of $200/month.",
    tech: ["Flask", "OpenAI", "Web Scraping", "JavaScript"],
    color: "#B1C5FF",
    image: "/photos/flunc.png",
    isAwardWinner: true,
    linkType: "devpost",
    linkUrl: "https://devpost.com/software/flunc-financial-literacy-at-unc",
  },
  {
    title: "Pixel Pets",
    subtitle: "Winner | CLT Hack 2024",
    description: "Gamified productivity platform matching students with virtual pets. Features task management, Pomodoro sessions, and custom pixel art.",
    tech: ["React.js", "State Management", "Pixel Art", "Animations"],
    color: "#FFB7C5",
    image: "/photos/pixelPets.jpg",
    isAwardWinner: true,
    linkType: "linkedin",
    linkUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7226700056463089664/",
  },
  {
    title: "Space Guardians",
    subtitle: "1st Place | AxeHacks 2024",
    description: "A multiplayer space racing and battle game with real-time physics simulation and sprite-based animations using object-oriented architecture.",
    tech: ["OOP", "Game Dev", "Sprite Animation", "Physics Engine"],
    color: "#FFDDB7",
    image: "/photos/spaceGuardians.jpg",
    isAwardWinner: true,
    linkType: "linkedin",
    linkUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7175965897679876097/",
  },
];

const linkLabels = {
  linkedin: "LinkedIn",
  devpost: "Devpost",
  website: "Website",
  demo: "Live Demo",
};

const initialProjectIndex = Math.floor(projects.length / 2);

export default function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(initialProjectIndex);
  const activeIndexRef = useRef(initialProjectIndex);
  const scrollFrameRef = useRef(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let previousWidth = 0;
    const recenter = () => {
      if (track.clientWidth === previousWidth) return;
      previousWidth = track.clientWidth;
      const slide = track.children[activeIndexRef.current] as HTMLElement;
      track.scrollTo({
        left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
        behavior: "instant",
      });
    };
    recenter();
    const observer = new ResizeObserver(recenter);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => cancelAnimationFrame(scrollFrameRef.current), []);

  const goToProject = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = (index + projects.length) % projects.length;
    const slide = track.children[nextIndex] as HTMLElement;
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  const updateActiveProject = () => {
    if (scrollFrameRef.current) return;
    scrollFrameRef.current = requestAnimationFrame(() => {
      scrollFrameRef.current = 0;
      const track = trackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      Array.from(track.children).forEach((child, index) => {
        const slide = child as HTMLElement;
        const distance = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - center);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      activeIndexRef.current = nearestIndex;
      setActiveIndex(nearestIndex);
    });
  };

  return (
    <section className="overflow-hidden bg-black py-12 md:py-16" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-[1440px] px-6 md:px-20">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <h2 id="projects-heading" className="text-center text-4xl md:text-5xl font-regular text-white lg:text-7xl">
            My Projects
          </h2>
          <p className="text-sm text-neutral-500">Small builds. Big ideas. Swipe to explore.</p>
        </div>

        <div role="region" aria-roledescription="carousel" aria-label="Project showcase">
          <div
            id="project-carousel"
            ref={trackRef}
            onScroll={updateActiveProject}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                goToProject(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
              }
            }}
            tabIndex={0}
            aria-label="Projects. Use left and right arrow keys to browse."
            className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-[max(0px,calc((100%-21rem)/2))] py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            {projects.map((project, index) => (
              <div
                key={project.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
                className={`w-[min(21rem,100%)] shrink-0 snap-center transition-[opacity,scale] duration-300 motion-reduce:transition-none ${
                  activeIndex === index ? "scale-100 opacity-100" : "scale-95 opacity-60 hover:opacity-100 focus-within:opacity-100"
                }`}
              >
                <CardContainer className="inter-var h-full w-full" containerClassName="h-full py-0">
                  <CardBody className="group/card relative flex h-full min-h-[520px] w-full flex-col rounded-2xl border border-white/10 bg-zinc-950 p-4 transition-colors duration-300 hover:border-white/30">
                    <CardItem translateZ="30" className="relative mb-4 h-40 w-full shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={project.image}
                        fill
                        sizes="(max-width: 383px) calc(100vw - 82px), 302px"
                        className="object-cover transition-transform duration-700 group-hover/card:scale-105 motion-reduce:transition-none"
                        alt={project.title}
                        loading="lazy"
                      />
                    </CardItem>
                    <CardItem translateZ="20" className="mb-2 flex items-center gap-1.5 text-xs font-medium" style={{ color: project.color }}>
                      {project.isAwardWinner && <Trophy size={13} className="shrink-0" aria-hidden="true" />}
                      {project.subtitle}
                    </CardItem>
                    <CardItem as="h3" translateZ="25" className="mb-2 text-xl font-bold leading-tight text-white">
                      {project.title}
                    </CardItem>
                    <CardItem as="p" translateZ="15" className="mb-4 text-sm leading-relaxed text-neutral-400">
                      {project.description}
                    </CardItem>
                    <CardItem translateZ="10" className="mb-4 mt-auto flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-neutral-300">
                          {tech}
                        </span>
                      ))}
                    </CardItem>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="text-xs tabular-nums text-neutral-400">0{index + 1} / 0{projects.length}</span>
                      <CardItem
                        translateZ={10}
                        as="a"
                        href={project.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on ${linkLabels[project.linkType]} (opens in a new tab)`}
                        className={`flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${
                          project.linkType === "linkedin" ? "bg-[#0A66C2] text-white hover:bg-[#084d91]" : "bg-white text-black hover:bg-neutral-200"
                        }`}
                      >
                        {project.linkType === "linkedin" ? <Linkedin size={14} /> : <ExternalLink size={14} />}
                        {linkLabels[project.linkType]}
                      </CardItem>
                    </div>
                  </CardBody>
                </CardContainer>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-6">
            <button type="button" onClick={() => goToProject(activeIndex - 1)} aria-label="Previous project" aria-controls="project-carousel" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-blue-400 hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-blue-400">
              <ArrowLeft size={18} />
            </button>
            <span aria-hidden="true" className="min-w-16 text-center text-sm tabular-nums text-neutral-300 sm:hidden">{activeIndex + 1} / {projects.length}</span>
            <div className="hidden items-center sm:flex">
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => goToProject(index)}
                  aria-label={`Go to ${project.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  aria-controls="project-carousel"
                  className="flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  <span className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${activeIndex === index ? "w-6 bg-blue-400 shadow-[0_0_12px_#60a5fa80]" : "w-1.5 bg-white/25"}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => goToProject(activeIndex + 1)} aria-label="Next project" aria-controls="project-carousel" className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-blue-400 hover:bg-blue-400/10 focus-visible:outline-2 focus-visible:outline-blue-400">
              <ArrowRight size={18} />
            </button>
          </div>
          <p aria-live="polite" aria-atomic="true" className="sr-only">Project {activeIndex + 1} of {projects.length}: {projects[activeIndex].title}</p>
        </div>
      </div>
    </section>
  );
}
