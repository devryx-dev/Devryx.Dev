
"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/glass-button';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: "1",
    name: "Porsche 911 3D Showcase",
    description: "An immersive, high-fidelity 3D interactive experience engineered to showcase the iconic Porsche 911 with real-time lighting and materials.",
    tags: ["Three.js", "WebGL", "Performance Optimization"],
    performanceMetric: "60 FPS",
    performanceLabel: "Real-time Performance",
    image: PlaceHolderImages.find(p => p.id === 'porsche-911'),
    demoUrl: "https://classy-ejs6phom.peachworlds.com/",
  },
  {
    id: "2",
    name: "Volrix 3D Portfolio",
    description: "A high-performance creative portfolio featuring advanced 3D interactions, smooth shader effects, and seamless page transitions.",
    tags: ["React", "Three.js", "Framer Motion"],
    performanceMetric: "99",
    performanceLabel: "Lighthouse Score",
    image: PlaceHolderImages.find(p => p.id === 'project-2'),
    demoUrl: "https://vlrx-3d.netlify.app/",
  },
  {
    id: "3",
    name: "Arham's Portfolio",
    description: "A sleek, professional portfolio designed to showcase creative work with a focus on high-impact typography and minimalist engineering.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    performanceMetric: "100",
    performanceLabel: "Lighthouse SEO",
    image: PlaceHolderImages.find(p => p.id === 'project-3'),
    demoUrl: "https://arham-portfolio1.netlify.app/",
  },
];

const SelectedWork = () => {
  return (
    <section id="selected-work" className="w-full bg-[#0f0f0f] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mx-auto max-w-3xl text-center mb-16 lg:mb-20">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Selected Work
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Engineered systems built for performance, scale, and impact.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-16 space-y-16 lg:mt-20 lg:space-y-24">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article 
                key={project.id} 
                className="relative group"
                initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                  {/* Image */}
                  <div className={`overflow-hidden rounded-2xl border border-white/10 transition-all duration-300 group-hover:shadow-[0_0_20px_theme(colors.primary/0.3)] ${!isEven ? 'lg:order-last' : ''}`}>
                    {project.image && (
                      <Image
                        src={project.image.imageUrl}
                        alt={project.name}
                        data-ai-hint={project.image.imageHint}
                        width={1200}
                        height={800}
                        className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="transition-transform duration-300 group-hover:-translate-y-1 text-center lg:text-left">
                    <h3 className="text-3xl font-bold tracking-tight text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-4 text-lg leading-7 text-muted-foreground">
                      {project.description}
                    </p>
                    
                    <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
                      {project.tags.map(tag => (
                        <span key={tag} className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row items-center gap-8 justify-center lg:justify-start">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{project.performanceLabel}</p>
                        <p className="text-5xl font-bold text-primary">{project.performanceMetric}</p>
                      </div>
                      <GlassButton 
                        variant="outline" 
                        size="lg" 
                        className="flex items-center gap-2"
                        onClick={() => window.open(project.demoUrl, '_blank')}
                      >
                        Live Demo <ExternalLink className="h-4 w-4" />
                      </GlassButton>
                    </div>
                  </div>
                </div>
                {index < projects.length - 1 && (
                  <hr className="absolute -bottom-8 lg:-bottom-12 w-full border-t border-white/10 lg:hidden" />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
