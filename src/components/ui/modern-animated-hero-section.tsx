
"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"
import { ChevronDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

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

class RainingLettersAnimation {
  container: HTMLElement;
  chars: string;
  characters: Character[];
  charElements: HTMLSpanElement[];
  animationFrameId: number;
  lastFlickerTime: number;
  flickerInterval: number;
  isMobile: boolean;

  constructor(container: HTMLElement, isMobile: boolean) {
    this.container = container;
    this.isMobile = isMobile;
    this.chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    this.characters = [];
    this.charElements = [];
    this.animationFrameId = 0;
    this.lastFlickerTime = 0;
    this.flickerInterval = 100;
    this.update = this.update.bind(this);
  }

  createCharacters() {
    const charCount = this.isMobile ? 100 : 300;
    for (let i = 0; i < charCount; i++) {
      const charData: Character = {
        char: this.chars[Math.floor(Math.random() * this.chars.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        speed: 0.1 + Math.random() * 0.3,
      };
      this.characters.push(charData);

      const el = document.createElement('span');
      el.textContent = charData.char;
      el.className = "absolute text-xs transition-colors duration-100 text-muted-foreground font-light";
      el.style.left = `${charData.x}%`;
      el.style.top = `${charData.y}%`;
      el.style.willChange = 'transform, top';
      el.style.fontSize = '1.8rem';
      el.style.opacity = '0.4';
      el.style.transform = 'translate(-50%, -50%) scale(1)';
      el.style.textShadow = 'none';

      this.container.appendChild(el);
      this.charElements.push(el);
    }
  }

  update(timestamp: number) {
    if (!this.lastFlickerTime) this.lastFlickerTime = timestamp;

    const shouldFlicker = timestamp - this.lastFlickerTime > this.flickerInterval;
    if (shouldFlicker) {
      this.lastFlickerTime = timestamp;
      
      this.charElements.forEach(el => {
         if (el.classList.contains('text-primary')) {
            el.className = 'absolute text-xs transition-colors duration-100 text-muted-foreground font-light';
            el.style.opacity = '0.4';
            el.style.transform = 'translate(-50%, -50%) scale(1)';
            el.style.textShadow = 'none';
         }
      });

      const numActive = Math.floor(Math.random() * 3) + 3;
      for (let i = 0; i < numActive; i++) {
        const index = Math.floor(Math.random() * this.charElements.length);
        const el = this.charElements[index];
        if (el) {
            el.className = 'absolute text-base transition-colors duration-100 scale-125 z-10 font-bold animate-pulse text-primary';
            el.style.opacity = '1';
            el.style.transform = 'translate(-50%, -50%) scale(1.25)';
            el.style.textShadow = '0 0 8px rgba(255,255,255,0.8), 0 0 12px rgba(255,255,255,0.4)';
        }
      }
    }

    this.characters.forEach((char, index) => {
      char.y += char.speed;
      if (char.y >= 100) {
        char.y = -5;
        char.x = Math.random() * 100;
        char.char = this.chars[Math.floor(Math.random() * this.chars.length)];
        this.charElements[index].textContent = char.char;
        this.charElements[index].style.left = `${char.x}%`;
      }
      
      this.charElements[index].style.top = `${char.y}%`;
    });

    this.animationFrameId = requestAnimationFrame(this.update);
  }

  start() {
    this.stop();
    this.createCharacters();
    this.animationFrameId = requestAnimationFrame(this.update);
  }

  stop() {
    cancelAnimationFrame(this.animationFrameId);
    if (this.container) {
      this.container.innerHTML = '';
      this.characters = [];
      this.charElements = [];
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
                        setTimeout(next, 8000); // Increased duration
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


const RainingLetters: React.FC<{ onScrollDown?: () => void }> = ({ onScrollDown }) => {
  const isMobile = useIsMobile();
  const rainingLettersContainerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (rainingLettersContainerRef.current && isMobile !== undefined) {
      const animation = new RainingLettersAnimation(rainingLettersContainerRef.current, isMobile);
      animation.start();

      return () => {
        animation.stop();
      };
    }
  }, [isMobile]);


  return (
    <div className="relative w-full min-h-screen bg-background overflow-hidden">
      {/* Title */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <ScrambledTitle />
        <p className="text-primary text-lg mt-4 text-center animate-pulse">
          We engineer high-performance web experiences.
        </p>
      </div>

      {/* Raining Characters Container */}
      <div ref={rainingLettersContainerRef} className="absolute inset-0 z-0" />

      {/* Scroll Down Button */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <p className="text-xs text-foreground/50 mb-2 uppercase tracking-widest">Scroll Down</p>
        <button onClick={onScrollDown} aria-label="Scroll to next section" className="focus:outline-none">
          <ChevronDown className="w-10 h-10 text-foreground/50 animate-bounce transition-colors hover:text-primary" />
        </button>
      </div>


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
