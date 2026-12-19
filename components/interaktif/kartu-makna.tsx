"use client";

import { AnimatePresence, motion } from "motion/react";
import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { KartuTilt } from "./kartu-tilt";

const kartu = [
  {
    kata: "hati",
    kalimat: "“Dalam hatinya ia berjanji …”",
    denotatif: "organ tubuh di rongga perut",
    konotatif: "batin atau perasaan",
  },
  {
    kata: "berat hati",
    kalimat: "“Dengan berat hati, Anglingdarma mengizinkan …”",
    denotatif: "arti tiap kata: berat (bobotnya besar) dan hati (organ tubuh)",
    konotatif: "enggan atau tidak rela (ungkapan)",
  },
  {
    kata: "Ibu Negara",
    kalimat: "Anglingdarma menyebutnya “Ibu Negara”.",
    denotatif: "istri pemimpin negara",
    konotatif: "sebutan kehormatan bagi istri yang setia (makna dalam cerita)",
  },
];

function KartuBalik({ k }: { k: (typeof kartu)[number] }) {
  const [balik, setBalik] = useState(false);
  return (
    <li>
      <KartuTilt className="rounded-3xl" kuat={6}>
        <div className="[perspective:1000px]">
          <motion.button
            type="button"
            onClick={() => setBalik((b) => !b)}
            aria-pressed={balik}
            className="relative block h-64 w-full text-left [transform-style:preserve-3d]"
            animate={{ rotateY: balik ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          >
            <span className="kaca-tipis absolute inset-0 flex flex-col rounded-3xl p-5 [backface-visibility:hidden]">
              <span className="label-kecil text-sungai">Makna denotatif</span>
              <span className="mt-2 font-serif text-3xl">{k.kata}</span>
              <span className="mt-1 text-[15px] italic text-redup">{k.kalimat}</span>
              <span className="mt-auto">{k.denotatif}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-emas">
                <RefreshCw className="size-4" aria-hidden="true" /> Balik kartu
              </span>
            </span>
            <span className="absolute inset-0 flex flex-col rounded-3xl bg-gradient-to-br from-[#2f6fd6] via-[#4b4fc9] to-[#7b3fc0] p-5 text-white shadow-[0_0_50px_-12px_rgb(108_184_255/0.8)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <span className="label-kecil text-white/80">Makna konotatif dalam cerita</span>
              <span className="mt-2 font-serif text-3xl">{k.kata}</span>
              <span className="mt-auto text-lg font-semibold">{k.konotatif}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-white/85">
                <RefreshCw className="size-4" aria-hidden="true" /> Balik lagi
              </span>
            </span>
            <span className="sr-only" aria-live="polite">
              {balik ? `Makna konotatif: ${k.konotatif}` : ""}
            </span>
          </motion.button>
        </div>
      </KartuTilt>
    </li>
  );
}

/* Kata Bojonegara terbelah menjadi bojo dan negara. */
function Bojonegara() {
  const [belah, setBelah] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-3xl border border-kabut/12 bg-gradient-to-b from-kabut/6 to-transparent p-6">
      <p className="label-kecil text-redup">Kata istimewa dalam legenda</p>
      <button
        type="button"
        onClick={() => setBelah((b) => !b)}
        aria-pressed={belah}
        className="mt-3 flex w-full flex-wrap items-end justify-center gap-x-1 gap-y-4 rounded-2xl py-6"
      >
        <span className="sr-only">{belah ? "Satukan kata Bojonegara" : "Belah kata Bojonegara"}</span>
        {(
          [
            { kata: "Bojo", arti: "pasangan hidup (Jawa)", warna: "text-jati", pil: "bg-jati", arah: -1 },
            { kata: "negara", arti: "wilayah atau kerajaan", warna: "text-sungai", pil: "bg-sungai", arah: 1 },
          ] as const
        ).map((b) => (
          <motion.span
            key={b.kata}
            aria-hidden="true"
            animate={{ x: belah ? b.arah * 16 : 0, rotate: belah ? b.arah * 4 : 0, y: belah ? -4 : 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 15 }}
            className="flex flex-col items-center"
          >
            <span className={`font-serif text-[clamp(2.6rem,10vw,4.5rem)] leading-none ${b.warna} drop-shadow-[0_0_24px_currentColor]`}>
              {b.kata}
            </span>
            <AnimatePresence>
              {belah ? (
                <motion.span
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-3 rounded-full px-3 py-1 text-sm font-bold text-malam ${b.pil}`}
                >
                  {b.arti}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </motion.span>
        ))}
      </button>
      <div aria-live="polite" className="mt-2 text-center">
        {belah ? (
          <p>
            Makna lugas: <strong>pasangan hidup negara</strong>. Makna dalam cerita:{" "}
            <strong className="text-emas">kekasih yang setia</strong>, sebutan kehormatan dari Anglingdarma untuk Dewi
            Setyowati. Menurut legenda, dari sebutan inilah nama Bojonegoro dikenal.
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
    <div className="space-y-6">
      <p>
        Ketuk kartu untuk membaliknya. Sisi depan berisi makna denotatif, sisi belakang berisi makna konotatif dalam
        legenda.
      </p>
      <ul className="grid gap-4 sm:grid-cols-3">
        {kartu.map((k) => (
          <KartuBalik key={k.kata} k={k} />
        ))}
      </ul>
      <Bojonegara />
    </div>
  );
}
