"use client";

import React from 'react';
import { GlassButton } from '@/components/ui/glass-button';

const FinalCTA = () => {
  const handleStartProject = () => {
    window.open('https://instagram.com/devryx.dev', '_blank');
  };

  return (
    <section id="contact" className="relative w-full bg-background py-24 sm:py-32">
      {/* Optional subtle background effect */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-screen-2xl h-[40%] bg-gradient-to-t from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Ready to Build Something Exceptional?
        </h2>
        <p className="mt-6 mx-auto max-w-2xl text-lg leading-8 text-muted-foreground">
          Let’s engineer a high-performance web experience tailored to your vision.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <GlassButton size="lg" onClick={handleStartProject}>
            Start a Project
          </GlassButton>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
