"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Download, LogOut, RefreshCw, Search } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import {
  skorTerbaikKuis,
  unduhCsvRekap,
  useLayanan,
  useLayananTerbaca,
} from "@/lib/layanan-frontend";
import { daftarSubbab } from "@/lib/subbab";
import { cn } from "@/lib/cn";

function formatJam(iso: string) {
  return new Date(iso).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function GuruDasbor() {
  const router = useRouter();
  const terbaca = useLayananTerbaca();
  const guruMasuk = useLayanan((s) => s.guruMasuk);
  const pengajar = useLayanan((s) => s.pengajar);
  const guruMemuat = useLayanan((s) => s.guruMemuat);
  const guruDiperbarui = useLayanan((s) => s.guruDiperbarui);
  const guruGalat = useLayanan((s) => s.guruGalat);
  const muatGuru = useLayanan((s) => s.muatGuru);
  const keluarGuru = useLayanan((s) => s.keluarGuru);
  const daftarSiswaMap = useLayanan((s) => s.daftarSiswa);

  const [cari, setCari] = useState("");
  const idCari = useId();

  useEffect(() => {
    if (terbaca && !guruMasuk) {
      router.replace("/guru/masuk");
    }
  }, [terbaca, guruMasuk, router]);

  /* Ambil data terbaru saat dasbor dibuka, saat tab kembali aktif, dan berkala tiap 10 detik. */
  useEffect(() => {
    if (!terbaca || !guruMasuk) return;
    void muatGuru({ senyap: Boolean(useLayanan.getState().guruDiperbarui) });

    const segarkanBilaAktif = () => {
      if (document.visibilityState === "visible") {
        void muatGuru({ senyap: true });
      }
    };
    const interval = window.setInterval(segarkanBilaAktif, 10000);
    window.addEventListener("focus", segarkanBilaAktif);
    document.addEventListener("visibilitychange", segarkanBilaAktif);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", segarkanBilaAktif);
      document.removeEventListener("visibilitychange", segarkanBilaAktif);
    };
  }, [terbaca, guruMasuk, muatGuru]);

  const semuaSiswa = useMemo(() => Object.values(daftarSiswaMap), [daftarSiswaMap]);
  const terfilter = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return q ? semuaSiswa.filter((r) => r.siswa.nama.toLowerCase().includes(q)) : semuaSiswa;
  }, [semuaSiswa, cari]);

  if (!terbaca) {
    return <p className="py-10 text-center text-redup">Memuat dasbor pengajar…</p>;
  }

  if (!guruMasuk) {
    return (
      <div className="kaca-tipis mx-auto max-w-md rounded-3xl p-6 text-center">
        <p className="font-semibold">Akses dasbor memerlukan login pengajar.</p>
        <Link href="/guru/masuk" className="tombol tombol-api mt-4 min-h-11 text-sm">
          Masuk Dasbor Pengajar
        </Link>
      </div>
    );
  }

  const resensiDikirim = terfilter.filter((r) => r.resensi.status === "dikirim").length;
  const menungguNilai = terfilter.filter((r) => r.resensi.status === "dikirim" && !r.resensi.nilaiRubrik).length;

  return (
    <div className="space-y-6">
      {pengajar ? (
        <p className="text-redup">
          <strong>{pengajar.nama}</strong>, {pengajar.sekolah}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-3">
          <div className="kaca-tipis rounded-2xl px-4 py-3">
            <p className="text-xs font-semibold text-redup">Siswa Ditampilkan</p>
            <p className="font-serif text-2xl text-krem">{terfilter.length}</p>
          </div>
          <div className="kaca-tipis rounded-2xl px-4 py-3">
            <p className="text-xs font-semibold text-redup">Resensi Dikirim</p>
            <p className="font-serif text-2xl text-jati">{resensiDikirim}</p>
          </div>
          <div className="kaca-tipis rounded-2xl px-4 py-3">
            <p className="text-xs font-semibold text-redup">Belum Dinilai Pengajar</p>
            <p className="font-serif text-2xl text-emas">{menungguNilai}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={guruMemuat}
            onClick={() => void muatGuru()}
            className="tombol tombol-kaca min-h-11 text-sm disabled:opacity-50"
          >
            <RefreshCw className={cn("size-4", guruMemuat && "animate-spin")} aria-hidden="true" />
            {guruMemuat ? "Memperbarui…" : "Segarkan"}
          </button>
          <button
            type="button"
            disabled={terfilter.length === 0}
            onClick={() => unduhCsvRekap(terfilter)}
            className="tombol tombol-api min-h-11 text-sm disabled:opacity-40"
          >
            <Download className="size-4" aria-hidden="true" />
            Ekspor CSV
          </button>
          <button
            type="button"
            onClick={() => {
              keluarGuru();
              router.push("/guru/masuk");
            }}
            className="tombol tombol-kaca min-h-11 text-sm"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Keluar Pengajar
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-redup">
        <p aria-live="polite">
          {guruDiperbarui
            ? `Sinkron otomatis tiap 10 detik · terakhir diperbarui ${formatJam(guruDiperbarui)}`
            : "Sinkron otomatis aktif saat dasbor terbuka."}
        </p>
        {guruGalat ? (
          <p role="alert" className="font-semibold text-bata">
            {guruGalat}
          </p>
        ) : null}
      </div>

      <div className="kaca-tipis rounded-2xl p-4">
        <div>
          <label htmlFor={idCari} className="block text-xs font-bold uppercase tracking-wider text-redup">
            Cari siswa
          </label>
          <div className="relative mt-1.5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-redup" aria-hidden="true" />
            <input
              id={idCari}
              type="search"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Ketik nama siswa…"
              className="block min-h-11 w-full rounded-xl border border-kabut/15 bg-malam/35 pl-10 pr-4 text-krem placeholder:text-redup/70"
            />
          </div>
        </div>
      </div>

      {terfilter.length === 0 ? (
        <div className="kaca-tipis rounded-3xl p-8 text-center">
          {semuaSiswa.length === 0 ? (
            <>
              <p className="font-serif text-xl">Belum ada siswa dari {pengajar?.sekolah ?? "sekolah Anda"}.</p>
              <p className="mt-1 text-sm text-redup">
                Siswa muncul di sini kalau mendaftar dengan nama sekolah yang sama. Periksa ejaannya bersama siswa.
              </p>
            </>
          ) : (
            <>
              <p className="font-serif text-xl">Tidak ada siswa bernama “{cari.trim()}”.</p>
              <p className="mt-1 text-sm text-redup">Coba ketik sebagian namanya saja.</p>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="kaca-tipis hidden overflow-x-auto rounded-2xl lg:block">
            <table className="w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">Rekap nilai siswa GoUlas</caption>
              <thead>
                <tr className="bg-kabut/5">
                  <th scope="col" className="label-kecil border-b border-kabut/10 px-4 py-3 text-emas">
                    Siswa
                  </th>
                  {daftarSubbab.map((sb) => (
                    <th key={sb.id} scope="col" className="label-kecil border-b border-kabut/10 px-3 py-3 text-center text-emas">
                      Kuis {sb.huruf}
                    </th>
                  ))}
                  <th scope="col" className="label-kecil border-b border-kabut/10 px-3 py-3 text-center text-emas">
                    Tantangan
                  </th>
                  <th scope="col" className="label-kecil border-b border-kabut/10 px-3 py-3 text-emas">
                    Resensi
                  </th>
                  <th scope="col" className="label-kecil border-b border-kabut/10 px-4 py-3 text-right text-emas">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {terfilter.map((r) => {
                  const jmlTantangan = daftarSubbab.filter(
                    (sb) => (r.tantangan[sb.id]?.teks.trim().length ?? 0) > 0,
                  ).length;
                  return (
                    <tr key={r.siswa.id} className="border-b border-kabut/6 align-middle last:border-0">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-krem">{r.siswa.nama}</p>
                        <p className="text-xs text-redup">{r.siswa.sekolah}</p>
                      </td>
                      {daftarSubbab.map((sb) => {
                        const skor = skorTerbaikKuis(r, sb.id);
                        return (
                          <td key={sb.id} className="px-3 py-3 text-center font-semibold">
                            {skor !== null ? (
                              <span className="text-krem">{skor}</span>
                            ) : (
                              <span className="text-redup">-</span>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-3 py-3 text-center text-sm text-redup">{jmlTantangan}/5</td>
                      <td className="px-3 py-3">
                        <span
                          className={cn(
                            "inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold",
                            r.resensi.total !== null
                              ? "bg-jati/15 text-jati"
                              : r.resensi.status === "dikirim"
                                ? "bg-emas/15 text-emas"
                                : "bg-kabut/8 text-redup",
                          )}
                        >
                          {r.resensi.total !== null
                            ? `${r.resensi.nilaiRubrik ? "Pengajar" : "Sistem"}: ${r.resensi.total}`
                            : r.resensi.status === "dikirim"
                              ? "Dikirim"
                              : r.resensi.status === "draf"
                                ? "Draf"
                                : "Belum"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link href={`/guru/siswa?id=${r.siswa.id}`} className="tombol tombol-kaca min-h-11 px-4 text-xs">
                          Periksa & Nilai
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <ul className="grid gap-3 lg:hidden">
            {terfilter.map((r) => {
              const jmlTantangan = daftarSubbab.filter((sb) => (r.tantangan[sb.id]?.teks.trim().length ?? 0) > 0).length;
              return (
                <li key={r.siswa.id} className="kaca-tipis space-y-3 rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-serif text-lg font-medium">{r.siswa.nama}</p>
                      <p className="text-sm text-redup">{r.siswa.sekolah}</p>
                    </div>
                    <span className="rounded-full bg-kabut/8 px-2.5 py-1 text-xs font-bold text-emas">
                      {r.resensi.total !== null
                        ? `Resensi ${r.resensi.total} (${r.resensi.nilaiRubrik ? "pengajar" : "sistem"})`
                        : r.resensi.status === "dikirim"
                          ? "Resensi Dikirim"
                          : r.resensi.status === "draf"
                            ? "Draf"
                            : "Belum"}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    {daftarSubbab.map((sb) => (
                      <span key={sb.id} className="rounded-lg border border-kabut/12 px-2 py-1">
                        {sb.huruf}: {skorTerbaikKuis(r, sb.id) ?? "-"}
                      </span>
                    ))}
                    <span className="rounded-lg border border-kabut/12 px-2 py-1 text-redup">
                      Tantangan: {jmlTantangan}/5
                    </span>
                  </div>
                  <Link href={`/guru/siswa?id=${r.siswa.id}`} className="tombol tombol-kaca min-h-11 w-full text-sm">
                    Periksa & Nilai
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
