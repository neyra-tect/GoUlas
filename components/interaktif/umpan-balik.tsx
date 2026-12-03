"use client";

import { motion } from "motion/react";
import { CircleCheck, CircleX } from "lucide-react";
import { cn } from "@/lib/cn";

/* Warna tidak pernah menjadi satu-satunya penanda: selalu ada ikon dan kata. */
export function UmpanBalik({ benar, children }: { benar: boolean; children: React.ReactNode }) {
  const Ikon = benar ? CircleCheck : CircleX;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex items-start gap-2 rounded-xl border-2 px-3 py-2 text-[15px]",
        benar ? "border-jati bg-jati-muda" : "border-bata bg-bata-muda",
      )}
    >
      <Ikon className={cn("mt-1 size-5 shrink-0", benar ? "text-jati" : "text-bata")} aria-hidden="true" />
      <p>
        <strong>{benar ? "Tepat. " : "Belum tepat. "}</strong>
        {children}
      </p>
    </motion.div>
  );
}

export function Skor({ benar, total, onUlang }: { benar: number; total: number; onUlang: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-kayu bg-white px-4 py-3">
      <p className="font-bold" aria-live="polite">
        Benar {benar} dari {total}
      </p>
      <button type="button" onClick={onUlang} className="stiker min-h-11 rounded-full bg-white px-4 text-sm font-bold">
        Ulangi
      </button>
    </div>
  );
}
