"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

/* Kartu yang miring mengikuti penunjuk dan memantulkan kilau, memberi kesan benda 3D. Hanya untuk mouse. */
export function KartuTilt({
  children,
  className,
  kuat = 8,
}: {
  children: React.ReactNode;
  className?: string;
  kuat?: number;
}) {
  const kurang = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const kx = useMotionValue(50);
  const ky = useMotionValue(50);
  const kilau = useMotionTemplate`radial-gradient(420px circle at ${kx}% ${ky}%, rgb(255 255 255 / 0.1), transparent 45%)`;

  return (
    <motion.div
      className={cn("relative [transform-style:preserve-3d]", className)}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (kurang || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * kuat * 2);
        rx.set(-(py - 0.5) * kuat * 2);
        kx.set(px * 100);
        ky.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: kilau }}
      />
    </motion.div>
  );
}
