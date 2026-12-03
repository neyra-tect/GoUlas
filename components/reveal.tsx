"use client";

import { motion } from "motion/react";

/* Elemen muncul saat digulir. Saat gerak dikurangi, hanya memudar. */
export function Reveal({
  children,
  className,
  jeda = 0,
}: {
  children: React.ReactNode;
  className?: string;
  jeda?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: jeda }}
    >
      {children}
    </motion.div>
  );
}
