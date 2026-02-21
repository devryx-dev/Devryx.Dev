
"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"
import { Navbar } from "@/components/ui/mini-navbar";
import { GlassButton } from "./glass-button";
import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/use-active-section";

interface Character {
  char: string
  x: number
  y: number
  speed: number
  isActive: boolean
}

class TextScramble {
  el: HTMLElement
  chars: string
  queue: Array<{
    from: string
    to: string
    start: number
    end: number
    char?: string
  }>
  frame: number
  frameRequest: number
  resolve: (value: void | PromiseLike<void>) => void

  constructor(el: HTMLElement) {
    this.el = el
    this.chars = '!<>-_\\/[]{}—=+*^?#'
    this.queue = []
    this.frame = 0
    this.frameRequest = 0
    this.resolve = () => {}
    this.update = this.update.bind(this)
  }

  setText(newText: string) {
    const oldText = this.el.innerText
    const length = Math.max(oldText.length, newText.length)
    const promise = new Promise<void>((resolve) => this.resolve = resolve)
    this.queue = []
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || ''
      const to = newText[i] || ''
      const start = Math.floor(Math.random() * 40)
      const end = start + Math.floor(Math.random() * 40)
      this.queue.push({ from, to, start, end })
    }
    cancelAnimationFrame(this.frameRequest)
    this.frame = 0
    this.update()
    return promise
  }

  update() {
    let output = ''
    let complete = 0
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i]
      if (this.frame >= end) {
        complete++
        output += to
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.chars[Math.floor(Math.random() * this.chars.length)]
          this.queue[i].char = char
        }
        output += `<span class="dud">${char}</span>`
      } else {
        output += from
      }
    }
    this.el.innerHTML = output
    if (complete === this.queue.length) {
      this.resolve()
    } else {
      this.frameRequest = requestAnimationFrame(this.update)
      this.frame++
    }
  }
}

const ScrambledTitle = () => {
    const elementRef = useRef<HTMLHeadingElement>(null);
    const scramblerRef = useRef<TextScramble | null>(null);

    useEffect(() => {
        if (elementRef.current) {
            scramblerRef.current = new TextScramble(elementRef.current);
            const phrases = ['Devryx.dev'];
            let counter = 0;
            const next = () => {
                if (scramblerRef.current) {
                    scramblerRef.current.setText(phrases[counter]).then(() => {
                        setTimeout(next, 2000);
                    });
                    counter = (counter + 1) % phrases.length;
                }
            };
            next();
        }
    }, []);

    return (
        <h1 
            ref={elementRef}
            className="text-8xl text-center font-black tracking-wider justify-center font-code whitespace-nowrap"
        >
        </h1>
    );
};


const RainingLetters: React.FC = () => {
  const isMobile = useIsMobile()
  const [characters, setCharacters] = useState<Character[]>([])
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#what-we-build', text: 'Services' },
    { href: '#selected-work', text: 'Work' },
    { href: '#our-process', text: 'Process' },
    { href: '#testimonials', text: 'Testimonials' },
    { href: '#contact', text: 'Contact' },
  ];

  const activeSection = useActiveSection(navLinks);

  const createCharacters = useCallback(() => {
    const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
    const charCount = isMobile ? 100 : 300
    const newCharacters: Character[] = []

    for (let i = 0; i < charCount; i++) {
      newCharacters.push({
        char: allChars[Math.floor(Math.random() * allChars.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: 0.1 + Math.random() * 0.3,
        isActive: false,
      })
    }

    return newCharacters
  }, [isMobile])

  useEffect(() => {
    setCharacters(createCharacters())
  }, [createCharacters])

  const animationFrameIdRef = useRef<number>();
  const lastFlickerTimeRef = useRef(0);
  const flickerInterval = 50; // ms

  useEffect(() => {
    const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

    const updateAnimations = (timestamp: number) => {
      if (lastFlickerTimeRef.current === 0) {
        lastFlickerTimeRef.current = timestamp;
      }
      
      const shouldFlicker = timestamp - lastFlickerTimeRef.current > flickerInterval;
      if (shouldFlicker) {
        lastFlickerTimeRef.current = timestamp;
      }

      setCharacters(prevChars => {
        let activeIndices = new Set<number>();
        if (shouldFlicker && prevChars.length > 0) {
          const numActive = Math.floor(Math.random() * 3) + 3;
          for (let i = 0; i < numActive; i++) {
            activeIndices.add(Math.floor(Math.random() * prevChars.length));
          }
        }

        return prevChars.map((char, index) => {
          const newY = char.y + char.speed;
          const isOffscreen = newY >= 100;

          return {
            ...char,
            y: isOffscreen ? -5 : newY,
            x: isOffscreen ? Math.random() * 100 : char.x,
            char: isOffscreen ? allChars[Math.floor(Math.random() * allChars.length)] : char.char,
            isActive: shouldFlicker ? activeIndices.has(index) : false,
          };
        });
      });

      animationFrameIdRef.current = requestAnimationFrame(updateAnimations);
    };

    animationFrameIdRef.current = requestAnimationFrame(updateAnimations);

    return () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-background overflow-hidden">
      <header className="fixed top-0 left-0 right-0 z-30 p-4 md:p-6 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-foreground">
          Devryx<span className="text-primary">.dev</span>
        </a>
        
        <Navbar />
        
        <div className="hidden md:block">
          <GlassButton>Start a Project</GlassButton>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu" className="p-2 -mr-2">
            {isOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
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
          <GlassButton size="lg">Start a Project</GlassButton>
        </div>
      </div>

      
      {/* Title */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <ScrambledTitle />
        <p className="text-primary text-lg mt-4 text-center animate-pulse">
          We engineer high-performance web experiences.
        </p>
      </div>

      {/* Raining Characters */}
      {characters.map((char, index) => (
        <span
          key={index}
          className={`absolute text-xs transition-colors duration-100 ${
            char.isActive
              ? "text-primary text-base scale-125 z-10 font-bold animate-pulse"
              : "text-muted-foreground font-light"
          }`}
          style={{
            left: `${char.x}%`,
            top: `${char.y}%`,
            transform: `translate(-50%, -50%) ${char.isActive ? 'scale(1.25)' : 'scale(1)'}`,
            textShadow: char.isActive 
              ? '0 0 8px rgba(255,255,255,0.8), 0 0 12px rgba(255,255,255,0.4)' 
              : 'none',
            opacity: char.isActive ? 1 : 0.4,
            transition: 'color 0.1s, transform 0.1s, text-shadow 0.1s',
            willChange: 'transform, top',
            fontSize: '1.8rem'
          }}
        >
          {char.char}
        </span>
      ))}

      <style jsx global>{`
        .dud {
          color: hsl(var(--primary));
          opacity: 0.7;
        }
      `}</style>
    </div>
  )
}

export default RainingLetters
