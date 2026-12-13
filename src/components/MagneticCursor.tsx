"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticCursor() {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-stiffness spring for immediate, responsive tracking
  const springConfig = { damping: 28, stiffness: 520, mass: 0.3 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("a, button, [data-cursor='expand']")
      ) {
        setHoveringInteractive(true);
      } else {
        setHoveringInteractive(false);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: hoveringInteractive ? 44 : 20,
        height: hoveringInteractive ? 44 : 20,
        borderColor: hoveringInteractive
          ? "rgba(6, 182, 212, 0.85)"
          : "rgba(2, 132, 199, 0.45)",
        backgroundColor: hoveringInteractive
          ? "rgba(6, 182, 212, 0.08)"
          : "transparent",
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden rounded-full border-[1.5px] md:block"
    />
  );
}
