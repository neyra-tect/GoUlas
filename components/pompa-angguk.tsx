"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/* Pompa angguk minyak, ciri Bojonegoro masa kini. Mengangguk dua kali saat terlihat. */
export function PompaAngguk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 92" className={cn("overflow-visible", className)} aria-hidden="true">
      <g className="doodle">
        <path d="M8 88H112" />
        <path d="M48 88L60 42L72 88M53 70H67" />
        <path d="M92 88V68" />
        <circle cx="92" cy="62" r="7" />
      </g>
      <motion.g
        style={{ originX: "60px", originY: "42px" }}
        initial={{ rotate: 0 }}
        whileInView={{ rotate: [0, 9, -6, 9, 0] }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 2.4, ease: "easeInOut" }}
      >
        <g className="doodle">
          <path d="M22 42H100" />
          <path d="M22 34C12 34 10 50 16 56L22 50Z" />
          <rect x="94" y="36" width="14" height="12" rx="2" />
          <path d="M18 56V80" />
        </g>
        <circle cx="60" cy="42" r="3.5" className="fill-current" />
      </motion.g>
    </svg>
  );
}
