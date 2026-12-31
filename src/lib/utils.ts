import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// must match the prefix in tailwind.config.js, or conflicting classes are not merged
const twMerge = extendTailwindMerge({ prefix: "tw-" });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
