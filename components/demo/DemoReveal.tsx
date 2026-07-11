"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type DemoRevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export function DemoReveal({ children, delay = 0, className, ...props }: DemoRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -72px" }}
      transition={{ duration: 0.58, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
