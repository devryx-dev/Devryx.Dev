"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FileSearch, Layers, ShieldCheck, Rocket, Repeat } from 'lucide-react';

const processSteps = [
  {
    id: "01",
    title: "Discovery & Planning",
    description: "We dive deep into your goals to create a comprehensive project blueprint and technical strategy.",
    icon: FileSearch,
  },
  {
    id: "02",
    title: "Architecture & Development",
    description: "Building a robust, scalable foundation with clean code and best practices at its core.",
    icon: Layers,
  },
  {
    id: "03",
    title: "QA & Performance Optimization",
    description: "Rigorous testing ensures a bug-free experience while we fine-tune every detail for max speed.",
    icon: ShieldCheck,
  },
  {
    id: "04",
    title: "Launch & Monitoring",
    description: "A seamless deployment followed by proactive monitoring to ensure stability and performance.",
    icon: Rocket,
  },
  {
    id: "05",
    title: "Continuous Improvement",
    description: "We analyze data and user feedback to iterate and enhance the product for long-term success.",
    icon: Repeat,
  },
];

const Step = ({ step, index, scrollYProgress }) => {
  const isEven = index % 2 === 0;

  // Each step's animation is tied to a segment of the overall scroll progress.
  const start = (index / processSteps.length) * 0.85; // Start animation a bit earlier in the scroll
  const end = start + (1 / processSteps.length);

  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const scale = useTransform(scrollYProgress, [start, end], [0.95, 1]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="relative flex flex-col items-center gap-8 md:flex-row md:justify-between"
    >
      {/* Content Card */}
      <div className={`md:w-5/12 ${!isEven ? 'md:order-3 text-left' : 'md:order-1 text-right'}`}>
        <div className="group rounded-2xl border border-white/10 bg-black/20 p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/30">
          <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
          <p className="mt-2 text-base text-muted-foreground">{step.description}</p>
        </div>
      </div>

      {/* Middle Dot */}
      <div className="z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary/20 bg-background md:order-2">
        <div className="flex flex-col items-center text-center">
          <step.icon className="h-6 w-6 text-primary" />
          <span className="mt-1 text-xs font-bold tracking-wider text-primary">{step.id}</span>
        </div>
      </div>

      {/* Spacer for desktop */}
      <div className={`hidden md:block md:w-5/12 ${isEven ? 'md:order-3' : 'md:order-1'}`} />
    </motion.div>
  );
};

const OurProcess = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.95], [0, 1]);

  const desktopPath = "M 250 40 V 170 C 250 250, 50 250, 50 330 V 490 C 50 570, 250 570, 250 650 V 810 C 250 890, 450 890, 450 970 V 1130 C 450 1210, 250 1210, 250 1290 V 1450 C 250 1530, 50 1530, 50 1610 V 1750";
  const mobilePath = "M 1 40 V 1750";

  return (
    <section ref={containerRef} className="w-full bg-[#111111] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            How We Turn Ideas Into High-Performance Solutions
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A structured approach to delivering scalable and reliable digital experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-24">
          {/* Animated SVG Path */}
          <div className="absolute left-0 top-0 -z-0 h-full w-full" aria-hidden="true">
            {/* Mobile Path */}
            <svg width="100%" height="100%" viewBox="0 0 2 1800" preserveAspectRatio="none" className="md:hidden">
              <path d={mobilePath} stroke="hsl(var(--border))" strokeWidth={2} strokeOpacity={0.2} fill="none" />
              <motion.path d={mobilePath} stroke="hsl(var(--primary))" strokeWidth={2} fill="none" style={{ pathLength }} className="drop-shadow-[0_0_8px_hsl(var(--primary))]" />
            </svg>
            {/* Desktop Path */}
            <svg width="100%" height="100%" viewBox="0 0 500 1800" preserveAspectRatio="none" className="hidden md:block">
              <path d={desktopPath} stroke="hsl(var(--border))" strokeWidth={2} strokeOpacity={0.2} fill="none" />
              <motion.path d={desktopPath} stroke="hsl(var(--primary))" strokeWidth={2} fill="none" style={{ pathLength }} className="drop-shadow-[0_0_8px_hsl(var(--primary))]" />
            </svg>
          </div>

          <div className="space-y-16">
            {processSteps.map((step, index) => (
              <Step key={step.id} step={step} index={index} scrollYProgress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProcess;
