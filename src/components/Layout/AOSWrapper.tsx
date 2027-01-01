"use client";

import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

import { prefersReducedMotion } from "@/lib/motion";

const AOSWrapper = () => {
  useEffect(() => {
    AOS.init({ disable: prefersReducedMotion });
  }, []);

  return null;
};

export default AOSWrapper;
