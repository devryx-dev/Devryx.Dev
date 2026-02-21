"use client";

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: "Alex Rivera",
    title: "Founder, Innovate Inc.",
    quote: "Their focus on performance is unmatched. Our platform's load times dropped by 70%, which had a direct impact on user engagement and our bottom line. Truly top-tier engineering.",
    avatarId: 'avatar-1',
  },
  {
    name: "Samantha Chen",
    title: "CTO, DataStream",
    quote: "We tasked them with a complex SaaS build, and they delivered a scalable, robust architecture that has become the backbone of our service. Their process is transparent and highly effective.",
    avatarId: 'avatar-2',
  },
  {
    name: "Marcus Thorne",
    title: "CEO, QuantumLeap",
    quote: "The final product wasn't just functional; it was a high-performance system that exceeded all our expectations. For any ambitious digital project, I couldn't recommend them more.",
    avatarId: 'avatar-3',
  },
  {
    name: "Elena Petrova",
    title: "Head of Product, NextGen",
    quote: "From discovery to deployment, the team's expertise was evident. They transformed our vision into a tangible, high-quality digital experience that our users love.",
    avatarId: 'avatar-4',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="w-full bg-[#141414] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We deliver high-performance digital experiences that drive results.
          </p>
        </div>
        <div className="relative mt-16">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial) => {
                const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
                return (
                  <CarouselItem key={testimonial.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <Card className="h-full flex flex-col justify-between overflow-hidden border-white/10 bg-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 group">
                         <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
                        <CardContent className="p-8 flex-grow flex flex-col">
                          <div className="flex-grow">
                            <p className="text-base text-muted-foreground italic">
                              &ldquo;{testimonial.quote}&rdquo;
                            </p>
                          </div>
                          <div className="mt-6 flex items-center gap-4 pt-6 border-t border-white/10">
                            {avatar && (
                               <Avatar className="border-2 border-primary/20">
                                <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                                <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                            )}
                            <div>
                              <p className="font-semibold text-foreground">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="hidden md:block">
                <CarouselPrevious className="absolute -left-16 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute -right-16 top-1/2 -translate-y-1/2" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
