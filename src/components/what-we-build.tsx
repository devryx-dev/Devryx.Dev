"use client";

import React from 'react';

const pillars = [
  {
    title: "Performance Web Applications",
    description: "Fast, scalable, and engineered for long-term growth.",
  },
  {
    title: "Custom SaaS Platforms",
    description: "Tailored systems built to solve complex business problems.",
  },
  {
    title: "Conversion-Focused Websites",
    description: "High-impact digital experiences designed to convert.",
  },
];

const WhatWeBuild = () => {
  return (
    <section className="w-full bg-[#0a0a0a] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            What We Build
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            High-performance digital infrastructure for ambitious brands.
          </p>
        </div>

        {/* Core Pillars Grid */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 md:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative overflow-hidden rounded-2xl border border-primary/10 bg-black/20 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30"
            >
              {/* Hover Glow */}
              <div
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div className="relative">
                <h3 className="text-xl font-semibold leading-7 text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;
