"use client";

import { useState, useEffect, useMemo } from 'react';

type NavLink = {
  href: string;
};

export const useActiveSection = (navLinks: NavLink[]) => {
  const [activeSection, setActiveSection] = useState('');
  const sectionIds = useMemo(() => navLinks.map(link => link.href.substring(1)), [navLinks]);

  useEffect(() => {
    const handleScroll = () => {
      let currentSectionId = '';
      
      const sections = sectionIds
        .map(id => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null);

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        // A section is considered active if its top edge is within the top 40% of the viewport.
        if (rect.top >= 0 && rect.top <= window.innerHeight * 0.4) {
          currentSectionId = section.id;
          break;
        }
      }

      // If no section is in the top part of the viewport, check for the one that has been scrolled past most recently.
      if (!currentSectionId) {
        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          // Check if the top of the section is above the middle of the viewport
          if (section.getBoundingClientRect().top <= window.innerHeight / 2) {
            currentSectionId = section.id;
            break;
          }
        }
      }
      
      setActiveSection(currentSectionId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check on mount

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sectionIds]);

  return activeSection;
};
