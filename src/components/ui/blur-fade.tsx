"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const variants = {
  hidden: { y: 6, opacity: 0, filter: "blur(6px)" },
  visible: { y: -6, opacity: 1, filter: "blur(0px)" },
};

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  /** wait until the element is on screen */
  inView?: boolean;
}

export default function BlurFade({
  children,
  className,
  duration = 0.4,
  delay = 0,
  inView = false,
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isOnScreen = useInView(ref, { once: true, margin: "-50px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={!inView || isOnScreen ? "visible" : "hidden"}
      variants={variants}
      transition={
        reduceMotion ? { duration: 0 } : { delay: 0.04 + delay, duration, ease: "easeOut" }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
