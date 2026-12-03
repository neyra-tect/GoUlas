import Link from "next/link";
import { ArrowRight, Map as IkonPeta } from "lucide-react";
import { ApiBeranda } from "@/components/api-beranda";
import { CicakPenjaga } from "@/components/cicak-penjaga";
import { BukitKendeng, BukuPena, DaunJati, Gelombang, Mahkota } from "@/components/doodles";
import { PompaAngguk } from "@/components/pompa-angguk";
import { Reveal } from "@/components/reveal";
import { daftarSubbab, warnaKelas } from "@/lib/subbab";
import { cn } from "@/lib/cn";

const ringkasSubbab: Record<string, string> = {
  a: "Kenali fiksi dan baca legendanya sampai selesai.",
  b: "Temukan tokoh, latar, tema, dan alur di dalam legenda.",
  c: "Nilai cerita dengan pendapat, alasan, dan bukti.",
  d: "Belah kata Bojonegara dan temukan makna konotatifnya.",
  e: "Susun resensi lalu periksa dengan checklist.",
};

export default function Beranda() {
  return (
    <>
      <section className="relative overflow-hidden bg-jati text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <DaunJati className="absolute left-[3%] top-8 h-16 w-12 -rotate-12 text-white/25" />
          <DaunJati className="absolute right-[42%] top-4 hidden h-12 w-9 rotate-45 text-white/25 sm:block" />
          <Gelombang className="absolute bottom-24 left-0 h-6 w-full text-white/25" alir />
          <Gelombang className="absolute bottom-16 left-[-10%] h-6 w-[120%] text-white/15" alir />
          <PompaAngguk className="absolute bottom-10 left-[4%] hidden h-24 w-32 text-white/40 md:block" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-4 px-4 pb-20 pt-8 sm:pt-14 md:grid-cols-[1.3fr_1fr] md:pb-28">
          <div className="order-2 md:order-1">
            <p className="text-sm font-bold uppercase tracking-wider text-lampu">Mengulas Legenda Bojonegoro</p>
            <h1 className="mt-2 text-[clamp(3rem,12vw,6rem)] font-extrabold leading-none tracking-tight" translate="no">
              GoUlas
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/95 sm:text-xl">
              Belajar mengulas karya fiksi bersama Legenda Asal Usul Bojonegoro. Baca legendanya, temukan unsurnya, nilai
              ceritanya, lalu tulis resensimu sendiri.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/petunjuk"
                className="stiker inline-flex min-h-13 items-center gap-2 rounded-full bg-api px-7 text-lg font-extrabold text-kayu"
              >
                Mulai Belajar
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <Link
                href="/materi"
                className="stiker inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-6 text-lg font-bold text-kayu"
              >
                <IkonPeta className="size-5" aria-hidden="true" />
                Peta Materi
              </Link>
            </div>
          </div>
          <div className="order-1 flex justify-center md:order-2">
            <ApiBeranda />
          </div>
        </div>
        <BukitKendeng className="absolute inset-x-0 -bottom-px block h-12 w-full text-pasir" />
      </section>

      <section aria-labelledby="judul-perjalanan" className="mx-auto max-w-6xl px-4 pt-14">
        <Reveal>
          <p className="font-bold text-sungai">Menyusuri Bengawan Solo</p>
          <h2 id="judul-perjalanan" className="mt-1 text-3xl font-extrabold sm:text-4xl">
            Lima perhentian, satu legenda
          </h2>
          <p className="mt-3 max-w-2xl text-lg">
            Setiap perhentian memakai legenda yang sama. Mulai dari mengenal fiksi sampai menulis resensi.
          </p>
        </Reveal>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {daftarSubbab.map((s, i) => (
            <li key={s.id}>
              <Reveal jeda={i * 0.06} className="h-full">
                <Link
                  href={`/materi/${s.id}`}
                  className="stiker flex h-full flex-col overflow-hidden rounded-2xl bg-white"
                >
                  <span className={cn("flex items-center justify-between px-4 py-3", warnaKelas[s.warna].blok, warnaKelas[s.warna].teks)}>
                    <span className="text-3xl font-extrabold">{s.huruf}</span>
                    <Gelombang className="h-3 w-16 opacity-60" />
                  </span>
                  <span className="flex flex-1 flex-col px-4 py-4">
                    <span className="font-extrabold leading-snug">{s.judul}</span>
                    <span className="mt-2 text-[15px] text-redup">{ringkasSubbab[s.id]}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-6">
          <Link
            href="/ruang-menulis"
            className="stiker flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-api px-5 py-4"
          >
            <span className="flex items-center gap-3">
              <BukuPena className="h-10 w-14 shrink-0" />
              <span>
                <span className="block text-xl font-extrabold">Ruang Menulis</span>
                <span className="block">Akhir perjalanan: tulis resensi Legenda Asal Usul Bojonegoro.</span>
              </span>
            </span>
            <ArrowRight className="size-6" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="judul-legenda-singkat" className="mx-auto mt-16 max-w-6xl px-4">
        <Reveal>
          <div className="grid gap-8 rounded-3xl border-2 border-kayu bg-white p-6 sm:p-10 md:grid-cols-[1fr_1fr]">
            <div>
              <Mahkota className="h-10 w-14 text-aksen" />
              <h2 id="judul-legenda-singkat" className="mt-3 text-3xl font-extrabold">
                Kisah di balik nama Bojonegoro
              </h2>
              <p className="mt-3 text-lg">
                Di utara Pegunungan Kendeng berdiri Kerajaan Malowopati. Rajanya, Prabu Anglingdarma, mengerti bahasa
                semua binatang. Suatu malam, percakapan dua ekor cicak mengubah kisah hidupnya bersama Dewi Setyowati.
              </p>
              <p className="mt-3 text-lg">
                Dari kisah inilah lahir sebutan <strong>Bojonegara</strong>, kekasih yang setia.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4 rounded-2xl bg-pasir p-5">
              <p className="font-bold">Kenalkan, cicak penjaga GoUlas.</p>
              <CicakPenjaga
                pesan={[
                  "Aku salah satu cicak dari legenda. Aku akan muncul di setiap subbab untuk memberi petunjuk.",
                  "Mulailah dari Petunjuk, lalu buka peta Materi dan singgahi perhentian A sampai E.",
                  "Setiap subbab diakhiri latihan. Setelah selesai, tekan Tandai Selesai agar perahumu bergerak.",
                ]}
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
