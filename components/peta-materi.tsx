"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { KartuTilt } from "./interaktif/kartu-tilt";
import { proyeksiLentera, useDunia } from "@/lib/dunia";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { daftarSubbab, ringkasSubbab, warnaKelas } from "@/lib/subbab";
import { cn } from "@/lib/cn";

function useSelesai() {
  const terbaca = useSudahTerbaca();
  const selesai = useGoUlas((s) => s.selesai);
  return daftarSubbab.map((s) => terbaca && Boolean(selesai[s.id]));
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
  const siap = useDunia((s) => s.siap);
  const sorot = useDunia((s) => s.sorot);
  const wadah = useRef<HTMLElement>(null);
  const label = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!siap) return;
    let raf = 0;
    const jalan = () => {
      raf = requestAnimationFrame(jalan);
      const w = wadah.current;
      if (!w) return;
      const atas = w.getBoundingClientRect().top;
      daftarSubbab.forEach((_, i) => {
        const p = proyeksiLentera(i);
        const el = label.current[i];
        if (!el || !p) return;
        el.style.transform = `translate3d(${p.x}px, ${p.y - atas}px, 0) translate(-50%, -100%)`;
        el.style.opacity = p.tampak ? "1" : "0";
      });
    };
    jalan();
    return () => cancelAnimationFrame(raf);
  }, [siap]);

  return (
    <section ref={wadah} data-dunia className="relative min-h-[100svh] overflow-hidden">
      <div aria-hidden="true" className="selubung-hero pointer-events-none absolute inset-0" />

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
                  "absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-full border bg-malam/92 py-1.5 pl-1.5 pr-4 text-sm font-semibold opacity-0 transition-[opacity,box-shadow,border-color] duration-300 will-change-transform",
                  sorot === s.id ? cn("border-white/40", w.cahaya) : "border-white/15",
                )}
              >
                <span className={cn("flex size-7 items-center justify-center rounded-full font-serif text-base", w.isi)}>
                  {s.huruf}
                </span>
                {s.judulPendek}
                {selesai[i] ? <Check className="size-4 text-jati" aria-hidden="true" /> : null}
              </Link>
            );
          })
        : null}

      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-6xl items-end px-5 pb-14 pt-32">
        <div data-teks className="pointer-events-auto max-w-xl">
          <p className="label-kecil flex items-center gap-3 text-sungai">
            <span className="h-px w-10 bg-sungai" />
            Materi
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.4rem,7vw,4.75rem)] font-medium tracking-tight">
            Peta Bengawan <span className="teks-api italic">Solo</span>
          </h1>
          <p className="mt-4 text-lg text-krem sm:text-xl">
            Susuri sungai dari hulu ke hilir. Setiap lentera adalah satu subbab.{" "}
            {siap ? "Sentuh lentera untuk membukanya." : "Pilih perhentian di bawah untuk membukanya."}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <div className="h-2 w-40 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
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
        </div>
      </div>
    </section>
  );
}

/*
 * Daftar perhentian: jalan utama untuk keyboard dan pembaca layar, juga cadangan saat WebGL tidak tersedia.
 * Perhentian pertama yang belum selesai ditonjolkan, karena itulah yang perlu dipelajari siswa berikutnya.
 */
export function DaftarPerhentian() {
  const selesai = useSelesai();
  const berikut = selesai.findIndex((s) => !s);
  return (
    <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {daftarSubbab.map((s, i) => {
        const w = warnaKelas[s.warna];
        const utama = i === berikut;
        return (
          <li key={s.id} className={cn(utama && "md:col-span-2 lg:col-span-1")}>
            <KartuTilt className="h-full rounded-3xl">
              <Link
                href={`/materi/${s.id}`}
                className={cn(
                  "kaca group flex h-full flex-col rounded-3xl transition-colors hover:border-white/25",
                  utama ? cn("border-2 p-6", w.garis) : "p-5",
                )}
              >
                {utama ? (
                  <span className={cn("label-kecil mb-4", w.teks)}>Perhentian berikutnya</span>
                ) : null}
                <span className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl font-serif text-2xl",
                      w.isi,
                      w.cahaya,
                    )}
                  >
                    {s.huruf}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
                      selesai[i] ? "bg-jati/15 text-jati" : "bg-white/6 text-redup",
                    )}
                  >
                    {selesai[i] ? <Check className="size-3.5" aria-hidden="true" /> : null}
                    {selesai[i] ? "Selesai" : "Belum"}
                  </span>
                </span>
                <span className={cn("mt-5 font-serif leading-snug", utama ? "text-2xl lg:text-xl" : "text-xl")}>{s.judul}</span>
                <span className={cn("mt-2", utama ? "text-krem" : "text-[15px] text-redup")}>{ringkasSubbab[s.id]}</span>
                <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold", w.teks)}>
                  {utama ? "Mulai perhentian ini" : selesai[i] ? "Buka lagi" : "Buka perhentian"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </KartuTilt>
          </li>
        );
      })}
    </ol>
  );
}
