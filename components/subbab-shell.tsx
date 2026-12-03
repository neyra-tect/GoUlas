import Link from "next/link";
import { ArrowLeft, ArrowRight, BookMarked, Lightbulb, ListChecks, PenLine, Sparkles, Target } from "lucide-react";
import { CicakPenjaga } from "./cicak-penjaga";
import { FormLatihan } from "./form-latihan";
import { TombolBacaUlang } from "./legenda";
import { Reveal } from "./reveal";
import { TandaiSelesai } from "./tandai-selesai";
import { Bagian, Daftar, PageHero } from "./ui";
import { ambilSubbab, type SubbabId } from "@/lib/subbab";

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

  return (
    <>
      <PageHero warna={subbab.warna} label={`Materi · Subbab ${subbab.huruf}`} judul={subbab.judul} huruf={subbab.huruf}>
        {bacaUlang ? (
          <div className="mt-5">
            <TombolBacaUlang />
          </div>
        ) : null}
      </PageHero>

      <nav aria-label="Bagian di halaman ini" className="mx-auto max-w-6xl px-4 pt-6">
        <ul className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {lompatan.map(([href, label]) => (
            <li key={href} className="shrink-0">
              <a
                href={`#${href}`}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-kayu bg-white px-4 text-sm font-bold hover:bg-lampu"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-3xl space-y-14 px-4 pt-8">
        <Reveal>
          <Bagian id="tujuan" ikon={Target} judul="Tujuan Pembelajaran">
            <p className="text-lg">Setelah mempelajari bagian ini, {subbab.tujuan.charAt(0).toLowerCase() + subbab.tujuan.slice(1)}</p>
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
            <div className="rounded-2xl border-2 border-kayu bg-white p-5">
              <Daftar butir={rangkuman} />
            </div>
          </Bagian>
        </Reveal>

        <TandaiSelesai subbab={subbab} sesudah={sesudah} />

        <nav aria-label="Subbab lain" className="grid gap-3 sm:grid-cols-2">
          {sebelum ? (
            <Link
              href={`/materi/${sebelum.id}`}
              className="stiker flex min-h-14 items-center gap-3 rounded-2xl bg-white px-4 py-3"
            >
              <ArrowLeft className="size-5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-sm text-redup">Sebelumnya</span>
                <span className="font-bold">
                  {sebelum.huruf}. {sebelum.judulPendek}
                </span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {sesudah ? (
            <Link
              href={`/materi/${sesudah.id}`}
              className="stiker flex min-h-14 items-center justify-end gap-3 rounded-2xl bg-white px-4 py-3 text-right"
            >
              <span>
                <span className="block text-sm text-redup">Berikutnya</span>
                <span className="font-bold">
                  {sesudah.huruf}. {sesudah.judulPendek}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              href="/ruang-menulis"
              className="stiker flex min-h-14 items-center justify-end gap-3 rounded-2xl bg-api px-4 py-3 text-right"
            >
              <span>
                <span className="block text-sm">Berikutnya</span>
                <span className="font-bold">Ruang Menulis</span>
              </span>
              <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
