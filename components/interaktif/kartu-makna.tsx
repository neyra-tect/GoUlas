"use client";

import { AnimatePresence, motion } from "motion/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const kartu = [
  {
    kata: "hati",
    kalimat: "“Dalam hatinya ia berjanji …”",
    denotatif: "bagian tubuh di rongga perut",
    konotatif: "di dalam batin, pikiran, dan perasaannya",
  },
  {
    kata: "berat hati",
    kalimat: "“Dengan berat hati, Anglingdarma mengizinkan …”",
    denotatif: "berat: bobotnya besar; hati: bagian tubuh",
    konotatif: "enggan atau terpaksa",
  },
  {
    kata: "Ibu Negara",
    kalimat: "Anglingdarma menyebutnya “Ibu Negara”.",
    denotatif: "istri kepala negara",
    konotatif: "perempuan setia yang dihormati karena kesetiaannya",
  },
];

function KartuBalik({ k }: { k: (typeof kartu)[number] }) {
  const [balik, setBalik] = useState(false);
  return (
    <li className="[perspective:900px]">
      <motion.button
        type="button"
        onClick={() => setBalik((b) => !b)}
        aria-pressed={balik}
        className="relative block h-56 w-full text-left [transform-style:preserve-3d]"
        animate={{ rotateY: balik ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <span className="stiker absolute inset-0 flex flex-col rounded-2xl bg-white p-4 [backface-visibility:hidden]">
          <span className="text-xs font-bold uppercase tracking-wider text-sungai">Makna denotatif</span>
          <span className="mt-1 text-2xl font-extrabold">{k.kata}</span>
          <span className="mt-1 text-[15px] italic text-redup">{k.kalimat}</span>
          <span className="mt-auto">{k.denotatif}</span>
          <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-aksen">
            <RefreshCw className="size-4" aria-hidden="true" /> Balik kartu
          </span>
        </span>
        <span className="stiker absolute inset-0 flex flex-col rounded-2xl bg-sungai p-4 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="text-xs font-bold uppercase tracking-wider">Makna konotatif dalam cerita</span>
          <span className="mt-1 text-2xl font-extrabold">{k.kata}</span>
          <span className="mt-auto text-lg font-semibold">{k.konotatif}</span>
          <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold">
            <RefreshCw className="size-4" aria-hidden="true" /> Balik lagi
          </span>
        </span>
        <span className="sr-only" aria-live="polite">
          {balik ? `Makna konotatif: ${k.konotatif}` : ""}
        </span>
      </motion.button>
    </li>
  );
}

/* Kata Bojonegara terbelah menjadi bojo dan negara. */
function Bojonegara() {
  const [belah, setBelah] = useState(false);
  return (
    <div className="rounded-2xl border-2 border-kayu bg-pasir-tua p-5">
      <p className="text-sm font-bold uppercase tracking-wider text-redup">Kata istimewa dalam legenda</p>
      <button
        type="button"
        onClick={() => setBelah((b) => !b)}
        aria-pressed={belah}
        className="mt-3 flex w-full flex-wrap items-end justify-center gap-x-1 gap-y-4 rounded-2xl py-4"
      >
        <span className="sr-only">{belah ? "Satukan kata Bojonegara" : "Belah kata Bojonegara"}</span>
        <motion.span
          aria-hidden="true"
          animate={{ x: belah ? -12 : 0, rotate: belah ? -4 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="flex flex-col items-center"
        >
          <span className="text-[clamp(2.25rem,9vw,4rem)] font-extrabold leading-none text-jati">Bojo</span>
          <AnimatePresence>
            {belah ? (
              <motion.span
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 rounded-full bg-jati px-3 py-1 text-sm font-bold text-white"
              >
                pasangan hidup
              </motion.span>
            ) : null}
          </AnimatePresence>
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ x: belah ? 12 : 0, rotate: belah ? 4 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="flex flex-col items-center"
        >
          <span className="text-[clamp(2.25rem,9vw,4rem)] font-extrabold leading-none text-sungai">negara</span>
          <AnimatePresence>
            {belah ? (
              <motion.span
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 rounded-full bg-sungai px-3 py-1 text-sm font-bold text-white"
              >
                negara
              </motion.span>
            ) : null}
          </AnimatePresence>
        </motion.span>
      </button>
      <div aria-live="polite" className="mt-2 text-center">
        {belah ? (
          <p>
            Denotatif: <strong>pasangan hidup negara</strong>. Konotatif dalam cerita:{" "}
            <strong className="text-aksen">kekasih yang setia</strong>. Dari sebutan inilah nama Bojonegoro dikenal.
          </p>
        ) : (
          <p className="font-semibold text-redup">Ketuk kata Bojonegara untuk membelahnya.</p>
        )}
      </div>
    </div>
  );
}

export function KartuMakna() {
  return (
    <div className="space-y-5">
      <p>
        Ketuk kartu untuk membaliknya. Sisi depan berisi makna denotatif, sisi belakang berisi makna konotatif dalam
        legenda.
      </p>
      <ul className={cn("grid gap-4 sm:grid-cols-3")}>
        {kartu.map((k) => (
          <KartuBalik key={k.kata} k={k} />
        ))}
      </ul>
      <Bojonegara />
    </div>
  );
}
