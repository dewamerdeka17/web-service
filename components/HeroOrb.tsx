"use client";

import { motion, useReducedMotion } from "framer-motion";

const orbitItems = ["SEO", "CTA", "Mobile", "Cepat"];

export function HeroOrb() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl sm:rounded-[2rem]">
      <motion.div
        aria-hidden="true"
        className="absolute right-4 top-6 h-40 w-40 rounded-full bg-gradient-to-br from-accent-blue/30 via-accent-violet/20 to-accent-emerald/20 blur-xl sm:right-10 sm:top-10 sm:h-56 sm:w-56"
        animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], rotate: [0, 14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-8 top-10 h-32 w-32 rounded-full border border-white/15 bg-glass shadow-glow backdrop-blur-xl sm:right-16 sm:top-16 sm:h-44 sm:w-44"
        style={{ transformStyle: "preserve-3d" }}
        animate={reduceMotion ? undefined : { rotateX: [0, 10, 0], rotateY: [0, -18, 0], y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-4 rounded-full border border-glass-border bg-gradient-to-br from-white/12 to-transparent" />
        <div className="absolute inset-10 rounded-full bg-accent-blue/30 blur-md" />
      </motion.div>
      {orbitItems.map((item, index) => (
        <motion.span
          key={item}
          className="absolute right-2 top-8 hidden rounded-full border border-glass-border bg-surface/70 px-3 py-1 text-xs font-extrabold text-accent-blue shadow-soft backdrop-blur sm:block"
          style={{ transformOrigin: "-86px 86px" }}
          animate={
            reduceMotion
              ? undefined
              : {
                  rotate: [index * 90, index * 90 + 360],
                  x: Math.cos((index * Math.PI) / 2) * 18,
                  y: Math.sin((index * Math.PI) / 2) * 18
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        >
          {item}
        </motion.span>
      ))}
    </div>
  );
}
