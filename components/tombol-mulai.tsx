"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { subbabBerikutnya, useLayananTerbaca, useSiswaAktif } from "@/lib/layanan-frontend";
import { daftarSubbab } from "@/lib/subbab";

/*
 * Tombol utama "Mulai Belajar" di Beranda:
 * - Belum login -> diarahkan ke /masuk (lalu ke /materi)
 * - Sudah login -> langsung diarahkan ke subbab terakhir yang belum selesai (atau /ruang-menulis)
 */
export function TombolMulai() {
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();

  if (!terbaca || !aktif) {
    return (
      <Link href="/masuk" className="tombol tombol-api min-h-12 px-5 text-base sm:min-h-14 sm:px-7 sm:text-lg">
        Mulai Belajar
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>
    );
  }

  const href = subbabBerikutnya(aktif.selesai);
  const subbabTarget = daftarSubbab.find((s) => `/materi/${s.id}` === href);
  const label = subbabTarget
    ? Object.values(aktif.selesai).some(Boolean)
      ? `Lanjutkan Subbab ${subbabTarget.huruf}`
      : `Mulai Subbab ${subbabTarget.huruf}`
    : "Lanjut ke Ruang Menulis";

  return (
    <Link href={href} className="tombol tombol-api min-h-12 px-5 text-base sm:min-h-14 sm:px-7 sm:text-lg">
      {label}
      <ArrowRight className="size-5" aria-hidden="true" />
    </Link>
  );
}
