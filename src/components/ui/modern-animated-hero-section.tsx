"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"
import { Navbar } from "@/components/ui/mini-navbar";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

interface Character {
  char: string
  x: number
  y: number
  speed: number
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

interface ScrambledTitleProps {
  reduceMotion: boolean;
  onAnimationEnd?: () => void;
}

const ScrambledTitle: React.FC<ScrambledTitleProps> = ({ reduceMotion, onAnimationEnd }) => {
  const elementRef = useRef<HTMLHeadingElement>(null);
  const scramblerRef = useRef<TextScramble | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (elementRef.current) {
      scramblerRef.current = new TextScramble(elementRef.current);
      setMounted(true);
    }
  }, []);

  useEffect(() => {
    if (mounted && scramblerRef.current) {
      const phrases = ['Devryx.dev'];

      if (reduceMotion) {
        scramblerRef.current.el.innerText = phrases[0];
        onAnimationEnd?.();
        return;
      }
      
      let counter = 0;
      const next = () => {
        if (scramblerRef.current) {
          scramblerRef.current.setText(phrases[counter]).then(() => {
            if (counter === 0) {
              onAnimationEnd?.();
            }
            setTimeout(next, 2000);
          });
          counter = (counter + 1) % phrases.length;
        }
      };

      next();
    }
  }, [mounted, reduceMotion, onAnimationEnd]);

  return (
    <h1 
      ref={elementRef}
      className="text-5xl text-center sm:text-6xl md:text-8xl font-black tracking-wider justify-center font-code whitespace-nowrap"
    >
    </h1>
  );
};


const RainingLetters: React.FC = () => {
  const isMobile = useIsMobile();
  const [reduceMotion, setReduceMotion] = useState(false);
  const [characters, setCharacters] = useState<Character[]>([])
  const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set())

  // Animation sequencing state
  const [titleFinished, setTitleFinished] = useState(false);
  const [showSubheading, setShowSubheading] = useState(false);
  const [showCta, setShowCta] = useState(false);
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReduced = mediaQuery.matches;
    setReduceMotion(isReduced);

    // Instantly show everything if motion is reduced
    if (isReduced) {
        setTitleFinished(true);
        setShowSubheading(true);
        setShowCta(true);
        setShowNav(true);
    }

    const listener = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches);
      if (event.matches) {
        setTitleFinished(true);
        setShowSubheading(true);
        setShowCta(true);
        setShowNav(true);
      }
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // The sequencing logic for non-reduced motion
  useEffect(() => {
    if (reduceMotion || !titleFinished) return;

    const subheadingTimer = setTimeout(() => setShowSubheading(true), 300);
    const ctaTimer = setTimeout(() => setShowCta(true), 500); // 300 + 200
    const navTimer = setTimeout(() => setShowNav(true), 700); // 500 + 200

    return () => {
        clearTimeout(subheadingTimer);
        clearTimeout(ctaTimer);
        clearTimeout(navTimer);
    };
  }, [titleFinished, reduceMotion]);

  const createCharacters = useCallback(() => {
    if (reduceMotion) return [];
    
    const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
    const charCount = isMobile ? 100 : 300
    const newCharacters: Character[] = []

    for (let i = 0; i < charCount; i++) {
      newCharacters.push({
        char: allChars[Math.floor(Math.random() * allChars.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: 0.1 + Math.random() * 0.3,
      })
    }

    return newCharacters
  }, [isMobile, reduceMotion])

  useEffect(() => {
    setCharacters(createCharacters())
  }, [createCharacters])

  useEffect(() => {
    if (reduceMotion) return;

    const updateActiveIndices = () => {
      const newActiveIndices = new Set<number>()
      const numActive = Math.floor(Math.random() * 3) + 3
      for (let i = 0; i < numActive; i++) {
        newActiveIndices.add(Math.floor(Math.random() * characters.length))
      }
      setActiveIndices(newActiveIndices)
    }

    const flickerInterval = setInterval(updateActiveIndices, 50)
    return () => clearInterval(flickerInterval)
  }, [characters.length, reduceMotion])

  useEffect(() => {
    if (reduceMotion) return;
    let animationFrameId: number

    const updatePositions = () => {
      setCharacters(prevChars => 
        prevChars.map(char => ({
          ...char,
          y: char.y + char.speed,
          ...(char.y >= 100 && {
            y: -5,
            x: Math.random() * 100,
            char: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"[
              Math.floor(Math.random() * "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?".length)
            ],
          }),
        }))
      )
      animationFrameId = requestAnimationFrame(updatePositions)
    }

    animationFrameId = requestAnimationFrame(updatePositions)
    return () => cancelAnimationFrame(animationFrameId)
  }, [reduceMotion])

  return (
    <div className="relative w-full min-h-screen bg-background overflow-hidden">
      <Navbar showCta={showCta} showNav={showNav} />
      
      {/* Title */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center w-[90%]">
        <ScrambledTitle 
          reduceMotion={reduceMotion}
          onAnimationEnd={() => setTitleFinished(true)} 
        />
        <p className={cn(
          "text-primary text-base md:text-lg mt-4 text-center animate-pulse transition-opacity duration-500 ease-out",
          showSubheading ? "opacity-100" : "opacity-0"
        )}>
          We engineer high-performance web experiences.
        </p>
      </div>

      {/* Raining Characters */}
      {!reduceMotion && characters.map((char, index) => (
        <span
          key={index}
          className={`absolute text-xs transition-colors duration-100 ${
            activeIndices.has(index)
              ? "text-primary text-base scale-125 z-10 font-bold animate-pulse"
              : "text-muted-foreground font-light"
          }`}
          style={{
            left: `${char.x}%`,
            top: `${char.y}%`,
            transform: `translate(-50%, -50%) ${activeIndices.has(index) ? 'scale(1.25)' : 'scale(1)'}`,
            textShadow: activeIndices.has(index) 
              ? '0 0 8px rgba(255,255,255,0.8), 0 0 12px rgba(255,255,255,0.4)' 
              : 'none',
            opacity: activeIndices.has(index) ? 1 : 0.4,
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
