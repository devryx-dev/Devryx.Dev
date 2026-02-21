"use client"

import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";

export function GlassButton({ className, children, variant, ...props }: ButtonProps) {
  return (
    <Button
      className={cn(
        "relative overflow-hidden rounded-lg border backdrop-blur-lg transition-all duration-300 group",
        variant === "outline"
          ? "border-primary/30 bg-white/5 text-foreground hover:bg-white/10"
          : "border-primary/50 bg-primary/20 text-primary-foreground hover:bg-primary/30",
        className
      )}
      {...props}
    >
      {/* Outer Glow Effect */}
      <span className="absolute -inset-0.5 rounded-lg bg-gradient-to-t from-primary/30 to-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
      
      {/* Sliding Glint Animation */}
      <span className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(110deg,transparent_30%,hsl(var(--primary)/0.4)_50%,transparent_70%)] opacity-20 transition-all duration-700 ease-in-out transform -translate-x-full group-hover:translate-x-full group-hover:opacity-100"></span>
      
      <span className="relative">{children}</span>
    </Button>
  );
}
