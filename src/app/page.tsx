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
import { Navbar } from '@/components/ui/mini-navbar';
import { GlassButton } from '@/components/ui/glass-button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/hooks/use-active-section';

export default function Home() {
  const [isCoverVisible, setIsCoverVisible] = useState(true);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // This will lock/unlock scrolling for the whole page
    document.body.style.overflow = isCoverVisible ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto'; // Ensure scroll is restored on unmount
    };
  }, [isCoverVisible]);

  useEffect(() => {
    const handleScroll = () => {
      if (!isCoverVisible && window.scrollY === 0) {
        setIsCoverVisible(true);
      }
    };

    if (!isCoverVisible) {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isCoverVisible]);

  const navLinks = [
    { href: '#what-we-build', text: 'Services' },
    { href: '#selected-work', text: 'Work' },
    { href: '#our-process', text: 'Process' },
    { href: '#testimonials', text: 'Testimonials' },
    { href: '#contact', text: 'Contact' },
  ];

  const activeSection = useActiveSection(navLinks);

  const handleScrollDown = () => {
    if (isInitialLoad) {
      setIsInitialLoad(false);
    }
    setIsCoverVisible(false);
  };

  const handleStartProject = () => {
    window.open('https://instagram.com/devryx.dev', '_blank');
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-foreground">
          Devryx<span className="text-primary">.dev</span>
        </a>
        
        <Navbar />
        
        <div className="hidden md:block">
          <GlassButton onClick={handleStartProject}>Start a Project</GlassButton>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className="p-2 -mr-2">
            {isOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-60 h-screen w-full bg-background/90 backdrop-blur-lg md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <div className="flex h-full flex-col items-center justify-center space-y-10">
              <nav className="flex flex-col items-center space-y-8">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-3xl font-medium text-foreground hover:text-primary transition-colors",
                      activeSection === link.href.substring(1) && 'text-primary'
                    )}
                  >
                    {link.text}
                  </a>
                ))}
              </nav>
              <GlassButton size="lg" onClick={handleStartProject}>Start a Project</GlassButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCoverVisible && (
          <motion.div
            key="hero-cover"
            initial={isInitialLoad ? false : { y: '-100vh' }}
            animate={{ y: 0 }}
            exit={{ y: '-100vh' }}
            transition={{ duration: 1.2, ease: [0.85, 0, 0.15, 1] }}
            className="fixed top-0 left-0 right-0 h-screen z-40"
          >
            <RainingLetters onScrollDown={handleScrollDown} />
          </motion.div>
        )}
      </AnimatePresence>

      <main>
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
