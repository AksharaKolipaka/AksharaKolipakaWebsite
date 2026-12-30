"use client";
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mail, Github, Linkedin, FileText } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";

export default function ContactPage() {
  const reducedMotion = useReducedMotion();
  const contactItems = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      href: "mailto:aksharakolipaka1@gmail.com",
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      href: "https://github.com/AksharaKolipaka",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aksharakolipaka/",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      label: "Resume",
      href: "/AksharaKolipakaResume.pdf", 
    },
  ];

  return (
    <section id="contact" className="relative scroll-mt-28 bg-black text-white overflow-hidden py-24 sm:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20">
        
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.8, ease: "easeOut" }}
          className="text-center space-y-12"
        >
          {/* Header */}
          <div className="space-y-6 text-center">
            <motion.h2
              className="text-4xl md:text-5xl lg:text-7xl font-regular text-white"
            >
              Let&apos;s Connect
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
            >
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </motion.p>
          </div>

          {/* Contact Links */}
          <motion.div
            className="mx-auto grid max-w-xs grid-cols-2 justify-items-center gap-8 sm:flex sm:max-w-none sm:items-center sm:justify-center sm:gap-6 md:gap-10"
          >
            {contactItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: reducedMotion ? 0 : 0.1 * index, duration: reducedMotion ? 0 : 0.5 }}
                className="flex flex-col items-center gap-2 rounded-lg group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              >
                <LiquidGlassCard 
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full"
                  draggable={false}
                  blurIntensity="xl"
                  shadowIntensity="lg"
                  glowIntensity="md"
                >
                  <div className="relative z-30 flex items-center justify-center text-white w-full h-full group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                </LiquidGlassCard>
                <span className="text-xs md:text-sm text-gray-400 group-hover:text-white transition-colors duration-300 uppercase tracking-widest">
                  {item.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>
    </section>
  );
}
