"use client";

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GlassButton } from './glass-button';
import { cn } from '@/lib/utils';

export function Navbar({ showCta, showNav }: { showCta?: boolean, showNav?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#', text: 'Services' },
    { href: '#', text: 'Portfolio' },
    { href: '#', text: 'Contact' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-30 p-4 md:p-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className={cn(
          "text-xl font-bold text-foreground transition-opacity duration-500 ease-out",
          showNav ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
          Devryx<span className="text-primary">.dev</span>
        </a>

        {/* Desktop Center Nav */}
        <nav className={cn(
          "hidden md:flex absolute left-1/2 -translate-x-1/2 transition-opacity duration-500 ease-out",
          showNav ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
            <div className="flex items-center space-x-6 text-sm p-3 backdrop-blur-sm border border-[#333] bg-[#1f1f1f57] rounded-full">
                {navLinks.map((link) => (
                    <a key={link.text} href={link.href} className="text-gray-300 hover:text-primary transition-colors">
                    {link.text}
                    </a>
                ))}
            </div>
        </nav>
        
        {/* Desktop CTA */}
        <div className={cn(
          "hidden md:block transition-opacity duration-500 ease-out",
          showCta ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
           <GlassButton>Start a Project</GlassButton>
        </div>

        {/* Mobile Hamburger Button */}
        <div className={cn(
            "md:hidden transition-opacity duration-500 ease-out",
            showNav ? "opacity-100" : "opacity-0 pointer-events-none"
        )}>
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className="p-2 -mr-2 h-11 w-11 flex items-center justify-center">
            {isOpen ? <X className="h-7 w-7 text-foreground" /> : <Menu className="h-7 w-7 text-foreground" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-20 h-screen w-full transform bg-background/90 backdrop-blur-lg transition-transform duration-300 ease-in-out md:hidden',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        onClick={() => setIsOpen(false)}
      >
        <div className="flex h-full flex-col items-center justify-center space-y-10">
          <nav className="flex flex-col items-center space-y-8">
            {navLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="text-3xl font-medium text-foreground hover:text-primary"
              >
                {link.text}
              </a>
            ))}
          </nav>
          <GlassButton size="lg">Start a Project</GlassButton>
        </div>
      </div>
    </>
  );
}
