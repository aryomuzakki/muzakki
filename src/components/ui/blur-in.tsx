"use client";

import { motion, useReducedMotion } from "framer-motion";

const variants = {
  hidden: { filter: "blur(10px)", opacity: 0 },
  visible: { filter: "blur(0px)", opacity: 1 },
};

interface BlurInProps {
  word: string;
  className?: string;
  duration?: number;
}

const BlurIn = ({ word, className, duration = 1 }: BlurInProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      initial="hidden"
      animate="visible"
      transition={{ duration: reduceMotion ? 0 : duration }}
      variants={variants}
      className={className}
    >
      {word}
    </motion.span>
  );
};

export default BlurIn;
