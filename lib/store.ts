"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { checklistRevisi, type SubbabId } from "./subbab";

type GoUlasState = {
  selesai: Partial<Record<SubbabId, boolean>>;
  jedaAnimasi: boolean;
  checklist: boolean[];
  tandaiSelesai: (id: SubbabId) => void;
  aturJeda: (jeda: boolean) => void;
  centang: (i: number) => void;
  ulangProgres: () => void;
};

const checklistKosong = () => checklistRevisi.map(() => false);

export const useGoUlas = create<GoUlasState>()(
  persist(
    (set) => ({
      selesai: {},
      jedaAnimasi: false,
      checklist: checklistKosong(),
      tandaiSelesai: (id) => set((s) => ({ selesai: { ...s.selesai, [id]: true } })),
      aturJeda: (jeda) => set({ jedaAnimasi: jeda }),
      centang: (i) =>
        set((s) => ({ checklist: s.checklist.map((v, j) => (j === i ? !v : v)) })),
      ulangProgres: () => set({ selesai: {}, checklist: checklistKosong() }),
    }),
    {
      name: "goulas",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ selesai, jedaAnimasi, checklist }) => ({ selesai, jedaAnimasi, checklist }),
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
