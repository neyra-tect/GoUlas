"use client";

import Link from "next/link";
import { Check, ChevronDown, CircleAlert, LogIn, Save } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useLayanan, useLayananTerbaca, useSiswaAktif } from "@/lib/layanan-frontend";
import type { SubbabId } from "@/lib/subbab";

/* Kolom jawaban Tantangan Berpikir Kritis. Tersimpan otomatis ke akun siswa untuk diperiksa guru. */
export function JawabanTantangan({ id, pemandu, baris = 5 }: { id: SubbabId; pemandu?: string; baris?: number }) {
  const idKolom = useId();
  const idKet = useId();
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const simpan = useLayanan((s) => s.simpanTantangan);
  const data = aktif?.tantangan[id];
  const teksServer = data?.teks ?? "";

  const [draf, setDraf] = useState<string | null>(null);
  const [statusSimpan, setStatusSimpan] = useState<"diam" | "mengetik" | "tersimpan" | "gagal">("diam");
  const timerRef = useRef<number | null>(null);

  const nilaiTampil = draf !== null ? draf : terbaca ? teksServer : "";

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function ubah(teks: string) {
    setDraf(teks);
    if (!aktif) return;
    setStatusSimpan("mengetik");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(async () => {
      const ok = await simpan(id, teks);
      if (ok) {
        setDraf(null);
        setStatusSimpan("tersimpan");
      } else {
        setStatusSimpan("gagal");
      }
    }, 500);
  }

  async function simpanSekarang() {
    if (!aktif) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatusSimpan("mengetik");
    const ok = await simpan(id, nilaiTampil);
    if (ok) {
      setDraf(null);
      setStatusSimpan("tersimpan");
    } else {
      setStatusSimpan("gagal");
    }
  }

  return (
    <div className="max-w-[70ch] space-y-3">
      <label htmlFor={idKolom} className="block font-bold">
        Jawaban kalian
      </label>
      <textarea
        id={idKolom}
        aria-describedby={idKet}
        rows={baris}
        value={nilaiTampil}
        readOnly={!terbaca || !aktif}
        onChange={(e) => ubah(e.target.value)}
        placeholder={aktif ? pemandu : "Masuk terlebih dahulu untuk menulis dan mengirim jawaban."}
        className="kaca-tipis block w-full resize-y rounded-2xl px-4 py-3 leading-relaxed text-krem placeholder:text-redup"
      />
      <div id={idKet} className="flex flex-wrap items-center justify-between gap-2 text-sm text-redup">
        {aktif ? (
          <>
            <span className="inline-flex items-center gap-1.5" aria-live="polite">
              {statusSimpan === "gagal" ? (
                <CircleAlert className="size-4 text-bata" aria-hidden="true" />
              ) : (
                <Check className="size-4 text-jati" aria-hidden="true" />
              )}
              <span className={statusSimpan === "gagal" ? "font-semibold text-bata" : undefined}>
                {statusSimpan === "mengetik"
                  ? "Menyimpan jawaban…"
                  : statusSimpan === "gagal"
                    ? "Jawaban belum tersimpan. Periksa koneksi lalu tekan Simpan."
                    : statusSimpan === "tersimpan" || teksServer
                      ? "Tersimpan ke akunmu untuk diperiksa pengajar."
                      : "Jawabanmu otomatis tersimpan ke akun setelah diketik."}
              </span>
            </span>
            <button
              type="button"
              disabled={statusSimpan === "mengetik"}
              onClick={() => void simpanSekarang()}
              className="tombol tombol-kaca min-h-11 px-4 text-xs disabled:opacity-50"
            >
              <Save className="size-3.5" aria-hidden="true" />
              {statusSimpan === "mengetik" ? "Menyimpan…" : "Simpan"}
            </button>
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span>Masuk dengan Nama dan Sekolah agar jawaban tantanganmu terkirim ke pengajar.</span>
            <Link href={`/masuk?ke=/materi/${id}#ayo-mencoba`} className="tombol tombol-kaca min-h-11 px-4 text-xs">
              <LogIn className="size-3.5 text-emas" aria-hidden="true" />
              Masuk Akun
            </Link>
          </div>
        )}
      </div>

      {data && (data.skorGuru !== null || data.komentarGuru) ? (
        <div className="rounded-2xl border border-jati/35 bg-jati/10 p-4">
          <p className="label-kecil text-jati">Penilaian Pengajar</p>
          {data.skorGuru !== null ? (
            <p className="mt-1 font-bold text-krem">Skor Tantangan: {data.skorGuru} / 100</p>
          ) : null}
          {data.komentarGuru ? <p className="mt-1 text-krem/90">{data.komentarGuru}</p> : null}
        </div>
      ) : null}
    </div>
  );
}

/* Petunjuk jawaban disembunyikan dulu supaya siswa mencoba berpikir sendiri. */
export function PetunjukJawaban({ children }: { children: React.ReactNode }) {
  return (
    <details className="group max-w-[70ch] rounded-2xl border border-kabut/12">
      <summary className="flex min-h-11 list-none items-center gap-2 rounded-2xl px-4 py-2 font-semibold text-emas transition-colors hover:bg-kabut/5 [&::-webkit-details-marker]:hidden">
        <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        <span className="group-open:hidden">Lihat petunjuk jawaban</span>
        <span className="hidden group-open:inline">Sembunyikan petunjuk jawaban</span>
      </summary>
      <div className="px-4 pb-4 pt-1">{children}</div>
    </details>
  );
}
