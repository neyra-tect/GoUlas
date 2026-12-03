"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Map as IkonPeta } from "lucide-react";
import { useState } from "react";
import { DaunJati } from "./doodles";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import type { Subbab } from "@/lib/subbab";

const daun = [
  { x: "8%", r: 200, d: 0 },
  { x: "22%", r: -160, d: 0.15 },
  { x: "37%", r: 240, d: 0.05 },
  { x: "51%", r: -220, d: 0.25 },
  { x: "64%", r: 180, d: 0.1 },
  { x: "78%", r: -200, d: 0.3 },
  { x: "90%", r: 260, d: 0.2 },
];

export function TandaiSelesai({ subbab, sesudah }: { subbab: Subbab; sesudah: Subbab | null }) {
  const terbaca = useSudahTerbaca();
  const selesai = useGoUlas((s) => s.selesai[subbab.id] ?? false);
  const tandai = useGoUlas((s) => s.tandaiSelesai);
  const [gugur, setGugur] = useState(0);

  const sudah = terbaca && selesai;

  function tekan() {
    tandai(subbab.id);
    setGugur((g) => g + 1);
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-kayu bg-jati-muda p-6 sm:p-8">
      <AnimatePresence>
        {gugur > 0
          ? daun.map((d, i) => (
              <motion.span
                key={`${gugur}-${i}`}
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 text-jati"
                style={{ left: d.x }}
                initial={{ y: 0, rotate: 0, opacity: 1 }}
                animate={{ y: 340, rotate: d.r, opacity: [1, 1, 0] }}
                transition={{ duration: 1.5, delay: d.d, ease: "easeIn" }}
              >
                <DaunJati className="h-10 w-7" />
              </motion.span>
            ))
          : null}
      </AnimatePresence>

      <div className="relative">
        <h2 className="text-2xl font-extrabold">Sudah selesai belajar Subbab {subbab.huruf}?</h2>
        <p className="mt-2 max-w-xl">
          Tandai selesai setelah membaca materi dan mengerjakan latihan. Progres disimpan di HP atau laptop ini saja.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={tekan}
            disabled={sudah && gugur > 0}
            className="stiker inline-flex min-h-12 items-center gap-2 rounded-full bg-api px-6 font-extrabold disabled:cursor-default"
          >
            <Check className="size-5" aria-hidden="true" />
            {sudah ? `Subbab ${subbab.huruf} Selesai` : `Tandai Subbab ${subbab.huruf} Selesai`}
          </button>
          <Link
            href="/materi"
            className="stiker inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-bold"
          >
            <IkonPeta className="size-5" aria-hidden="true" />
            Kembali ke Peta Materi
          </Link>
        </div>

        <p aria-live="polite" className="mt-4 min-h-7 font-semibold text-jati">
          {sudah ? "Daun jati berguguran. Perahumu sudah bergeser di peta Bengawan Solo." : ""}
        </p>

        {sudah ? (
          <Link
            href={sesudah ? `/materi/${sesudah.id}` : "/ruang-menulis"}
            className="mt-2 inline-flex min-h-11 items-center gap-2 font-extrabold text-aksen underline underline-offset-4"
          >
            {sesudah ? `Lanjut ke Subbab ${sesudah.huruf}: ${sesudah.judul}` : "Saatnya Menulis di Ruang Menulis"}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
