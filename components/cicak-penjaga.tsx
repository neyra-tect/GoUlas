"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useLayoutEffect, useState } from "react";
import { Cicak } from "./doodles";
import { cn } from "@/lib/cn";

/* Cicak dari legenda memberi petunjuk singkat. Kalimatnya diambil dari materi. */
export function CicakPenjaga({ pesan, className }: { pesan: string[]; className?: string }) {
  const [buka, setBuka] = useState(false);
  const [ke, setKe] = useState(0);
  const [ketuk, setKetuk] = useState(0);
  const idPesan = useId();

  useLayoutEffect(() => () => setBuka(false), []);

  function tekan() {
    setKetuk((k) => k + 1);
    if (!buka) {
      setBuka(true);
      return;
    }
    setKe((k) => (k + 1) % pesan.length);
  }

  return (
    <div className={cn("flex items-start gap-3", className)}>
      <button
        type="button"
        onClick={tekan}
        aria-expanded={buka}
        aria-controls={idPesan}
        className="stiker group relative inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-white"
      >
        <span className="sr-only">{buka ? "Petunjuk berikutnya dari cicak" : "Minta petunjuk dari cicak"}</span>
        <motion.span
          key={ketuk}
          className="block text-jati"
          initial={{ rotate: ketuk === 0 ? 0 : -14 }}
          animate={{ rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 10 }}
        >
          <Cicak className="h-12 w-8" />
        </motion.span>
      </button>
      <div id={idPesan} aria-live="polite" className="min-w-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          {buka ? (
            <motion.div
              key={ke}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.2 }}
              className="relative rounded-2xl border-2 border-kayu bg-white px-4 py-3"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-jati">Kata cicak</p>
              <p className="mt-1">{pesan[ke]}</p>
              {pesan.length > 1 ? (
                <p className="mt-2 text-sm text-redup">
                  Ketuk cicak lagi untuk petunjuk berikutnya ({ke + 1}/{pesan.length}).
                </p>
              ) : null}
            </motion.div>
          ) : (
            <motion.p
              key="ajak"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-4 font-semibold text-redup"
            >
              Ketuk cicak untuk minta petunjuk.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
