"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Award, Map as IkonPeta } from "lucide-react";
import { skorTerbaikKuis, useLayananTerbaca, useSiswaAktif } from "@/lib/layanan-frontend";
import { warnaHex, type Subbab } from "@/lib/subbab";

/* Lentera kecil yang menyala otomatis setelah kuis subbab diselesaikan (tanpa tombol Tandai Selesai manual). */
function LenteraOtomatis({ nyala, warna }: { nyala: boolean; warna: string }) {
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

export function StatusSubbab({ subbab, sesudah }: { subbab: Subbab; sesudah: Subbab | null }) {
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const sudah = terbaca && Boolean(aktif?.selesai[subbab.id]);
  const skor = aktif ? skorTerbaikKuis(aktif, subbab.id) : null;
  const warna = warnaHex[subbab.warna];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-kabut/12 bg-gradient-to-br from-kabut/8 to-kabut/2 p-6 sm:p-8">
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="relative self-center">
          <LenteraOtomatis nyala={sudah} warna={warna} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-2xl font-medium sm:text-3xl">
            {sudah ? `Lentera Subbab ${subbab.huruf} menyala` : `Status Subbab ${subbab.huruf}`}
          </h3>
          <p className="mt-2 max-w-xl text-krem/85" aria-live="polite">
            {sudah
              ? `Kuis Subbab ${subbab.huruf} sudah kamu selesaikan${skor !== null ? ` (skor terbaik: ${skor})` : ""}. Perahumu telah bergerak ke perhentian berikutnya.`
              : `Kerjakan Latihan di bagian sebelumnya setelah masuk akun agar lentera Subbab ${subbab.huruf} menyala otomatis.`}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={sesudah ? `/materi/${sesudah.id}` : "/ruang-menulis"} className="tombol tombol-api">
              {sesudah ? `Lanjut ke Subbab ${sesudah.huruf}` : "Buka Ruang Menulis"}
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link href="/materi" className="tombol tombol-kaca">
              <IkonPeta className="size-5" aria-hidden="true" />
              Peta Materi
            </Link>
            {aktif ? (
              <Link href="/nilai" className="tombol tombol-kaca">
                <Award className="size-5 text-emas" aria-hidden="true" />
                Lihat Nilai
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
