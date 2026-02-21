"use client";

import React from 'react';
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

const OurProcess = () => {
  return (
    <section className="w-full bg-[#111111] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            How We Turn Ideas Into High-Performance Solutions
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A structured approach to delivering scalable and reliable digital experiences.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-24">
          {/* Vertical line for desktop */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/10 md:block" aria-hidden="true" />

          <div className="space-y-16">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.id} className="relative flex flex-col items-center gap-8 md:flex-row md:justify-between">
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
                  <div className="hidden md:block md:w-5/12 md:order-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProcess;
