import Link from "next/link";
import { ArrowLeft, ArrowRight, BookMarked, Lightbulb, ListChecks, PenLine, Sparkles, Target } from "lucide-react";
import { CicakPenjaga } from "./cicak-penjaga";
import { FormLatihan } from "./form-latihan";
import { TombolBacaUlang } from "./legenda";
import { NavBagian } from "./nav-bagian";
import { Reveal } from "./reveal";
import { TandaiSelesai } from "./tandai-selesai";
import { Bagian, Daftar, PageHero, PanelIsi } from "./ui";
import { ambilSubbab, warnaKelas, type SubbabId } from "@/lib/subbab";
import { cn } from "@/lib/cn";

const lompatan = [
  ["tujuan", "Tujuan"],
  ["ayo-berpikir", "Ayo Berpikir"],
  ["penjelasan", "Penjelasan"],
  ["contoh", "Contoh Legenda"],
  ["ayo-mencoba", "Ayo Mencoba"],
  ["latihan", "Latihan"],
  ["rangkuman", "Rangkuman"],
] as const;

export function SubbabShell({
  id,
  ayoBerpikir,
  penjelasan,
  contoh,
  judulContoh,
  coba,
  judulCoba,
  rangkuman,
  cicak,
  bacaUlang = true,
}: {
  id: SubbabId;
  ayoBerpikir: React.ReactNode;
  penjelasan: React.ReactNode;
  contoh: React.ReactNode;
  judulContoh: string;
  coba: React.ReactNode;
  judulCoba: string;
  rangkuman: string[];
  cicak: string[];
  bacaUlang?: boolean;
}) {
  const { subbab, sebelum, sesudah } = ambilSubbab(id);
  const w = warnaKelas[subbab.warna];

  return (
    <>
      <PageHero warna={subbab.warna} label={`Materi · Subbab ${subbab.huruf}`} judul={subbab.judul} huruf={subbab.huruf}>
        <p>{subbab.tujuan}</p>
        {bacaUlang ? (
          <div className="mt-6">
            <TombolBacaUlang />
          </div>
        ) : null}
      </PageHero>

      <div className="px-3 sm:px-5">
        <NavBagian bagian={lompatan} />

        <PanelIsi className="mt-6">
          <div className="space-y-20">
            <Reveal>
              <Bagian id="tujuan" ikon={Target} judul="Tujuan Pembelajaran">
                <p className="text-lg">
                  Setelah mempelajari bagian ini, {subbab.tujuan.charAt(0).toLowerCase() + subbab.tujuan.slice(1)}
                </p>
              </Bagian>
            </Reveal>

            <Reveal>
              <Bagian id="ayo-berpikir" ikon={Lightbulb} judul="Ayo Berpikir">
                {ayoBerpikir}
                <CicakPenjaga pesan={cicak} className="pt-2" />
              </Bagian>
            </Reveal>

            <Bagian id="penjelasan" ikon={BookMarked} judul="Penjelasan">
              {penjelasan}
            </Bagian>

            <Bagian id="contoh" ikon={Sparkles} judul={judulContoh}>
              {contoh}
            </Bagian>

            <Bagian id="ayo-mencoba" judul={judulCoba} ikon={PenLine}>
              {coba}
            </Bagian>

            <Bagian id="latihan" ikon={ListChecks} judul="Ayo Berlatih">
              <p>
                Kerjakan {subbab.jumlahSoal} soal pilihan ganda berikut. Tulis nama dan nomor absen, lalu tekan Kirim. Skor
                dan pembahasan langsung muncul. Kalian tidak perlu masuk akun Google.
              </p>
              <FormLatihan url={subbab.form} judul={`Latihan Subbab ${subbab.huruf}`} />
            </Bagian>

            <Reveal>
              <Bagian id="rangkuman" judul="Rangkuman">
                <div className={cn("rounded-2xl border p-6", w.garis, w.latar)}>
                  <Daftar butir={rangkuman} />
                </div>
              </Bagian>
            </Reveal>

            <TandaiSelesai subbab={subbab} sesudah={sesudah} />
          </div>
        </PanelIsi>

        <nav aria-label="Subbab lain" className="mx-auto mt-6 grid max-w-4xl gap-3 sm:grid-cols-2">
          {sebelum ? (
            <Link
              href={`/materi/${sebelum.id}`}
              className="kaca group flex min-h-20 items-center gap-4 rounded-3xl px-5 py-4 transition-colors hover:border-white/25"
            >
              <ArrowLeft className="size-5 shrink-0 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              <span>
                <span className="label-kecil block text-redup">Sebelumnya</span>
                <span className="font-serif text-xl">
                  {sebelum.huruf}. {sebelum.judulPendek}
                </span>
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          <Link
            href={sesudah ? `/materi/${sesudah.id}` : "/ruang-menulis"}
            className="kaca group flex min-h-20 items-center justify-end gap-4 rounded-3xl px-5 py-4 text-right transition-colors hover:border-white/25"
          >
            <span>
              <span className="label-kecil block text-redup">Berikutnya</span>
              <span className="font-serif text-xl">
                {sesudah ? `${sesudah.huruf}. ${sesudah.judulPendek}` : "Ruang Menulis"}
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </>
  );
}
