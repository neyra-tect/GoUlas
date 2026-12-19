"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, LogIn } from "lucide-react";
import { useEffect, useRef } from "react";
import { KartuTilt } from "./interaktif/kartu-tilt";
import { proyeksiLentera, useDunia } from "@/lib/dunia";
import { skorTerbaikKuis, useLayananTerbaca, useProgresSiswa, useSiswaAktif } from "@/lib/layanan-frontend";
import { daftarSubbab, ringkasSubbab, warnaKelas, type SubbabId } from "@/lib/subbab";
import { cn } from "@/lib/cn";

function useSelesai() {
  const selesai = useProgresSiswa();
  return daftarSubbab.map((s) => Boolean(selesai[s.id]));
}

function kalimatKemajuan(jumlah: number) {
  if (jumlah === 0) return "Perahumu masih di hulu. Mulai dari perhentian A.";
  if (jumlah === 5) return "Kelima perhentian sudah kamu singgahi. Saatnya menulis!";
  return `${jumlah} dari 5 perhentian sudah kamu singgahi.`;
}

/*
 * Hero peta: lentera 3D di sungai diberi label yang menempel mengikuti posisinya di layar.
 * Label ini hanya untuk mouse dan sentuhan; daftar perhentian di bawahnya adalah versi yang bisa dibaca pembaca layar dan keyboard.
 */
export function PetaHero() {
  const selesai = useSelesai();
  const jumlah = selesai.filter(Boolean).length;
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const siap = useDunia((s) => s.siap);
  const sorot = useDunia((s) => s.sorot);
  const label = useRef<(HTMLAnchorElement | null)[]>([]);
  const papan = useRef<HTMLDivElement>(null);

  /*
   * Label mengikuti lentera setiap frame. Label yang akan menimpa papan judul, header, bilah bawah,
   * atau label lain disembunyikan, supaya tidak ada yang bertumpuk di layar kecil.
   */
  useEffect(() => {
    if (!siap) return;
    let raf = 0;
    const jalan = () => {
      raf = requestAnimationFrame(jalan);
      const halangan: DOMRect[] = [];
      const kotakPapan = papan.current?.getBoundingClientRect();
      if (kotakPapan) halangan.push(kotakPapan);
      document
        .querySelectorAll("header .kaca-pekat, nav[aria-label='Layar halaman ini']")
        .forEach((el) => halangan.push(el.getBoundingClientRect()));
      const terpasang: { k: number; a: number; ka: number; b: number }[] = [];
      daftarSubbab.forEach((_, i) => {
        const p = proyeksiLentera(i);
        const el = label.current[i];
        if (!el || !p) return;
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -100%)`;
        const lebar = el.offsetWidth;
        const tinggi = el.offsetHeight;
        const kotak = { k: p.x - lebar / 2 - 6, ka: p.x + lebar / 2 + 6, a: p.y - tinggi - 6, b: p.y + 6 };
        const tabrak =
          halangan.some((r) => kotak.k < r.right && kotak.ka > r.left && kotak.a < r.bottom && kotak.b > r.top) ||
          terpasang.some((r) => kotak.k < r.ka && kotak.ka > r.k && kotak.a < r.b && kotak.b > r.a);
        const tampil = p.tampak && !tabrak;
        if (tampil) terpasang.push(kotak);
        el.style.opacity = tampil ? "1" : "0";
        el.style.pointerEvents = tampil ? "auto" : "none";
      });
    };
    jalan();
    return () => cancelAnimationFrame(raf);
  }, [siap]);

  return (
    <>
      {/* Label menempel pada lentera di layar penuh, jadi lapisannya tetap (fixed) mengikuti layar. */}
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
        {siap
          ? daftarSubbab.map((s, i) => {
              const w = warnaKelas[s.warna];
              return (
                <Link
                  key={s.id}
                  ref={(el) => {
                    label.current[i] = el;
                  }}
                  href={`/materi/${s.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-auto absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-full border bg-malam/92 p-1.5 text-sm font-semibold sm:pr-4 opacity-0 transition-[opacity,box-shadow,border-color] duration-300 will-change-transform",
                    sorot === s.id ? cn("border-kabut/40", w.cahaya) : "border-kabut/15",
                  )}
                >
                  <span className={cn("flex size-7 items-center justify-center rounded-full font-serif text-base", w.isi)}>
                    {s.huruf}
                  </span>
                  {/* Di HP hanya huruf lenteranya, supaya label tidak saling menimpa. */}
                  <span className="hidden sm:inline">{s.judulPendek}</span>
                  {selesai[i] ? <Check className="size-4 text-jati" aria-hidden="true" /> : null}
                </Link>
              );
            })
          : null}
      </div>

      <div ref={papan} data-teks className="papan-hero max-w-xl">
        <p className="label-kecil flex items-center gap-3 text-sungai">
          <span className="h-px w-10 bg-sungai" />
          Materi
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2rem,min(7vw,9svh),4.75rem)] font-medium leading-[1.05] tracking-tight">
          Peta Bengawan <span className="teks-api italic">Solo</span>
        </h1>
        <p className="mt-4 text-lg text-krem sm:text-xl">
          Susuri sungai dari hulu ke hilir. Setiap lentera adalah satu subbab.{" "}
          {siap ? "Sentuh lentera untuk membukanya." : "Tekan Mulai untuk melihat daftar perhentian."}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="h-2 w-28 overflow-hidden rounded-full bg-kabut/10 sm:w-40" aria-hidden="true">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emas to-api"
              initial={false}
              animate={{ width: `${(jumlah / 5) * 100}%` }}
            />
          </div>
          <p className="font-semibold" aria-live="polite">
            {kalimatKemajuan(jumlah)}
          </p>
        </div>
        {terbaca && !aktif ? (
          <div className="mt-4">
            <Link href="/masuk" className="tombol tombol-kaca min-h-11 text-sm">
              <LogIn className="size-4 text-emas" aria-hidden="true" />
              Masuk dengan Nama & Sekolah agar progresmu tersimpan
            </Link>
          </div>
        ) : null}
      </div>
    </>
  );
}

/*
 * Kartu satu perhentian. Bersama-sama, kartu ini jalan utama untuk keyboard dan pembaca layar, juga cadangan saat WebGL tidak tersedia.
 * Perhentian pertama yang belum selesai ditonjolkan, karena itulah yang perlu dipelajari siswa berikutnya.
 */
export function KartuPerhentian({ id }: { id: SubbabId }) {
  const selesai = useSelesai();
  const aktif = useSiswaAktif();
  const berikut = selesai.findIndex((s) => !s);
  const i = daftarSubbab.findIndex((s) => s.id === id);
  const s = daftarSubbab[i];
  const w = warnaKelas[s.warna];
  const utama = i === berikut;
  const skor = aktif ? skorTerbaikKuis(aktif, id) : null;
  return (
    <KartuTilt className="h-full rounded-3xl">
      <Link
        href={`/materi/${s.id}`}
        className={cn(
          "kaca group flex h-full flex-col rounded-3xl transition-colors hover:border-kabut/25",
          utama ? cn("border-2 p-5", w.garis) : "p-5",
        )}
      >
        {utama ? <span className={cn("label-kecil mb-3", w.teks)}>Perhentian berikutnya</span> : null}
        <span className="flex items-center justify-between">
          <span className={cn("flex size-12 items-center justify-center rounded-2xl font-serif text-2xl", w.isi, w.cahaya)}>
            {s.huruf}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
              selesai[i] ? "bg-jati/15 text-jati" : "bg-kabut/6 text-redup",
            )}
          >
            {selesai[i] ? <Check className="size-3.5" aria-hidden="true" /> : null}
            {selesai[i] ? (skor !== null ? `Skor ${skor}` : "Selesai") : "Belum"}
          </span>
        </span>
        <span className="mt-4 font-serif text-xl leading-snug [overflow-wrap:anywhere] lg:text-lg">{s.judul}</span>
        <span className={cn("mt-2", utama ? "text-krem" : "text-[15px] text-redup")}>{ringkasSubbab[s.id]}</span>
        <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold", w.teks)}>
          {utama ? "Mulai perhentian ini" : selesai[i] ? "Buka lagi" : "Buka perhentian"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </KartuTilt>
  );
}
