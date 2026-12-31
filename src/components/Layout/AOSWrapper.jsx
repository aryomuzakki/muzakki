"use client";

import "aos/dist/aos.css"
import AOS from "aos";
import { useEffect } from "react";

const AOSWrapper = () => {
  useEffect(() => {
    AOS.init({
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    return () => {};
  }, []);

  return <></>;
};

export default AOSWrapper;
