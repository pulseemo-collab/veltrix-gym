"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

export default function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const initial =
    direction === "up"
      ? { opacity: 0, y: 32, scale: 0.97 }
      : direction === "left"
      ? { opacity: 0, x: -20 }
      : { opacity: 0 };

  const animate = inView
    ? direction === "up"
      ? { opacity: 1, y: 0, scale: 1 }
      : direction === "left"
      ? { opacity: 1, x: 0 }
      : { opacity: 1 }
    : {};

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
