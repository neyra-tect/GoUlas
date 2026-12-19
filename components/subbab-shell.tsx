import { BookMarked, Lightbulb, ListChecks, PenLine, Sparkles, Target } from "lucide-react";
import { CicakPenjaga } from "./cicak-penjaga";
import { Kuis } from "./kuis";
import { TombolBacaUlang } from "./legenda";
import { Panggung } from "./panggung";
import { StatusSubbab } from "./status-subbab";
import { Daftar, PageHero } from "./ui";
import { bab } from "@/lib/layar";
import { ambilSubbab, warnaKelas, type SubbabId } from "@/lib/subbab";
import { cn } from "@/lib/cn";

/*
 * Tata letak 6 bagian per subbab (F2):
 * 1. Pengantar (Tujuan + Ayo Berpikir + CicakPenjaga)
 * 2. Penjelasan
 * 3. Contoh / Legenda
 * 4. Ayo Mencoba + Tantangan Berpikir Kritis
 * 5. Latihan (Kuis sistem)
 * 6. Rangkuman (+ status lentera otomatis)
 */
export function SubbabShell({
  id,
  ayoBerpikir,
  penjelasan,
  contoh,
  judulContoh,
  contohKertas = false,
  coba,
  judulCoba,
  tantangan,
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
  /* Tantangan Berpikir Kritis: tugas terbuka sesudah Ayo Mencoba, dijawab dengan kalimat sendiri. */
  tantangan: React.ReactNode;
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
          "Pengantar",
          "Tujuan & Ayo Berpikir",
          <>
            <div className={cn("rounded-2xl border p-4 sm:p-5", w.garis, w.latar)}>
              <p className={cn("label-kecil", w.teks)}>Tujuan Pembelajaran</p>
              <p className="mt-1 text-lg">
                Setelah mempelajari bagian ini, {subbab.tujuan.charAt(0).toLowerCase() + subbab.tujuan.slice(1)}
              </p>
            </div>
            <h3 className="pt-2 font-serif text-2xl font-medium">Ayo Berpikir</h3>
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
        bab(
          "ayo-mencoba",
          "Ayo Mencoba",
          judulCoba,
          <>
            {coba}
            <div className="border-t border-kabut/12 pt-5">
              <h3 className="font-serif text-2xl font-medium">Tantangan Berpikir Kritis</h3>
              <div className="mt-3 space-y-4">{tantangan}</div>
            </div>
          </>,
          { ikon: ikon(PenLine) },
        ),
        bab(
          "latihan",
          "Latihan",
          "Ayo Berlatih",
          <>
            <p>
              Kerjakan {subbab.jumlahSoal} soal pilihan ganda berikut. Setelah menekan Kirim Jawaban, skor dan
              pembahasan langsung tampil.
            </p>
            <Kuis subbab={subbab} sesudah={sesudah} />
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
            <StatusSubbab subbab={subbab} sesudah={sesudah} />
          </>,
          { ikon: ikon(Target) },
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
