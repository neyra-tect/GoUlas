"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { daftarSubbab, warnaKelas } from "@/lib/subbab";
import { cn } from "@/lib/cn";

const tujuan = [
  {
    huruf: "A",
    judul: "Mengenal Karya Fiksi",
    tp: [{ no: 1, teks: "Siswa menjelaskan pengertian, ciri, dan jenis karya fiksi, termasuk legenda.", cp: "Pengantar." }],
  },
  {
    huruf: "B",
    judul: "Menemukan Unsur Karya Fiksi",
    tp: [
      {
        no: 2,
        teks: "Siswa mengidentifikasi unsur intrinsik karya fiksi sastra lokal Bojonegoro.",
        cp: "Prasyarat bahan resensi.",
      },
    ],
  },
  {
    huruf: "C",
    judul: "Melakukan Penilaian terhadap Karya Fiksi",
    tp: [
      { no: 3, teks: "Siswa menyampaikan pendapat terhadap cerita disertai alasan.", cp: "CP bagian 1: gagasan atau pandangan." },
      {
        no: 4,
        teks: "Siswa menilai kelebihan dan kekurangan cerita secara logis dan kritis dengan bukti dari teks.",
        cp: "CP bagian 1: logis dan kritis.",
      },
    ],
  },
  {
    huruf: "D",
    judul: "Membandingkan Kata Denotasi dan Konotasi",
    tp: [
      {
        no: 5,
        teks: "Siswa membandingkan dan menggunakan kosakata denotatif, konotatif, dan kiasan dalam karya fiksi dan tulisannya.",
        cp: "CP bagian 3: kosakata denotatif, konotatif, kiasan.",
      },
    ],
  },
  {
    huruf: "E",
    judul: "Mengenal Langkah-Langkah Penulisan Resensi",
    tp: [
      { no: 6, teks: "Siswa menyusun resensi (ulasan) karya fiksi sastra lokal secara utuh.", cp: "CP bagian 1 dan 3." },
      { no: 7, teks: "Siswa merevisi resensinya dengan checklist.", cp: "CP bagian 1: menulis logis dan kritis." },
    ],
  },
];

export function TujuanTab() {
  const [pilih, setPilih] = useState(0);
  const t = tujuan[pilih];

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Tujuan per subbab" className="flex flex-wrap gap-2">
        {tujuan.map((x, i) => (
          <button
            key={x.huruf}
            id={`tab-${x.huruf}`}
            role="tab"
            type="button"
            aria-selected={pilih === i}
            aria-controls="panel-tujuan"
            tabIndex={pilih === i ? 0 : -1}
            onClick={() => setPilih(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const n = (i + (e.key === "ArrowRight" ? 1 : tujuan.length - 1)) % tujuan.length;
                setPilih(n);
                document.getElementById(`tab-${tujuan[n].huruf}`)?.focus();
              }
            }}
            className={cn(
              "relative isolate flex size-16 items-center justify-center rounded-full border transition-colors",
              pilih === i ? "border-transparent text-malam" : "border-white/15 text-redup hover:border-white/35 hover:text-krem",
            )}
          >
            {pilih === i ? (
              <motion.span
                layoutId="lentera-aktif"
                className={cn("absolute inset-0 -z-10 rounded-full", warnaKelas[daftarSubbab[i].warna].isi, warnaKelas[daftarSubbab[i].warna].cahaya)}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            ) : null}
            <span className="relative font-serif text-2xl">{x.huruf}</span>
            <span className="sr-only">Subbab {x.huruf}</span>
          </button>
        ))}
      </div>

      <div id="panel-tujuan" role="tabpanel" aria-labelledby={`tab-${t.huruf}`} className="min-h-48">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={t.huruf}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="kaca-tipis rounded-3xl p-6"
          >
            <p className={cn("label-kecil", warnaKelas[daftarSubbab[pilih].warna].teks)}>Subbab {t.huruf}</p>
            <h3 className="mt-2 font-serif text-2xl">{t.judul}</h3>
            <ol className="mt-5 space-y-4">
              {t.tp.map((p) => (
                <li key={p.no} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emas to-api font-bold text-malam">
                    {p.no}
                  </span>
                  <span>
                    <span className="block font-semibold">{p.teks}</span>
                    <span className="block text-[15px] text-redup">{p.cp}</span>
                  </span>
                </li>
              ))}
            </ol>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
