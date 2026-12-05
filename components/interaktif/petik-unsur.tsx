"use client";

import { useState } from "react";
import { Skor, UmpanBalik } from "./umpan-balik";
import { cn } from "@/lib/cn";

type Unsur = "Tokoh" | "Latar" | "Tema" | "Alur";
const pilihanUnsur: Unsur[] = ["Tokoh", "Latar", "Tema", "Alur"];

const kutipan: { teks: string; jawab: Unsur; alasan: string }[] = [
  {
    teks: "Rajanya, Prabu Anglingdarma, dikenal bijaksana, sakti, dan gemar bertapa.",
    jawab: "Tokoh",
    alasan: "Penulis menjelaskan watak Anglingdarma secara langsung. Itu penokohan.",
  },
  {
    teks: "Pada zaman dahulu, di sebelah utara Pegunungan Kendeng, berdiri sebuah kerajaan bernama Malowopati.",
    jawab: "Latar",
    alasan: "“Pada zaman dahulu” menunjukkan waktu, “Pegunungan Kendeng” dan “Malowopati” menunjukkan tempat.",
  },
  {
    teks: "Batikmadrim mengakui kekalahannya dengan jujur dan berjanji mengabdi.",
    jawab: "Tokoh",
    alasan: "Watak jujur dan setia Batikmadrim terlihat dari perbuatannya.",
  },
  {
    teks: "Sang Resi merestui, dan pesta pernikahan pun berlangsung meriah.",
    jawab: "Latar",
    alasan: "Kata “meriah” menggambarkan suasana, salah satu jenis latar.",
  },
  {
    teks: "Karena kesetiaan itu, Anglingdarma menyebutnya “Ibu Negara” atau Bojonegara.",
    jawab: "Tema",
    alasan: "Seluruh cerita mengarah pada kesetiaan dan pengorbanan. Itulah gagasan pokoknya.",
  },
  {
    teks: "Anglingdarma berulang kali menasihatinya, tetapi pendiriannya tidak berubah.",
    jawab: "Alur",
    alasan: "Ini puncak masalah dalam cerita, yaitu tahap klimaks.",
  },
];

export function PetikUnsur() {
  const [jawab, setJawab] = useState<(Unsur | null)[]>(() => kutipan.map(() => null));
  const benar = jawab.filter((j, i) => j === kutipan[i].jawab).length;

  return (
    <div className="space-y-4">
      <p>Baca setiap petikan legenda, lalu pilih unsur yang paling tampak di dalamnya.</p>
      <ol className="space-y-3">
        {kutipan.map((k, i) => {
          const j = jawab[i];
          return (
            <li key={k.teks} className="kaca-tipis space-y-4 rounded-2xl p-5">
              <blockquote className="flex gap-3 font-serif text-lg italic leading-relaxed">
                <span aria-hidden="true" className="font-serif text-4xl leading-none text-jati">
                  “
                </span>
                <span>{k.teks}</span>
              </blockquote>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={`Unsur petikan ${i + 1}`}>
                {pilihanUnsur.map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={j === u}
                    onClick={() => setJawab((s) => s.map((v, x) => (x === i ? u : v)))}
                    className={cn(
                      "min-h-11 rounded-xl border px-3 font-bold transition-all",
                      j === u
                        ? "border-jati bg-jati text-malam shadow-[0_0_24px_-6px_rgb(95_211_154/0.8)]"
                        : "border-kabut/15 bg-kabut/4 hover:border-kabut/30",
                    )}
                  >
                    {u}
                  </button>
                ))}
              </div>
              {j ? <UmpanBalik benar={j === k.jawab}>{j === k.jawab ? k.alasan : `Coba lagi. Petunjuk: ${k.alasan}`}</UmpanBalik> : null}
            </li>
          );
        })}
      </ol>
      {jawab.some(Boolean) ? (
        <Skor benar={benar} total={kutipan.length} onUlang={() => setJawab(kutipan.map(() => null))} />
      ) : null}
    </div>
  );
}
