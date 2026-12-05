"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

/**
 * Lightweight GPU-accelerated custom pointer ring for capable desktop browsers.
 * Automatically disabled on touch, reduced-motion, and low-power devices.
 */
export function CustomCursor() {
  const { enableRichEffects } = useMotionCapabilities();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!enableRichEffects) return;

    const handleMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Hide custom cursor over text inputs and WebGL canvases so native cursors remain crisp
      if (target.closest("input, textarea, select, canvas")) {
        setVisible(false);
        return;
      }

      setVisible(true);
      const isInteractive = Boolean(
        target.closest("a, button, [role='button'], [role='tab'], article")
      );
      setInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enableRichEffects, cursorX, cursorY]);

  if (!enableRichEffects || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Outer Damped Violet/Cyan Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: interactive ? 1.55 : 1,
          borderColor: interactive
            ? "rgba(255, 23, 68, 0.8)"
            : "rgba(185, 28, 59, 0.58)",
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border bg-[#B91C3B]/[0.06] will-change-transform"
      />

      {/* Crisp Core Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: interactive ? 0.65 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#FF1744] shadow-[0_0_10px_#FF1744] will-change-transform"
      />
    </div>
  );
}

