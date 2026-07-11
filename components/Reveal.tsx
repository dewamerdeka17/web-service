"use client";

import { type HTMLAttributes, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function Reveal({ children, delay = 0, className, style, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      element.style.opacity = "1";
      element.style.transform = "none";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.style.opacity = "1";
        element.style.transform = "translate3d(0, 0, 0) scale(1)";
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -80px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("opacity-0 transition-[opacity,transform] duration-700 ease-out will-change-transform", className)}
      style={{
        transform: "translate3d(0, 28px, 0) scale(0.98)",
        transitionDelay: `${delay}s`,
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
}
