"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Map as IkonPeta } from "lucide-react";
import { useState } from "react";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { warnaHex, type Subbab } from "@/lib/subbab";
import { cn } from "@/lib/cn";

const percik = Array.from({ length: 14 }, (_, i) => {
  const sudut = (i / 14) * Math.PI * 2;
  return { x: Math.cos(sudut) * (70 + (i % 3) * 22), y: Math.sin(sudut) * (60 + (i % 4) * 16) - 30, d: (i % 5) * 0.03 };
});

/* Lentera kecil yang ikut menyala saat subbab ditandai selesai, sama dengan lentera di sungai. */
function LenteraKecil({ nyala, warna }: { nyala: boolean; warna: string }) {
  return (
    <div className="relative flex size-28 shrink-0 items-center justify-center" aria-hidden="true">
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: warna }}
        animate={{ opacity: nyala ? 0.55 : 0.08, scale: nyala ? 1.1 : 0.7 }}
        transition={{ duration: 0.8 }}
      />
      <svg viewBox="0 0 60 84" className="relative h-24 w-16">
        <rect x="18" y="4" width="24" height="6" rx="2" fill="#22180f" />
        <rect x="18" y="72" width="24" height="6" rx="2" fill="#22180f" />
        <motion.path
          d="M20 10C6 22 6 60 20 72H40C54 60 54 22 40 10Z"
          fill={warna}
          animate={{ opacity: nyala ? 1 : 0.25 }}
          transition={{ duration: 0.6 }}
        />
        <motion.circle
          cx="30"
          cy="42"
          r="7"
          fill="#fff4d6"
          animate={{ opacity: nyala ? 1 : 0.2, scale: nyala ? 1 : 0.6 }}
          style={{ originX: "30px", originY: "42px" }}
        />
        <path d="M30 14V70M20 41H40" stroke="#22180f" strokeOpacity="0.25" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function TandaiSelesai({ subbab, sesudah }: { subbab: Subbab; sesudah: Subbab | null }) {
  const terbaca = useSudahTerbaca();
  const selesai = useGoUlas((s) => s.selesai[subbab.id] ?? false);
  const tandai = useGoUlas((s) => s.tandaiSelesai);
  const [letup, setLetup] = useState(0);
  const sudah = terbaca && selesai;
  const warna = warnaHex[subbab.warna];

  function tekan() {
    tandai(subbab.id);
    setLetup((g) => g + 1);
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-white/8 to-white/2 p-6 sm:p-8">
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="relative self-center">
          <LenteraKecil nyala={sudah} warna={warna} />
          <AnimatePresence>
            {letup > 0
              ? percik.map((p, i) => (
                  <motion.span
                    key={`${letup}-${i}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 size-2 rounded-full"
                    style={{ background: i % 2 ? warna : "#ffcf70", boxShadow: `0 0 12px 2px ${warna}` }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.3 }}
                    transition={{ duration: 1.1, delay: p.d, ease: "easeOut" }}
                  />
                ))
              : null}
          </AnimatePresence>
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-3xl font-medium">Sudah selesai belajar Subbab {subbab.huruf}?</h2>
          <p className="mt-2 max-w-xl text-krem/80">
            Tandai selesai setelah membaca materi dan mengerjakan latihan. Lentera {subbab.huruf} di sungai akan menyala.
            Progres disimpan di HP atau laptop ini saja.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={tekan}
              disabled={sudah}
              className={cn("tombol", sudah ? "border border-jati/50 bg-jati/12 text-jati" : "tombol-api")}
            >
              <Check className="size-5" aria-hidden="true" />
              {sudah ? `Subbab ${subbab.huruf} Selesai` : `Tandai Subbab ${subbab.huruf} Selesai`}
            </button>
            <Link href="/materi" className="tombol tombol-kaca">
              <IkonPeta className="size-5" aria-hidden="true" />
              Kembali ke Peta Materi
            </Link>
          </div>

          <p aria-live="polite" className="mt-4 min-h-7 font-semibold text-emas">
            {sudah ? `Lentera ${subbab.huruf} menyala. Perahumu sudah bergeser di peta Bengawan Solo.` : ""}
          </p>

          {sudah ? (
            <Link
              href={sesudah ? `/materi/${sesudah.id}` : "/ruang-menulis"}
              className="mt-1 inline-flex min-h-11 items-center gap-2 font-bold text-krem underline decoration-api decoration-2 underline-offset-4"
            >
              {sesudah ? `Lanjut ke Subbab ${sesudah.huruf}: ${sesudah.judul}` : "Saatnya Menulis di Ruang Menulis"}
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
