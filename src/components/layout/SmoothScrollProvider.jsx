"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Adds the same inertial wheel and anchor scrolling used by the reference site. */
export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      stopInertiaOnNavigate: true,
    });

    return () => lenis.destroy();
  }, []);

  return children;
}
