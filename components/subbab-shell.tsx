import { BookMarked, Lightbulb, ListChecks, PenLine, Sparkles, Target } from "lucide-react";
import { CicakPenjaga } from "./cicak-penjaga";
import { FormLatihan } from "./form-latihan";
import { TombolBacaUlang } from "./legenda";
import { Panggung } from "./panggung";
import { TandaiSelesai } from "./tandai-selesai";
import { Daftar, PageHero } from "./ui";
import { bab } from "@/lib/layar";
import { ambilSubbab, warnaKelas, type SubbabId } from "@/lib/subbab";
import { cn } from "@/lib/cn";

export function SubbabShell({
  id,
  ayoBerpikir,
  penjelasan,
  contoh,
  judulContoh,
  contohKertas = false,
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
  /* Contoh berupa bacaan cerita, ditampilkan di lembar kertas. */
  contohKertas?: boolean;
  coba: React.ReactNode;
  judulCoba: string;
  rangkuman: string[];
  cicak: string[];
  bacaUlang?: boolean;
}) {
  const { subbab, sebelum, sesudah } = ambilSubbab(id);
  const w = warnaKelas[subbab.warna];
  const ikon = (Ikon: typeof Target) => <Ikon className="size-5" aria-hidden="true" />;

  return (
    <Panggung
      pembuka={
        <PageHero warna={subbab.warna} label={`Materi · Subbab ${subbab.huruf}`} judul={subbab.judul} huruf={subbab.huruf}>
          <p>{subbab.tujuan}</p>
          {bacaUlang ? (
            <div className="mt-6">
              <TombolBacaUlang />
            </div>
          ) : null}
        </PageHero>
      }
      bab={[
        bab(
          "tujuan",
          "Tujuan",
          "Tujuan Pembelajaran",
          <p className="text-lg">
            Setelah mempelajari bagian ini, {subbab.tujuan.charAt(0).toLowerCase() + subbab.tujuan.slice(1)}
          </p>,
          { ikon: ikon(Target) },
        ),
        bab(
          "ayo-berpikir",
          "Ayo Berpikir",
          "Ayo Berpikir",
          <>
            {ayoBerpikir}
            <CicakPenjaga pesan={cicak} />
          </>,
          { ikon: ikon(Lightbulb) },
        ),
        bab("penjelasan", "Penjelasan", "Penjelasan", penjelasan, { ikon: ikon(BookMarked) }),
        bab("contoh", contohKertas ? "Legenda" : "Contoh", judulContoh, contoh, {
          ikon: ikon(Sparkles),
          kertas: contohKertas,
        }),
        bab("ayo-mencoba", "Ayo Mencoba", judulCoba, coba, { ikon: ikon(PenLine) }),
        bab(
          "latihan",
          "Latihan",
          "Ayo Berlatih",
          <>
            <p>
              Kerjakan {subbab.jumlahSoal} soal pilihan ganda berikut. Tulis nama dan nomor absen, lalu tekan Kirim. Skor
              dan pembahasan langsung muncul. Kalian tidak perlu masuk akun Google.
            </p>
            <FormLatihan url={subbab.form} judul={`Latihan Subbab ${subbab.huruf}`} />
          </>,
          { ikon: ikon(ListChecks) },
        ),
        bab(
          "rangkuman",
          "Rangkuman",
          "Rangkuman",
          <>
            <div className={cn("rounded-2xl border p-6", w.garis, w.latar)}>
              <Daftar butir={rangkuman} />
            </div>
            <TandaiSelesai subbab={subbab} sesudah={sesudah} />
          </>,
        ),
      ]}
      sebelum={
        sebelum ? { href: `/materi/${sebelum.id}`, label: `Subbab ${sebelum.huruf}` } : { href: "/materi", label: "Peta Materi" }
      }
      sesudah={
        sesudah ? { href: `/materi/${sesudah.id}`, label: `Subbab ${sesudah.huruf}` } : { href: "/ruang-menulis", label: "Ruang Menulis" }
      }
    />
  );
}
