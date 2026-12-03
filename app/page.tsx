import Link from "next/link";
import { ArrowDown, ArrowRight, Map as IkonPeta, PenLine } from "lucide-react";
import { ApiBeranda } from "@/components/api-beranda";
import { CicakPenjaga } from "@/components/cicak-penjaga";
import { DaftarPerhentian } from "@/components/peta-materi";
import { Reveal } from "@/components/reveal";

export default function Beranda() {
  return (
    <>
      <section data-dunia className="relative flex min-h-[100svh] items-end">
        <div aria-hidden="true" className="selubung-hero pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:pb-20">
          <div data-teks className="max-w-2xl">
            <p className="label-kecil flex items-center gap-3 text-emas">
              <span className="h-px w-10 bg-emas" />
              Mengulas Legenda Bojonegoro
            </p>
            <h1
              className="mt-4 font-serif text-[clamp(4rem,15vw,9rem)] font-medium leading-[0.9] tracking-tight"
              translate="no"
            >
              Go<span className="teks-api italic">Ulas</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-krem sm:text-xl">
              Belajar mengulas karya fiksi bersama Legenda Asal Usul Bojonegoro. Baca legendanya, temukan unsurnya, nilai
              ceritanya, lalu tulis resensimu sendiri.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/petunjuk" className="tombol tombol-api min-h-14 px-7 text-lg">
                Mulai Belajar
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
              <Link href="/materi" className="tombol tombol-kaca min-h-14 px-6 text-lg">
                <IkonPeta className="size-5" aria-hidden="true" />
                Peta Materi
              </Link>
            </div>
            <div className="mt-8">
              <ApiBeranda />
            </div>
          </div>
        </div>
        <a
          href="#perjalanan"
          aria-label="Gulir ke lima perhentian"
          className="animate-melayang absolute bottom-6 right-6 hidden size-12 items-center justify-center rounded-full border border-white/15 text-redup transition-colors hover:text-krem sm:flex"
        >
          <ArrowDown className="size-5" aria-hidden="true" />
        </a>
      </section>

      <section id="perjalanan" aria-labelledby="judul-perjalanan" className="mx-auto max-w-6xl scroll-mt-24 px-3 pt-10 sm:px-5">
        <Reveal className="px-2">
          <p className="label-kecil text-sungai">Menyusuri Bengawan Solo</p>
          <h2 id="judul-perjalanan" className="mt-3 font-serif text-[clamp(2rem,5vw,3.25rem)] font-medium tracking-tight">
            Lima lentera, satu legenda
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-krem/80">
            Setiap lentera di sungai adalah satu perhentian. Semuanya memakai legenda yang sama, mulai dari mengenal fiksi
            sampai menulis resensi. Tandai selesai, dan lentera itu akan menyala.
          </p>
        </Reveal>
        <div className="mt-8">
          <DaftarPerhentian />
        </div>

        <Reveal className="mt-5">
          <Link
            href="/ruang-menulis"
            className="group relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-3xl border border-api/40 bg-gradient-to-r from-api/20 via-api/10 to-transparent px-6 py-6 transition-colors hover:border-api/70 sm:px-8"
          >
            <span className="flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emas to-api text-malam shadow-[0_0_40px_-8px_rgb(255_138_61/0.8)]">
                <PenLine className="size-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-serif text-2xl">Ruang Menulis</span>
                <span className="block text-krem/80">Akhir perjalanan: tulis resensi Legenda Asal Usul Bojonegoro.</span>
              </span>
            </span>
            <ArrowRight className="size-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      <section aria-labelledby="judul-legenda-singkat" className="mx-auto mt-24 max-w-6xl px-3 sm:px-5">
        <Reveal>
          <div className="kaca grid gap-10 rounded-[2rem] p-6 sm:p-12 md:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="label-kecil text-emas">Asal-usul sebuah nama</p>
              <h2 id="judul-legenda-singkat" className="mt-3 font-serif text-[clamp(1.9rem,4.5vw,3rem)] font-medium">
                Kisah di balik nama <span className="teks-api italic">Bojonegoro</span>
              </h2>
              <p className="mt-5 text-lg text-krem/85">
                Di utara Pegunungan Kendeng berdiri Kerajaan Malowopati. Rajanya, Prabu Anglingdarma, mengerti bahasa
                semua binatang. Suatu malam, percakapan dua ekor cicak mengubah kisah hidupnya bersama Dewi Setyowati.
              </p>
              <p className="mt-4 text-lg text-krem/85">
                Dari kisah inilah lahir sebutan <strong>Bojonegara</strong>, kekasih yang setia.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4 rounded-3xl border border-jati/25 bg-jati/6 p-6">
              <p className="font-serif text-xl">Kenalkan, cicak penjaga GoUlas.</p>
              <CicakPenjaga
                pesan={[
                  "Aku salah satu cicak dari legenda. Aku akan muncul di setiap subbab untuk memberi petunjuk.",
                  "Mulailah dari Petunjuk, lalu buka peta Materi dan singgahi perhentian A sampai E.",
                  "Setiap subbab diakhiri latihan. Setelah selesai, tekan Tandai Selesai agar lenteramu menyala dan perahumu bergerak.",
                ]}
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
