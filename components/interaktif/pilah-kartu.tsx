"use client";

import { useState } from "react";
import { KartuTilt } from "./kartu-tilt";
import { Skor, UmpanBalik } from "./umpan-balik";
import { cn } from "@/lib/cn";

type Jenis = "Fiksi" | "Nonfiksi";

const kartu: { teks: string; jawab: Jenis; alasan: string }[] = [
  {
    teks: "Legenda Asal Usul Bojonegoro",
    jawab: "Fiksi",
    alasan: "Legenda adalah cerita rakyat yang dibaca sebagai cerita rekaan. Kebenaran peristiwanya tidak dapat dibuktikan secara sejarah.",
  },
  { teks: "Biografi seorang tokoh", jawab: "Nonfiksi", alasan: "Biografi ditulis dari fakta dan data nyata." },
  {
    teks: "Fabel dengan tokoh binatang yang berperilaku seperti manusia",
    jawab: "Fiksi",
    alasan: "Fabel lahir dari imajinasi pengarang.",
  },
  {
    teks: "Berita tentang peristiwa yang terjadi hari ini",
    jawab: "Nonfiksi",
    alasan: "Berita bertujuan memberi informasi berdasarkan fakta.",
  },
  { teks: "Cerpen yang dapat dibaca sekali duduk", jawab: "Fiksi", alasan: "Cerpen adalah cerita rekaan yang pendek." },
  {
    teks: "Buku sejarah yang memuat fakta dan data",
    jawab: "Nonfiksi",
    alasan: "Buku sejarah bersumber dari fakta, bukan imajinasi.",
  },
];

export function PilahKartu() {
  const [pilihan, setPilihan] = useState<(Jenis | null)[]>(() => kartu.map(() => null));
  const benar = pilihan.filter((p, i) => p === kartu[i].jawab).length;
  const dijawab = pilihan.filter(Boolean).length;

  return (
    <div className="space-y-5">
      <p>
        Pilah setiap kartu ke <strong>Fiksi</strong> atau <strong>Nonfiksi</strong>. Ingat: fiksi bersumber dari
        imajinasi pengarang, nonfiksi dari fakta dan data nyata.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {kartu.map((k, i) => {
          const p = pilihan[i];
          return (
            <li key={k.teks}>
              <KartuTilt className="h-full rounded-2xl">
                <div className="kaca-tipis flex h-full flex-col gap-4 rounded-2xl p-5">
                  <p className="label-kecil text-redup">Kartu {i + 1}</p>
                  <p className="-mt-2 font-serif text-xl leading-snug">{k.teks}</p>
                  <div className="mt-auto grid grid-cols-2 gap-2" role="group" aria-label={`Pilih jenis untuk: ${k.teks}`}>
                    {(["Fiksi", "Nonfiksi"] as const).map((j) => (
                      <button
                        key={j}
                        type="button"
                        aria-pressed={p === j}
                        onClick={() => setPilihan((s) => s.map((v, x) => (x === i ? j : v)))}
                        className={cn(
                          "min-h-11 rounded-xl border px-3 font-bold transition-all",
                          p === j
                            ? j === "Fiksi"
                              ? "border-sungai bg-sungai text-malam shadow-[0_0_24px_-6px_rgb(108_184_255/0.8)]"
                              : "border-emas bg-emas text-malam shadow-[0_0_24px_-6px_rgb(255_207_112/0.8)]"
                            : "border-kabut/15 bg-kabut/4 hover:border-kabut/30",
                        )}
                      >
                        {j}
                      </button>
                    ))}
                  </div>
                  {p ? <UmpanBalik benar={p === k.jawab}>{k.alasan}</UmpanBalik> : null}
                </div>
              </KartuTilt>
            </li>
          );
        })}
      </ul>
      {dijawab > 0 ? (
        <Skor benar={benar} total={kartu.length} onUlang={() => setPilihan(kartu.map(() => null))} />
      ) : null}
    </div>
  );
}
