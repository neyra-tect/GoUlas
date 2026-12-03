"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ApiKayangan } from "./doodles";

/* Ketuk api Kayangan Api: api membesar dan menampilkan tujuan GoUlas. */
export function ApiBeranda() {
  const [nyala, setNyala] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.button
        type="button"
        onClick={() => setNyala((n) => !n)}
        aria-pressed={nyala}
        aria-label={nyala ? "Kecilkan api Kayangan Api" : "Ketuk api Kayangan Api"}
        className="rounded-full p-2"
        animate={{ scale: nyala ? 1.18 : 1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
      >
        <ApiKayangan className="h-40 w-32 sm:h-52 sm:w-40" />
      </motion.button>
      <div aria-live="polite" className="min-h-24 w-full max-w-xs text-center">
        <AnimatePresence mode="wait" initial={false}>
          {nyala ? (
            <motion.p
              key="tujuan"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border-2 border-kayu bg-white px-4 py-3 font-semibold text-kayu"
            >
              Seperti api abadi Kayangan Api, mari jaga legenda daerah kita tetap hidup dengan membaca dan mengulasnya.
            </motion.p>
          ) : (
            <motion.p
              key="ajak"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-2 font-bold"
            >
              Ketuk api Kayangan Api
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
