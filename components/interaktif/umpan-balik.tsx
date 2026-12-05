"use client";

import { motion } from "motion/react";
import { CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { cn } from "@/lib/cn";

/* Warna tidak pernah menjadi satu-satunya penanda: selalu ada ikon dan kata. */
export function UmpanBalik({ benar, children }: { benar: boolean; children: React.ReactNode }) {
  const Ikon = benar ? CircleCheck : CircleX;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "flex items-start gap-2 rounded-xl border px-3 py-2 text-[15px]",
        benar ? "border-jati/40 bg-jati/10" : "border-bata/40 bg-bata/10",
      )}
    >
      <Ikon className={cn("mt-1 size-5 shrink-0", benar ? "text-jati" : "text-bata")} aria-hidden="true" />
      <p>
        <strong className={benar ? "text-jati" : "text-bata"}>{benar ? "Tepat. " : "Belum tepat. "}</strong>
        {children}
      </p>
    </motion.div>
  );
}

export function Skor({ benar, total, onUlang }: { benar: number; total: number; onUlang: () => void }) {
  return (
    <div className="kaca-tipis flex flex-wrap items-center gap-4 rounded-2xl px-5 py-4">
      <div className="min-w-40 flex-1">
        <p className="font-bold" aria-live="polite">
          Benar {benar} dari {total}
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-kabut/10" aria-hidden="true">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emas to-api"
            initial={false}
            animate={{ width: `${(benar / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
          />
        </div>
      </div>
      <button type="button" onClick={onUlang} className="tombol tombol-kaca min-h-11 text-sm">
        <RotateCcw className="size-4" aria-hidden="true" />
        Ulangi
      </button>
    </div>
  );
}
