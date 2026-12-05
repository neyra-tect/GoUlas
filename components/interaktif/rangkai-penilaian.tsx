"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { LogoApi } from "../doodles";
import { UmpanBalik } from "./umpan-balik";
import { cn } from "@/lib/cn";

type Peran = "Pendapat" | "Alasan" | "Bukti";
const urutan: Peran[] = ["Pendapat", "Alasan", "Bukti"];

const ronde: { unsur: string; keping: { peran: Peran; teks: string }[] }[] = [
  {
    unsur: "Tokoh",
    keping: [
      { peran: "Bukti", teks: "terbukti dari sebutan raja Malowopati yang bijaksana dan sakti." },
      { peran: "Pendapat", teks: "Menurutku, tokoh Anglingdarma digambarkan dengan jelas," },
      { peran: "Alasan", teks: "karena penulis menyebutkan kedudukan dan sifatnya," },
    ],
  },
  {
    unsur: "Alur",
    keping: [
      { peran: "Alasan", teks: "karena setiap peristiwa menjadi sebab peristiwa berikutnya," },
      {
        peran: "Bukti",
        teks: "terbukti dari percakapan dua cicak yang membuat Anglingdarma tertawa, lalu Setyowati salah paham.",
      },
      { peran: "Pendapat", teks: "Menurutku, alur legenda ini runtut," },
    ],
  },
];

export function RangkaiPenilaian() {
  const [r, setR] = useState(0);
  const [terpasang, setTerpasang] = useState<number[]>([]);
  const soal = ronde[r];
  const lengkap = terpasang.length === 3;
  const tepat = lengkap && terpasang.every((k, i) => soal.keping[k].peran === urutan[i]);

  function pasang(k: number) {
    if (terpasang.includes(k) || lengkap) return;
    setTerpasang((t) => [...t, k]);
  }

  return (
    <div className="space-y-4">
      <p>
        Susun tiga keping bara menjadi satu kalimat penilaian: <strong>Pendapat</strong>, lalu <strong>Alasan</strong>,
        lalu <strong>Bukti</strong>. Ketuk keping sesuai urutannya.
      </p>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih ronde">
        {ronde.map((x, i) => (
          <button
            key={x.unsur}
            type="button"
            aria-pressed={r === i}
            onClick={() => {
              setR(i);
              setTerpasang([]);
            }}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm font-bold transition-all",
              r === i ? "border-api bg-api text-malam" : "border-kabut/15 bg-kabut/4 hover:border-kabut/30",
            )}
          >
            Ronde {i + 1}: {x.unsur}
          </button>
        ))}
      </div>

      <LayoutGroup id={`ronde-${r}`}>
        <div className="kaca-tipis rounded-2xl p-5">
          <p className="label-kecil text-redup">Kalimat penilaianmu</p>
          <ol className="mt-3 space-y-2">
            {urutan.map((peran, i) => {
              const k = terpasang[i];
              return (
                <li key={peran} className="flex min-h-14 flex-col gap-1 sm:flex-row sm:items-stretch sm:gap-2">
                  <span className="flex shrink-0 items-center text-sm font-bold text-api sm:w-24">{i + 1}. {peran}</span>
                  {k === undefined ? (
                    <span className="flex flex-1 items-center rounded-xl border border-dashed border-kabut/20 px-3 text-sm text-redup">
                      Kosong
                    </span>
                  ) : (
                    <motion.span
                      layoutId={`keping-${k}`}
                      className="flex flex-1 items-center rounded-xl border border-api/40 bg-api/12 px-3 py-2"
                    >
                      {soal.keping[k].teks}
                    </motion.span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <ul className="grid gap-2" aria-label="Keping bara yang tersedia">
          {soal.keping.map((kp, k) =>
            terpasang.includes(k) ? null : (
              <li key={kp.teks}>
                <motion.button
                  layoutId={`keping-${k}`}
                  type="button"
                  onClick={() => pasang(k)}
                  className="flex min-h-12 w-full items-center gap-3 rounded-xl bg-gradient-to-r from-[#ff9a4d] to-[#f0582b] px-4 py-2 text-left font-semibold text-[#1d0d03] shadow-[0_10px_30px_-12px_rgb(255_122_47/0.9)] transition-transform hover:-translate-y-0.5"
                >
                  <span aria-hidden="true" className="inline-block size-3 shrink-0 rounded-full bg-emas shadow-[0_0_10px_2px_rgb(255_207_112/0.9)]" />
                  {kp.teks}
                </motion.button>
              </li>
            ),
          )}
        </ul>
      </LayoutGroup>

      <div aria-live="polite" className="space-y-3">
        <AnimatePresence>
          {tepat ? (
            <motion.div
              key="api"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-4 rounded-2xl border border-jati/40 bg-jati/10 p-4"
            >
              <LogoApi className="animate-melayang h-14 w-11 shrink-0 drop-shadow-[0_0_18px_rgb(255_138_61/0.9)]" />
              <p>
                <strong>Tiga bara menyatu menjadi api.</strong> Penilaianmu lengkap: ada pendapat, alasan, dan bukti dari
                teks.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
        {lengkap && !tepat ? (
          <UmpanBalik benar={false}>
            Urutannya harus Pendapat (“Menurutku …”), Alasan (“karena …”), lalu Bukti (“terbukti dari …”).
          </UmpanBalik>
        ) : null}
        {terpasang.length > 0 ? (
          <button
            type="button"
            onClick={() => setTerpasang([])}
            className="tombol tombol-kaca min-h-11 text-sm"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Susun ulang
          </button>
        ) : null}
      </div>
    </div>
  );
}
