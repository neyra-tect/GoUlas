"use client";

import { AnimatePresence, motion } from "motion/react";
import { Flame } from "lucide-react";
import { useDunia } from "@/lib/dunia";
import { cn } from "@/lib/cn";

/*
 * Tombol pendamping api abadi di dunia 3D. Api juga bisa diketuk langsung di layar;
 * tombol ini memastikan interaksinya bisa dipakai lewat keyboard dan pembaca layar.
 */
export function ApiBeranda() {
  const besar = useDunia((s) => s.apiBesar);
  const aturApi = useDunia((s) => s.aturApi);
  const siap = useDunia((s) => s.siap);

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => aturApi(!besar)}
        aria-pressed={besar}
        className={cn(
          "group inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 text-sm font-semibold transition-colors",
          besar ? "border-api/60 bg-api/15 text-emas" : "border-kabut/15 text-krem/85 hover:border-kabut/30",
        )}
      >
        <span className="relative flex size-5 items-center justify-center">
          {!besar ? <span aria-hidden="true" className="animate-denyut absolute inset-0 rounded-full bg-api/40" /> : null}
          <Flame className="relative size-4 text-api" aria-hidden="true" />
        </span>
        {besar ? "Kecilkan api abadi" : siap ? "Ketuk api abadi Kayangan Api" : "Nyalakan api abadi"}
      </button>
      <div aria-live="polite" className="min-h-0">
        <AnimatePresence initial={false}>
          {besar ? (
            <motion.p
              initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 4 }}
              className="max-w-md rounded-2xl border border-api/30 bg-malam/92 px-4 py-3 text-krem"
            >
              Seperti api abadi Kayangan Api, mari jaga legenda daerah kita tetap hidup dengan membaca dan mengulasnya.
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
