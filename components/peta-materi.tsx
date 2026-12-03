"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { DaunJati } from "./doodles";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { daftarSubbab, warnaKelas } from "@/lib/subbab";
import { cn } from "@/lib/cn";

/* Koordinat dalam viewBox 360 x 760. Perhentian berselang-seling di tepi kiri dan kanan sungai. */
const titik = [
  { x: 92, y: 120 },
  { x: 268, y: 260 },
  { x: 92, y: 400 },
  { x: 268, y: 540 },
  { x: 92, y: 680 },
];
const awal = { x: 140, y: 22 };

const sungai =
  "M150 0C150 60 92 70 92 120S268 200 268 260S92 340 92 400S268 480 268 540S92 620 92 680S170 740 210 760";

export function PetaMateri() {
  const terbaca = useSudahTerbaca();
  const selesai = useGoUlas((s) => s.selesai);

  let terakhir = -1;
  if (terbaca) {
    daftarSubbab.forEach((s, i) => {
      if (selesai[s.id]) terakhir = i;
    });
  }
  const posisi = terakhir >= 0 ? titik[terakhir] : awal;
  const jumlahSelesai = terbaca ? daftarSubbab.filter((s) => selesai[s.id]).length : 0;

  return (
    <div className="space-y-4">
      <p className="text-center font-bold" aria-live="polite">
        {jumlahSelesai === 0
          ? "Perahumu masih di hulu. Mulai dari perhentian A."
          : jumlahSelesai === 5
            ? "Kelima perhentian sudah kamu singgahi. Saatnya menulis!"
            : `${jumlahSelesai} dari 5 perhentian sudah kamu singgahi.`}
      </p>

      <div className="relative mx-auto w-full max-w-md" style={{ aspectRatio: "360 / 760" }}>
        <svg viewBox="0 0 360 760" className="absolute inset-0 size-full" aria-hidden="true">
          <path d={sungai} fill="none" className="stroke-sungai-muda" strokeWidth="46" strokeLinecap="round" />
          <path d={sungai} fill="none" className="stroke-sungai" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
          <path d={sungai} fill="none" className="anim-alir stroke-sungai" strokeWidth="2.5" strokeLinecap="round" />
          {titik.map((t, i) => (
            <circle
              key={i}
              cx={t.x}
              cy={t.y}
              r="15"
              className={cn("stroke-kayu", i <= terakhir ? "fill-jati" : "fill-white")}
              strokeWidth="2.5"
            />
          ))}
          <motion.g
            initial={false}
            animate={{ x: posisi.x - 24, y: posisi.y - 46 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <g transform="scale(0.8)">
              <path className="fill-api stroke-kayu" strokeWidth="2.5" strokeLinejoin="round" d="M30 6L46 24H30Z" />
              <path className="stroke-kayu" strokeWidth="2.5" d="M30 4V26" />
              <path className="fill-pasir stroke-kayu" strokeWidth="2.5" strokeLinejoin="round" d="M5 26H55L46 38H14Z" />
            </g>
          </motion.g>
        </svg>

        <DaunJati className="absolute left-[62%] top-[2%] h-12 w-9 rotate-12 text-jati/40" />
        <DaunJati className="absolute left-[4%] top-[44%] h-10 w-7 -rotate-12 text-jati/40" />
        <DaunJati className="absolute right-[4%] top-[80%] h-12 w-9 rotate-45 text-jati/40" />

        <ol className="absolute inset-0">
          {daftarSubbab.map((s, i) => {
            const t = titik[i];
            const kiri = t.x < 180;
            const sudah = i <= terakhir && terbaca && selesai[s.id];
            return (
              <li
                key={s.id}
                className="absolute w-[62%] -translate-y-1/2"
                style={{
                  top: `${(t.y / 760) * 100}%`,
                  left: kiri ? `${((t.x + 18) / 360) * 100}%` : undefined,
                  right: kiri ? undefined : `${((360 - t.x + 18) / 360) * 100}%`,
                }}
              >
                <Link
                  href={`/materi/${s.id}`}
                  className={cn(
                    "stiker flex min-h-14 items-center gap-3 rounded-2xl bg-white px-3 py-2",
                    !kiri && "flex-row-reverse text-right",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl text-lg font-extrabold",
                      warnaKelas[s.warna].blok,
                      warnaKelas[s.warna].teks,
                    )}
                  >
                    {s.huruf}
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block font-bold">{s.judulPendek}</span>
                    <span className={cn("mt-0.5 flex items-center gap-1 text-sm", !kiri && "justify-end", sudah ? "text-jati" : "text-redup")}>
                      {sudah ? (
                        <>
                          <Check className="size-4" aria-hidden="true" /> Selesai
                        </>
                      ) : (
                        "Belum"
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
