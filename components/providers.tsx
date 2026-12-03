"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import { useGoUlas } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  const jeda = useGoUlas((s) => s.jedaAnimasi);

  useEffect(() => {
    useGoUlas.persist.rehydrate();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.gerak = jeda ? "mati" : "hidup";
  }, [jeda]);

  return <MotionConfig reducedMotion={jeda ? "always" : "user"}>{children}</MotionConfig>;
}
