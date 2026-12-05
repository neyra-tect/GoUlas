import { Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/*
 * Bahan untuk <Panggung>: isi halaman dipecah menjadi bab, dan tiap bab menjadi blok-blok kecil.
 * Panggung lalu menyusun blok itu ke dalam layar setinggi layar perangkat, sehingga halaman tidak perlu digulir.
 * Modul ini sengaja tanpa "use client" agar bisa dipakai di halaman server.
 */

export type Blok = {
  isi: ReactNode;
  /* Subjudul tidak boleh tertinggal sendirian di bawah layar; ia ikut pindah bersama blok sesudahnya. */
  ikat: boolean;
  /* Butir kisi menempati satu kolom; blok lain selebar penuh. */
  kisi: boolean;
};

export type Bab = {
  id: string;
  label: string;
  judul: string;
  ikon?: ReactNode;
  blok: Blok[];
  /* Kelas kolom untuk butir <Kisi>, misalnya "sm:grid-cols-2". */
  kolom?: string;
  /* Bab dibungkus lembar kertas, untuk bacaan cerita. */
  kertas?: boolean;
};

export type Tujuan = { href: string; label: string };

/* Penanda: setiap anak <Kisi> menjadi satu butir kisi yang boleh terpisah ke layar berikutnya. */
export function Kisi({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

function ratakan(node: ReactNode, kisi: boolean, hasil: Blok[]) {
  if (node === null || node === undefined || typeof node === "boolean" || node === "") return;
  if (Array.isArray(node)) {
    node.forEach((n) => ratakan(n, kisi, hasil));
    return;
  }
  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (el.type === Fragment) return ratakan(el.props.children, kisi, hasil);
    if (el.type === Kisi) return ratakan(el.props.children, true, hasil);
    hasil.push({ isi: cloneElement(el, { key: `b${hasil.length}` }), ikat: el.type === "h3", kisi });
    return;
  }
  hasil.push({ isi: node, ikat: false, kisi });
}

export function bab(
  id: string,
  label: string,
  judul: string,
  isi: ReactNode,
  opsi: { ikon?: ReactNode; kolom?: string; kertas?: boolean } = {},
): Bab {
  const blok: Blok[] = [];
  ratakan(isi, false, blok);
  return { id, label, judul, blok, ...opsi };
}
