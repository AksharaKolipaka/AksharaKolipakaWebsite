"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

const experiences = [
  {
    id: "kentik",
    organization: "Kentik",
    role: "Software Engineering Intern",
    dates: "May – August 2026",
    category: "Engineering",
    logo: "/logos/kentik.svg",
    summary: "Developed AI-powered network automation tools, MCP integrations, and network monitoring features.",
    contributions: [
      "Built an SNMP Polling Health Tool for network monitoring and troubleshooting.",
      "Developed an LLM-powered network automation workflow using MCP integrations.",
      "Implemented AI Advisor configuration management using REST APIs, audit logging, and versioned preferences.",
    ],
    technologies: ["TypeScript", "React", "MobX", "REST APIs", "MCP"],
  },
  {
    id: "sail",
    organization: "Society-Centered AI Lab, UNC Chapel Hill",
    role: "Undergraduate Researcher",
    dates: "January 2025 – Present",
    category: "Research",
    logo: "/logos/sail.webp",
    summary: "Building human-centered AI systems for civic engagement, policy exploration, and participatory AI governance.",
    contributions: [
      "Developed full-stack features for an AI-powered policy exploration and civic engagement platform.",
      "Contributed to hybrid vector retrieval and GraphRAG systems for legislative documents.",
      "Improved interactive visualizations, mapping interfaces, and responsive user experiences.",
    ],
    technologies: ["React", "Python", "Django", "FastAPI", "MongoDB", "GraphRAG"],
  },
  {
    id: "unc",
    organization: "University of North Carolina at Chapel Hill",
    role: "Undergraduate Teaching Assistant — COMP 126",
    dates: "Fall 2026",
    category: "Teaching",
    logo: "/logos/unc.webp",
    summary: "Mentoring students in web development, responsive design, and accessibility.",
    contributions: [
      "Provided technical guidance and feedback on student web development projects.",
      "Supported students with HTML, CSS, responsive layouts, and debugging.",
      "Evaluated website usability, accessibility, and semantic HTML practices.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Accessibility"],
  },
];

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  return (
    <section aria-labelledby="experience-heading" className="overflow-x-clip bg-black py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-20">
        <div className="relative mb-12 flex justify-center text-center md:mb-16">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-[#4FABFF]">Engineering · Research · Teaching</p>
            <h2 id="experience-heading" className="text-4xl text-white md:text-5xl lg:text-7xl">Experience</h2>
          </div>
        </div>

        <ol ref={timelineRef} className="relative isolate mx-auto max-w-5xl">
          <li aria-hidden="true" role="presentation" className="pointer-events-none absolute bottom-0 left-[7px] top-0 w-px bg-[#4FABFF]/15 md:left-[191px]">
            <motion.div
              className="h-full w-full origin-top bg-[#4FABFF]"
              style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
            />
          </li>
          {experiences.map((experience, index) => (
            <motion.li
              key={experience.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
              className="relative pb-12 pl-8 last:pb-0 md:grid md:grid-cols-[160px_1fr] md:gap-16 md:pb-16 md:pl-0"
            >
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-[15px] rounded-full border border-[#4FABFF]/60 bg-[#4FABFF] shadow-[0_0_0_5px_#000] md:left-[184px]" />
              <div className="mb-5 md:mb-0">
                <p className="text-xs leading-relaxed text-neutral-300">{experience.dates}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#4FABFF]">{experience.category}</p>
                <span aria-hidden="true" className="mt-5 hidden text-xs tabular-nums text-neutral-600 md:block">0{index + 1}</span>
              </div>

              <article className="min-w-0 border-b border-white/10 pb-10">
                <div className="mb-4 flex items-center gap-3">
                  <div className={`flex h-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 p-2 ${experience.id === "kentik" ? "w-12 bg-zinc-900" : experience.id === "sail" ? "w-24 bg-white" : "w-24 bg-zinc-900"}`}>
                    <Image src={experience.logo} alt={`${experience.organization} logo`} width={96} height={48} className="h-full w-full object-contain" />
                  </div>
                  <p className="min-w-0 text-sm leading-relaxed text-neutral-300">{experience.organization}</p>
                </div>
                <h3 className="mb-3 text-xl leading-snug text-white md:text-2xl">{experience.role}</h3>
                <p className="max-w-xl text-sm leading-relaxed text-neutral-400">{experience.summary}</p>
                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <li key={technology} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-neutral-300">{technology}</li>
                  ))}
                </ul>
                <details className="group mt-5">
                  <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 rounded-md text-sm text-neutral-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 [&::-webkit-details-marker]:hidden">
                    View contributions
                    <span className="sr-only"> at {experience.organization}</span>
                    <ChevronDown aria-hidden="true" size={14} className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <ul className="mt-3 space-y-3 border-l border-white/15 pl-5 text-sm leading-relaxed text-neutral-400">
                    {experience.contributions.map((contribution) => (
                      <li key={contribution} className="list-disc pl-1 marker:text-neutral-600">{contribution}</li>
                    ))}
                  </ul>
                </details>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
