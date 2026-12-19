"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, CircleCheck, CircleX, Download, RefreshCw, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { kolomResensi, type AspekRubrikId, type NilaiRubrik } from "@/lib/kontrak";
import {
  skorTerakhirKuis,
  skorTerbaikKuis,
  unduhCsvRekap,
  useLayanan,
  useLayananTerbaca,
} from "@/lib/layanan-frontend";
import { hitungTotalRubrik, rubrikAwal, rubrikResensi } from "@/lib/rubrik";
import { daftarSubbab, warnaKelas, type SubbabId } from "@/lib/subbab";
import { cn } from "@/lib/cn";

function FormNilaiTantangan({
  siswaId,
  subbabId,
  skorAwal,
  komentarAwal,
  sudahDijawab,
}: {
  siswaId: string;
  subbabId: SubbabId;
  skorAwal: number | null;
  komentarAwal: string;
  sudahDijawab: boolean;
}) {
  const simpanNilaiTantangan = useLayanan((s) => s.simpanNilaiTantangan);
  const [skorEdit, setSkorEdit] = useState<string | null>(null);
  const [komentarEdit, setKomentarEdit] = useState<string | null>(null);
  const [status, setStatus] = useState<"diam" | "menyimpan" | "tersimpan">("diam");
  const [galat, setGalat] = useState<string | null>(null);

  const skor = skorEdit ?? (skorAwal !== null ? String(skorAwal) : "");
  const komentar = komentarEdit ?? komentarAwal;

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    if (!sudahDijawab) return;
    const angka = skor.trim() === "" ? null : Math.max(0, Math.min(100, Math.round(Number(skor))));
    if (angka !== null && Number.isNaN(angka)) {
      setGalat("Skor harus berupa angka 0–100.");
      return;
    }
    setStatus("menyimpan");
    setGalat(null);
    const res = await simpanNilaiTantangan(siswaId, subbabId, angka, komentar.trim());
    if (!res.ok) {
      setStatus("diam");
      setGalat(res.pesan ?? "Nilai tantangan belum tersimpan.");
      return;
    }
    setSkorEdit(null);
    setKomentarEdit(null);
    setStatus("tersimpan");
    window.setTimeout(() => setStatus("diam"), 2500);
  }

  return (
    <form onSubmit={simpan} className="mt-3 space-y-2 border-t border-kabut/10 pt-3">
      <div className="grid gap-3 sm:grid-cols-[8rem_1fr_auto] sm:items-end">
        <div>
          <label htmlFor={`skor-${subbabId}`} className="block text-xs font-bold text-redup">
            Skor (0-100)
          </label>
          <input
            id={`skor-${subbabId}`}
            type="number"
            min={0}
            max={100}
            disabled={!sudahDijawab}
            value={skor}
            onChange={(e) => setSkorEdit(e.target.value)}
            placeholder="0-100"
            className="mt-1 block min-h-11 w-full rounded-xl border border-kabut/15 bg-malam/35 px-3 text-krem disabled:opacity-45"
          />
        </div>
        <div>
          <label htmlFor={`kom-${subbabId}`} className="block text-xs font-bold text-redup">
            Komentar pengajar
          </label>
          <input
            id={`kom-${subbabId}`}
            type="text"
            disabled={!sudahDijawab}
            value={komentar}
            onChange={(e) => setKomentarEdit(e.target.value)}
            placeholder={sudahDijawab ? "Beri masukan singkat untuk jawaban siswa…" : "Menunggu jawaban siswa"}
            className="mt-1 block min-h-11 w-full rounded-xl border border-kabut/15 bg-malam/35 px-3 text-krem placeholder:text-redup/65 disabled:opacity-45"
          />
        </div>
        <button
          type="submit"
          disabled={!sudahDijawab || status === "menyimpan"}
          className="tombol tombol-kaca min-h-11 px-4 text-xs disabled:opacity-45"
        >
          {status === "tersimpan" ? (
            <Check className="size-4 text-jati" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          {status === "menyimpan" ? "Menyimpan…" : status === "tersimpan" ? "Tersimpan" : "Simpan Nilai"}
        </button>
      </div>
      {galat ? (
        <p role="alert" className="text-xs font-semibold text-bata">
          {galat}
        </p>
      ) : null}
    </form>
  );
}

export function GuruDetailSiswa() {
  const idSiswa = useSearchParams().get("id");
  const router = useRouter();
  const terbaca = useLayananTerbaca();
  const guruMasuk = useLayanan((s) => s.guruMasuk);
  const rekap = useLayanan((s) => (idSiswa ? s.daftarSiswa[idSiswa] : undefined));
  const muatDetailSiswa = useLayanan((s) => s.muatDetailSiswa);
  const simpanNilaiResensi = useLayanan((s) => s.simpanNilaiResensi);

  const [rubrikEdit, setRubrikEdit] = useState<NilaiRubrik | null>(null);
  const [komentarEdit, setKomentarEdit] = useState<string | null>(null);
  const [statusResensi, setStatusResensi] = useState<"diam" | "menyimpan" | "tersimpan">("diam");
  const [galatResensi, setGalatResensi] = useState<string | null>(null);
  const [selesaiCekId, setSelesaiCekId] = useState<string | null>(null);
  const [menyegarkan, setMenyegarkan] = useState(false);

  useEffect(() => {
    if (terbaca && !guruMasuk) {
      router.replace("/guru/masuk");
    }
  }, [terbaca, guruMasuk, router]);

  /* Selalu ambil data terbaru siswa ini dari server (mount, fokus tab, dan berkala tiap 10 detik). */
  useEffect(() => {
    if (!terbaca || !guruMasuk || !idSiswa) return;
    let aktif = true;
    void muatDetailSiswa(idSiswa).finally(() => {
      if (aktif) setSelesaiCekId(idSiswa);
    });

    const segarkanBilaAktif = () => {
      if (document.visibilityState === "visible") {
        void muatDetailSiswa(idSiswa);
      }
    };
    const interval = window.setInterval(segarkanBilaAktif, 10000);
    window.addEventListener("focus", segarkanBilaAktif);
    document.addEventListener("visibilitychange", segarkanBilaAktif);

    return () => {
      aktif = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", segarkanBilaAktif);
      document.removeEventListener("visibilitychange", segarkanBilaAktif);
    };
  }, [terbaca, guruMasuk, idSiswa, muatDetailSiswa]);

  const rubrik = rubrikEdit ?? rekap?.resensi.nilaiRubrik ?? rubrikAwal();
  const komentarResensi = komentarEdit ?? rekap?.resensi.komentarGuru ?? "";
  const memuatAwal = Boolean(idSiswa && guruMasuk && !rekap && selesaiCekId !== idSiswa);

  if (!terbaca || memuatAwal) {
    return <p className="py-10 text-center text-redup">Memuat detail siswa…</p>;
  }

  if (!guruMasuk) {
    return (
      <div className="kaca-tipis mx-auto max-w-md rounded-3xl p-6 text-center">
        <p className="font-semibold">Akses halaman ini memerlukan login pengajar.</p>
        <Link href="/guru/masuk" className="tombol tombol-api mt-4 min-h-11 text-sm">
          Masuk Dasbor Pengajar
        </Link>
      </div>
    );
  }

  if (!rekap) {
    return (
      <div className="kaca-tipis mx-auto max-w-md rounded-3xl p-6 text-center">
        <p className="font-serif text-xl">Data siswa tidak ditemukan.</p>
        <Link href="/guru" className="tombol tombol-kaca mt-4 min-h-11 text-sm">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Kembali ke Dasbor Pengajar
        </Link>
      </div>
    );
  }

  const totalHitung = hitungTotalRubrik(rubrik);
  const resensiSiapDinilai = rekap.resensi.status === "dikirim";

  function pilihAspek(id: AspekRubrikId, nilai: number) {
    setRubrikEdit({ ...rubrik, [id]: nilai });
  }

  async function simpanRubrik(e: React.FormEvent) {
    e.preventDefault();
    if (!rekap || !resensiSiapDinilai) return;
    setStatusResensi("menyimpan");
    setGalatResensi(null);
    const res = await simpanNilaiResensi(rekap.siswa.id, rubrik, komentarResensi.trim());
    if (!res.ok) {
      setStatusResensi("diam");
      setGalatResensi(res.pesan ?? "Nilai resensi belum tersimpan.");
      return;
    }
    setRubrikEdit(null);
    setKomentarEdit(null);
    setStatusResensi("tersimpan");
    window.setTimeout(() => setStatusResensi("diam"), 2500);
  }

  async function segarkanManual() {
    if (!idSiswa) return;
    setMenyegarkan(true);
    await muatDetailSiswa(idSiswa);
    setMenyegarkan(false);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/guru" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-redup hover:text-krem">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Kembali ke Daftar Siswa
          </Link>
          <h2 className="mt-1 font-serif text-3xl font-medium">{rekap.siswa.nama}</h2>
          <p className="text-redup">{rekap.siswa.sekolah}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={menyegarkan}
            onClick={() => void segarkanManual()}
            className="tombol tombol-kaca min-h-11 text-sm disabled:opacity-50"
          >
            <RefreshCw className={cn("size-4", menyegarkan && "animate-spin")} aria-hidden="true" />
            {menyegarkan ? "Memperbarui…" : "Segarkan"}
          </button>
          <button
            type="button"
            onClick={() => unduhCsvRekap([rekap], `nilai-${rekap.siswa.id}.csv`)}
            className="tombol tombol-kaca min-h-11 text-sm"
          >
            <Download className="size-4" aria-hidden="true" />
            Ekspor CSV Siswa Ini
          </button>
        </div>
      </div>

      <section aria-labelledby="bagian-kuis" className="space-y-3">
        <h3 id="bagian-kuis" className="font-serif text-2xl font-medium">
          1. Hasil Kuis Subbab A–E
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {daftarSubbab.map((sb) => {
            const w = warnaKelas[sb.warna];
            const terbaik = skorTerbaikKuis(rekap, sb.id);
            const terakhir = skorTerakhirKuis(rekap, sb.id);
            const jml = rekap.kuis[sb.id]?.length ?? 0;
            return (
              <div key={sb.id} className="kaca-tipis rounded-2xl p-4">
                <p className={cn("label-kecil", w.teks)}>Subbab {sb.huruf}</p>
                <p className="mt-1 font-serif text-3xl">{terbaik ?? "-"}</p>
                <p className="mt-1 text-xs text-redup">
                  {jml > 0 ? `${jml}x percobaan · terakhir ${terakhir?.skor ?? "-"}` : "Belum dikerjakan"}
                </p>
              </div>
            );
          })}
        </div>

        <div className="space-y-2">
          {daftarSubbab.map((sb) => {
            const terakhir = skorTerakhirKuis(rekap, sb.id);
            if (!terakhir) return null;
            return (
              <details key={sb.id} className="kaca-tipis rounded-2xl p-4">
                <summary className="cursor-pointer font-semibold text-krem">
                  Rincian jawaban terakhir Subbab {sb.huruf}: {terakhir.benar}/{terakhir.total} benar (Skor {terakhir.skor})
                </summary>
                <ol className="mt-3 space-y-2 text-sm">
                  {terakhir.hasilPerSoal.map((h) => (
                    <li key={h.nomor} className="flex items-start gap-2 rounded-xl bg-kabut/4 p-2.5">
                      {h.benar ? (
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-jati" aria-hidden="true" />
                      ) : (
                        <CircleX className="mt-0.5 size-4 shrink-0 text-bata" aria-hidden="true" />
                      )}
                      <div>
                        <p className="font-semibold">
                          {h.nomor}. {h.teks}
                        </p>
                        <p className="text-redup">
                          Dipilih: <strong className="text-krem">{h.pilihanSiswa ?? "-"}</strong> · Kunci:{" "}
                          <strong className="text-jati">{h.kunci}</strong>
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </details>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="bagian-tantangan" className="space-y-3">
        <h3 id="bagian-tantangan" className="font-serif text-2xl font-medium">
          2. Jawaban Tantangan Berpikir Kritis
        </h3>
        <div className="space-y-3">
          {daftarSubbab.map((sb) => {
            const t = rekap.tantangan[sb.id];
            return (
              <div key={sb.id} className="kaca-tipis rounded-2xl p-4 sm:p-5">
                <p className={cn("label-kecil", warnaKelas[sb.warna].teks)}>
                  Subbab {sb.huruf} · {sb.judul}
                </p>
                {t?.teks.trim() ? (
                  <p className="mt-2 whitespace-pre-wrap rounded-xl bg-malam/35 p-3.5 text-krem">{t.teks}</p>
                ) : (
                  <p className="mt-2 text-sm italic text-redup">Siswa belum mengisi tantangan subbab ini.</p>
                )}
                <FormNilaiTantangan
                  siswaId={rekap.siswa.id}
                  subbabId={sb.id}
                  skorAwal={t?.skorGuru ?? null}
                  komentarAwal={t?.komentarGuru ?? ""}
                  sudahDijawab={Boolean(t?.teks.trim())}
                />
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="bagian-resensi" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="bagian-resensi" className="font-serif text-2xl font-medium">
            3. Resensi Siswa & Rubrik Penilaian
          </h3>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-bold",
              rekap.resensi.status === "dikirim"
                ? "bg-jati/15 text-jati"
                : rekap.resensi.status === "draf"
                  ? "bg-emas/15 text-emas"
                  : "bg-kabut/8 text-redup",
            )}
          >
            Status: {rekap.resensi.status}
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {kolomResensi.map((k, i) => {
            const isi = rekap.resensi.isian[k.kunci];
            return (
              <div key={k.kunci} className="kaca-tipis rounded-2xl p-4">
                <p className="label-kecil text-api">
                  {i + 1}. {k.nama}
                </p>
                {isi.trim() ? (
                  <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-krem">{isi}</p>
                ) : (
                  <p className="mt-2 text-sm italic text-redup">Belum diisi.</p>
                )}
              </div>
            );
          })}
        </div>

        <form onSubmit={simpanRubrik} className="rounded-3xl border border-emas/35 bg-emas/6 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="label-kecil text-emas">Form Rubrik Resensi</p>
              <p className="mt-1 font-serif text-2xl font-medium">
                Skor Total: {totalHitung.skala100} / 100{" "}
                <span className="text-base font-normal text-redup">
                  ({totalHitung.mentah}/{totalHitung.maksimal} poin)
                </span>
              </p>
            </div>
            {rekap.resensi.total !== null ? (
              <span className="rounded-full bg-jati/15 px-3 py-1 text-xs font-bold text-jati">
                {rekap.resensi.nilaiRubrik ? "Nilai pengajar" : "Nilai sistem"}: {rekap.resensi.total}
              </span>
            ) : null}
          </div>

          {!rekap.resensi.nilaiRubrik && rekap.resensi.total !== null ? (
            <p className="text-sm text-redup">
              Sistem memberi {rekap.resensi.total} karena kedelapan unsur resensi sudah termuat. Sistem tidak memeriksa
              kebenaran isinya. Ubah rubrik bila nilainya perlu disesuaikan. Setelah disimpan, siswa tidak bisa mengedit
              resensinya lagi.
            </p>
          ) : null}

          <div className="space-y-4">
            {rubrikResensi.map((aspek) => {
              const dipilih = rubrik[aspek.id];
              return (
                <div key={aspek.id} className="kaca-tipis rounded-2xl p-4">
                  <p className="font-serif text-lg font-medium">{aspek.nama}</p>
                  <p className="text-sm text-redup">{aspek.deskripsi}</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="radiogroup" aria-label={aspek.nama}>
                    {aspek.level.map((lv) => {
                      const aktif = dipilih === lv.skor;
                      return (
                        <button
                          key={lv.skor}
                          type="button"
                          role="radio"
                          aria-checked={aktif}
                          onClick={() => pilihAspek(aspek.id, lv.skor)}
                          className={cn(
                            "flex flex-col items-start rounded-xl border p-3 text-left text-sm transition-colors",
                            aktif
                              ? "border-emas bg-emas/15 text-krem"
                              : "border-kabut/12 bg-kabut/4 text-redup hover:border-kabut/30 hover:text-krem",
                          )}
                        >
                          <span className="font-bold text-emas">Skor {lv.skor}</span>
                          <span className="mt-1 text-xs leading-relaxed">{lv.ket}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <label htmlFor="komentar-resensi" className="block text-sm font-bold text-krem">
              Komentar & umpan balik pengajar
            </label>
            <textarea
              id="komentar-resensi"
              rows={3}
              value={komentarResensi}
              onChange={(e) => setKomentarEdit(e.target.value)}
              placeholder="Tulis apresiasi dan saran perbaikan untuk resensi siswa…"
              className="kaca-tipis mt-2 block w-full resize-y rounded-2xl px-4 py-3 text-krem placeholder:text-redup/70"
            />
          </div>

          <div className="space-y-2">
            {galatResensi ? (
              <p role="alert" className="rounded-xl border border-bata/40 bg-bata/10 px-4 py-2.5 text-sm font-semibold text-bata">
                {galatResensi}
              </p>
            ) : null}
            {!resensiSiapDinilai ? (
              <p className="rounded-xl border border-emas/35 bg-emas/10 px-4 py-2.5 text-sm text-krem">
                Resensi belum dapat dinilai karena siswa belum menekan <strong>Kirim Resensi</strong> (status saat ini:{" "}
                <strong>{rekap.resensi.status}</strong>).
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={!resensiSiapDinilai || statusResensi === "menyimpan"}
                className="tombol tombol-api min-h-12 disabled:opacity-45"
              >
                {statusResensi === "tersimpan" ? (
                  <Check className="size-5" aria-hidden="true" />
                ) : (
                  <Save className="size-5" aria-hidden="true" />
                )}
                {statusResensi === "menyimpan"
                  ? "Menyimpan…"
                  : statusResensi === "tersimpan"
                    ? "Nilai Resensi Tersimpan"
                    : "Simpan Nilai Resensi"}
              </button>
              <span className="text-sm text-redup" aria-live="polite">
                {statusResensi === "tersimpan" ? "Nilai dan komentar langsung terlihat di akun siswa." : ""}
              </span>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
