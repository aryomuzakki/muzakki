"use client";

import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const getRandomInt = (max: number) => Math.floor(Math.random() * max);

interface HyperTextProps {
  text: string;
  /** length of the letter scramble in milliseconds */
  duration?: number;
  className?: string;
  wrapperClassName?: string;
}

/** Scrambles its letters on load and on hover. The real text is in the static HTML. */
export default function HyperText({
  text,
  duration = 800,
  className,
  wrapperClassName,
}: HyperTextProps) {
  const [displayText, setDisplayText] = useState(() => text.split(""));
  const [trigger, setTrigger] = useState(false);
  const iterations = useRef(0);

  const triggerAnimation = () => {
    iterations.current = 0;
    setTrigger(true);
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const interval = setInterval(
      () => {
        if (iterations.current < text.length) {
          setDisplayText(letters =>
            letters.map((letter, i) => {
              if (letter === " ") return letter;
              return i <= iterations.current ? text[i] : alphabets[getRandomInt(26)];
            }),
          );
          iterations.current += 0.1;
        } else {
          setTrigger(false);
          clearInterval(interval);
        }
      },
      duration / (text.length * 10),
    );

    return () => clearInterval(interval);
  }, [text, duration, trigger]);

  return (
    <div
      className={cn(
        "tw-flex tw-scale-100 tw-cursor-default tw-overflow-hidden tw-py-2",
        wrapperClassName,
      )}
      onMouseEnter={triggerAnimation}
    >
      {displayText.map((letter, i) => (
        <span
          key={i}
          className={cn("tw-block tw-font-mono", letter === " " && "tw-w-3", className)}
        >
          {letter.toUpperCase()}
        </span>
      ))}
    </div>
  );
}
