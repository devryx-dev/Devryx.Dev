'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RainingLetters from "@/components/ui/modern-animated-hero-section";
import SelectedWork from "@/components/selected-work";
import WhatWeBuild from "@/components/what-we-build";
import OurProcess from "@/components/our-process";
import Testimonials from "@/components/testimonials";
import FinalCTA from "@/components/final-cta";
import Footer from "@/components/footer";

export default function Home() {
  const [isCoverVisible, setIsCoverVisible] = useState(true);

  useEffect(() => {
    // This will lock/unlock scrolling for the whole page
    document.body.style.overflow = isCoverVisible ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto'; // Ensure scroll is restored on unmount
    };
  }, [isCoverVisible]);

  return (
    <>
      <AnimatePresence>
        {isCoverVisible && (
          <motion.div
            key="hero-cover"
            exit={{ y: '-100vh' }}
            transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1] }}
            className="fixed top-0 left-0 right-0 h-screen z-50"
          >
            <RainingLetters onScrollDown={() => setIsCoverVisible(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* This spacer pushes the main content down, so it starts exactly below the hero */}
        <div className="h-screen w-full" />
        <WhatWeBuild />
        <SelectedWork />
        <OurProcess />
        <Testimonials />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
