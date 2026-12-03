"use client";

import { useState } from "react";
import { Skor, UmpanBalik } from "./umpan-balik";
import { cn } from "@/lib/cn";

type Jenis = "Fiksi" | "Nonfiksi";

const kartu: { teks: string; jawab: Jenis; alasan: string }[] = [
  {
    teks: "Legenda Asal Usul Bojonegoro",
    jawab: "Fiksi",
    alasan: "Legenda adalah cerita rakyat yang isinya tidak dapat dibuktikan sebagai fakta sejarah.",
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
    <div className="space-y-4">
      <p>
        Pilah setiap kartu ke <strong>Fiksi</strong> atau <strong>Nonfiksi</strong>. Ingat: fiksi bersumber dari
        imajinasi pengarang, nonfiksi dari fakta dan data nyata.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {kartu.map((k, i) => {
          const p = pilihan[i];
          return (
            <li key={k.teks} className="flex flex-col gap-3 rounded-2xl border-2 border-kayu bg-white p-4">
              <p className="font-bold">{k.teks}</p>
              <div className="mt-auto flex gap-2" role="group" aria-label={`Pilih jenis untuk: ${k.teks}`}>
                {(["Fiksi", "Nonfiksi"] as const).map((j) => (
                  <button
                    key={j}
                    type="button"
                    aria-pressed={p === j}
                    onClick={() => setPilihan((s) => s.map((v, x) => (x === i ? j : v)))}
                    className={cn(
                      "stiker min-h-11 flex-1 rounded-xl px-3 font-bold",
                      p === j ? (j === "Fiksi" ? "bg-sungai text-white" : "bg-lampu") : "bg-pasir",
                    )}
                  >
                    {j}
                  </button>
                ))}
              </div>
              {p ? <UmpanBalik benar={p === k.jawab}>{k.alasan}</UmpanBalik> : null}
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
