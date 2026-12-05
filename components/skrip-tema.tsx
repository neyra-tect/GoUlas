"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";
import { skripTema } from "@/lib/tema-skrip";

/*
 * Memasang tema sebelum halaman digambar. Skrip disisipkan ke HTML oleh Next.js, di luar pohon yang dicocokkan React,
 * jadi skrip tambahan dari ekstensi browser di <head> tidak menimbulkan galat hidrasi.
 * Cukup sekali di dokumen pertama: atribut data-tema di <html> tetap ada saat berpindah halaman.
 */
export function SkripTema() {
  const sudah = useRef(false);
  useServerInsertedHTML(() => {
    if (sudah.current) return null;
    sudah.current = true;
    return <script dangerouslySetInnerHTML={{ __html: skripTema }} />;
  });
  return null;
}
