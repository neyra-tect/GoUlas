"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { checklistRevisi } from "./subbab";

type GoUlasState = {
  jedaAnimasi: boolean;
  checklist: boolean[];
  aturJeda: (jeda: boolean) => void;
  centang: (i: number) => void;
};

const checklistKosong = () => checklistRevisi.map(() => false);

/* Jawaban Tantangan dari versi sebelum ada akun, menunggu dipindah ke server. */
export const KUNCI_TANTANGAN_LAMA = "goulas_tantangan_lama";

/*
 * Store UI lokal: hanya menyimpan preferensi tampilan (jeda animasi) dan checklist revisi.
 * Identitas akun, progres belajar, jawaban kuis, tantangan, dan resensi dikelola oleh layanan akun/server.
 */
export const useGoUlas = create<GoUlasState>()(
  persist(
    (set) => ({
      jedaAnimasi: false,
      checklist: checklistKosong(),
      aturJeda: (jeda) => set({ jedaAnimasi: jeda }),
      centang: (i) =>
        set((s) => ({ checklist: s.checklist.map((v, j) => (j === i ? !v : v)) })),
    }),
    {
      name: "goulas",
      version: 2,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ jedaAnimasi, checklist }) => ({ jedaAnimasi, checklist }),
      /*
       * Versi 1 juga menyimpan progres dan jawaban Tantangan di perangkat. Preferensi dipertahankan.
       * Jawaban Tantangan dititipkan ke kunci terpisah karena store ini akan menulis ulang "goulas" tanpanya;
       * lib/layanan-frontend.ts memindahkannya ke akun siswa saat masuk.
       */
      migrate: (lama, versi) => {
        const s = (lama ?? {}) as { jedaAnimasi?: unknown; checklist?: unknown; tantangan?: unknown };
        if (versi < 2 && s.tantangan && typeof s.tantangan === "object") {
          try {
            localStorage.setItem(KUNCI_TANTANGAN_LAMA, JSON.stringify(s.tantangan));
          } catch {
            /* localStorage penuh atau diblokir: jawaban lama tidak bisa dipindah. */
          }
        }
        const checklist =
          Array.isArray(s.checklist) && s.checklist.length === checklistRevisi.length
            ? s.checklist.map(Boolean)
            : checklistKosong();
        return { jedaAnimasi: s.jedaAnimasi === true, checklist } as GoUlasState;
      },
    },
  ),
);

const langganan = (cb: () => void) => useGoUlas.persist.onFinishHydration(cb);

/* Nilai dari localStorage baru dipakai setelah halaman terpasang, supaya HTML server dan klien sama. */
export function useSudahTerbaca() {
  return useSyncExternalStore(
    langganan,
    () => useGoUlas.persist.hasHydrated(),
    () => false,
  );
}
