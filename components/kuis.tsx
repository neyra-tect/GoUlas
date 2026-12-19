"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CircleCheck, CircleX, LogIn, RotateCcw, Send } from "lucide-react";
import { useState } from "react";
import type { KodeOpsi, PercobaanKuis } from "@/lib/kontrak";
import {
  kirimKuisFrontend,
  pratinjauKuisFrontend,
  skorTerakhirKuis,
  useLayananTerbaca,
  useSiswaAktif,
} from "@/lib/layanan-frontend";
import { ambilSoalPublik } from "@/lib/soal-publik";
import { warnaKelas, type Subbab } from "@/lib/subbab";
import { cn } from "@/lib/cn";

export function Kuis({ subbab, sesudah }: { subbab: Subbab; sesudah: Subbab | null }) {
  const soal = ambilSoalPublik(subbab.id);
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const tersimpan = aktif ? skorTerakhirKuis(aktif, subbab.id) : null;

  const [indeks, setIndeks] = useState(0);
  const [jawaban, setJawaban] = useState<Partial<Record<number, KodeOpsi>>>({});
  const [hasilLokal, setHasilLokal] = useState<PercobaanKuis | null>(null);
  const [modeUlang, setModeUlang] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  const [mengirim, setMengirim] = useState(false);

  const w = warnaKelas[subbab.warna];
  const hasilAktif = modeUlang ? null : (hasilLokal ?? tersimpan);
  const kini = soal[indeks];
  const terjawabCount = soal.filter((s) => Boolean(jawaban[s.nomor])).length;
  const semuaTerjawab = terjawabCount === soal.length;

  function pilihOpsi(nomor: number, kode: KodeOpsi) {
    setGalat(null);
    setJawaban((prev) => ({ ...prev, [nomor]: kode }));
  }

  async function kirim() {
    if (!semuaTerjawab) {
      const kosong = soal.find((s) => !jawaban[s.nomor]);
      if (kosong) {
        setIndeks(soal.findIndex((s) => s.nomor === kosong.nomor));
      }
      setGalat(`Masih ada ${soal.length - terjawabCount} soal yang belum dijawab.`);
      return;
    }

    setMengirim(true);
    setGalat(null);
    try {
      /* Belum masuk: skor dan pembahasan tetap tampil sebagai pratinjau, tetapi tidak disimpan. */
      const p = aktif ? await kirimKuisFrontend(subbab.id, jawaban) : await pratinjauKuisFrontend(subbab.id, jawaban);
      setHasilLokal(p);
      setModeUlang(false);
    } catch (e) {
      setGalat(e instanceof Error ? e.message : "Jawaban belum terkirim. Coba lagi.");
    } finally {
      setMengirim(false);
    }
  }

  function ulang() {
    setJawaban({});
    setIndeks(0);
    setGalat(null);
    setHasilLokal(null);
    setModeUlang(true);
  }

  if (hasilAktif) {
    return (
      <div className="space-y-5">
        {terbaca && !aktif ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emas/35 bg-emas/10 p-4">
            <p className="text-sm font-semibold text-krem">
              Kamu belum masuk akun. Skor pratinjau ini belum tersimpan ke sistem.
            </p>
            <Link href={`/masuk?ke=/materi/${subbab.id}`} className="tombol tombol-api min-h-11 text-sm">
              <LogIn className="size-4" aria-hidden="true" />
              Masuk untuk Simpan Nilai
            </Link>
          </div>
        ) : null}

        <div className={cn("rounded-3xl border p-6 sm:p-7", w.garis, w.latar)}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className={cn("label-kecil", w.teks)}>Hasil Latihan Subbab {subbab.huruf}</p>
              <p className="mt-2 font-serif text-4xl font-medium">
                Skor {hasilAktif.skor}
                <span className="ml-2 text-lg font-normal text-redup">/ 100</span>
              </p>
              <p className="mt-1 text-krem/85">
                Benar <strong>{hasilAktif.benar}</strong> dari <strong>{hasilAktif.total}</strong> soal.
                {aktif ? " Progres subbab tercatat dan lentera menyala otomatis." : ""}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={ulang} className="tombol tombol-kaca min-h-11 text-sm">
                <RotateCcw className="size-4" aria-hidden="true" />
                Coba Lagi
              </button>
              <Link
                href={sesudah ? `/materi/${sesudah.id}` : "/ruang-menulis"}
                className="tombol tombol-api min-h-11 text-sm"
              >
                {sesudah ? `Lanjut Subbab ${sesudah.huruf}` : "Buka Ruang Menulis"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-serif text-xl font-medium">Pembahasan tiap soal</h3>
          <ol className="space-y-3">
            {hasilAktif.hasilPerSoal.map((h) => (
              <li
                key={h.nomor}
                className={cn(
                  "rounded-2xl border p-4 sm:p-5",
                  h.benar ? "border-jati/35 bg-jati/8" : "border-bata/35 bg-bata/8",
                )}
              >
                <div className="flex items-start gap-2.5">
                  {h.benar ? (
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-jati" aria-hidden="true" />
                  ) : (
                    <CircleX className="mt-0.5 size-5 shrink-0 text-bata" aria-hidden="true" />
                  )}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="font-semibold">
                      {h.nomor}. {h.teks}
                    </p>
                    <p className="text-sm">
                      Jawabanmu: <strong>{h.pilihanSiswa ?? "-"}</strong>
                      {!h.benar ? (
                        <>
                          {" "}
                          · Kunci: <strong className="text-jati">{h.kunci}</strong>
                        </>
                      ) : null}
                    </p>
                    <p className="text-[15px] text-krem/85">{h.pembahasan}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {terbaca && !aktif ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emas/35 bg-emas/10 p-4">
          <p className="text-sm text-krem">
            Masuk dengan Nama dan Sekolah agar skor kuis ini otomatis tersimpan ke sistem dan menyalakan lenteramu.
          </p>
          <Link href={`/masuk?ke=/materi/${subbab.id}`} className="tombol tombol-kaca min-h-11 text-sm">
            <LogIn className="size-4 text-emas" aria-hidden="true" />
            Masuk Akun
          </Link>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-redup">
          Soal {indeks + 1} dari {soal.length} ({terjawabCount}/{soal.length} terjawab)
        </p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih nomor soal">
          {soal.map((s, i) => {
            const aktifSoal = i === indeks;
            const diisi = Boolean(jawaban[s.nomor]);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndeks(i)}
                aria-current={aktifSoal ? "step" : undefined}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-full border text-sm font-bold transition-colors",
                  aktifSoal
                    ? cn("border-transparent", w.isi)
                    : diisi
                      ? "border-jati/50 bg-jati/15 text-jati"
                      : "border-kabut/15 text-redup hover:border-kabut/30 hover:text-krem",
                )}
              >
                {s.nomor}
                <span className="sr-only">{diisi ? " (sudah dijawab)" : " (belum dijawab)"}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="kaca-tipis space-y-4 rounded-3xl p-5 sm:p-6">
        <p className="font-serif text-xl leading-snug sm:text-2xl">
          {kini.nomor}. {kini.teks}
        </p>

        <div className="grid gap-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${kini.nomor}`}>
          {kini.pilihan.map((op) => {
            const terpilih = jawaban[kini.nomor] === op.kode;
            return (
              <button
                key={op.kode}
                type="button"
                role="radio"
                aria-checked={terpilih}
                onClick={() => pilihOpsi(kini.nomor, op.kode)}
                className={cn(
                  "flex min-h-12 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors",
                  terpilih
                    ? cn("border-2", w.garis, w.latar, "text-krem")
                    : "border-kabut/12 bg-kabut/3 text-krem/90 hover:border-kabut/30 hover:bg-kabut/6",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                    terpilih ? w.isi : "bg-kabut/10 text-krem",
                  )}
                >
                  {terpilih ? <Check className="size-4" aria-hidden="true" /> : op.kode}
                </span>
                <span className="flex-1">{op.teks}</span>
              </button>
            );
          })}
        </div>
      </div>

      {galat ? (
        <p role="alert" className="rounded-xl border border-bata/40 bg-bata/10 px-4 py-2.5 text-sm font-semibold text-bata">
          {galat}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIndeks((i) => Math.max(0, i - 1))}
          disabled={indeks === 0}
          className="tombol tombol-kaca min-h-11 text-sm disabled:opacity-40"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Soal Sebelumnya
        </button>

        <div className="flex flex-wrap gap-2">
          {indeks < soal.length - 1 ? (
            <button
              type="button"
              onClick={() => setIndeks((i) => Math.min(soal.length - 1, i + 1))}
              className="tombol tombol-kaca min-h-11 text-sm"
            >
              Soal Berikutnya
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={kirim}
            disabled={mengirim}
            className={cn("tombol min-h-11 text-sm disabled:opacity-60", semuaTerjawab ? "tombol-api" : "tombol-kaca")}
          >
            <Send className="size-4" aria-hidden="true" />
            {mengirim ? "Mengirim…" : "Kirim Jawaban"}
          </button>
        </div>
      </div>
    </div>
  );
}
