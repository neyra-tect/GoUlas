"use client";

import { create } from "zustand";
import { KUNCI_TEMA as KUNCI } from "./tema-skrip";

export type Tema = "malam" | "siang" | "sore";

/* Tema menurut jam perangkat: siang 06.00–14.59, sore 15.00–17.59, malam 18.00–05.59. */
export function temaJam(jam = new Date().getHours()): Tema {
  if (jam >= 6 && jam < 15) return "siang";
  if (jam >= 15 && jam < 18) return "sore";
  return "malam";
}

type TemaState = {
  /* null berarti mengikuti jam. */
  pilihan: Tema | null;
  tema: Tema;
  siap: boolean;
  mulai: () => void;
  atur: (pilihan: Tema | null) => void;
};

function bacaPilihan(): Tema | null {
  try {
    const p = localStorage.getItem(KUNCI);
    return p === "malam" || p === "siang" || p === "sore" ? p : null;
  } catch {
    return null;
  }
}

export const useTema = create<TemaState>()((set) => ({
  pilihan: null,
  tema: "malam",
  siap: false,
  mulai: () => {
    const pilihan = bacaPilihan();
    const dariSkrip = document.documentElement.dataset.tema as Tema | undefined;
    set({ pilihan, tema: dariSkrip ?? pilihan ?? temaJam(), siap: true });
  },
  atur: (pilihan) => {
    try {
      if (pilihan) localStorage.setItem(KUNCI, pilihan);
      else localStorage.removeItem(KUNCI);
    } catch {
      /* Tanpa localStorage, tema tetap berganti untuk kunjungan ini saja. */
    }
    const tema = pilihan ?? temaJam();
    document.documentElement.dataset.tema = tema;
    set({ pilihan, tema });
  },
}));
