"use client";

import Link from "next/link";
import { ArrowRight, Award, Check, LogIn, LogOut, PenLine } from "lucide-react";
import { useEffect } from "react";
import {
  skorTerakhirKuis,
  skorTerbaikKuis,
  useLayanan,
  useLayananTerbaca,
  useSiswaAktif,
} from "@/lib/layanan-frontend";
import { hitungTotalRubrik, kategoriResensi, rubrikResensi } from "@/lib/rubrik";
import { daftarSubbab, warnaKelas } from "@/lib/subbab";
import { cn } from "@/lib/cn";

export function PanelNilai() {
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const keluar = useLayanan((s) => s.keluarSiswa);
  const muat = useLayanan((s) => s.muat);

  /* Segarkan nilai terbaru dari server saat halaman dibuka atau tab kembali aktif. */
  useEffect(() => {
    void muat({ senyap: true });
    const segarkanBilaAktif = () => {
      if (document.visibilityState === "visible") void muat({ senyap: true });
    };
    window.addEventListener("focus", segarkanBilaAktif);
    document.addEventListener("visibilitychange", segarkanBilaAktif);
    return () => {
      window.removeEventListener("focus", segarkanBilaAktif);
      document.removeEventListener("visibilitychange", segarkanBilaAktif);
    };
  }, [muat]);

  if (!terbaca) {
    return <p className="py-10 text-center text-redup">Memuat data nilai…</p>;
  }

  if (!aktif) {
    return (
      <div className="kaca-tipis mx-auto max-w-xl rounded-3xl p-6 text-center sm:p-8">
        <Award className="mx-auto size-10 text-emas" aria-hidden="true" />
        <h2 className="mt-3 font-serif text-2xl font-medium">Masuk untuk melihat nilaimu</h2>
        <p className="mt-2 text-redup">
          Masuk dengan Nama dan Sekolah agar progres kuis Subbab A sampai E, jawaban tantangan, serta nilai resensi dari
          pengajar tersimpan di akunmu.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/masuk?ke=/nilai" className="tombol tombol-api">
            <LogIn className="size-4" aria-hidden="true" />
            Masuk Akun Siswa
          </Link>
          <Link href="/materi" className="tombol tombol-kaca">
            Buka Peta Materi
          </Link>
        </div>
      </div>
    );
  }

  const jumlahSelesai = daftarSubbab.filter((sb) => aktif.selesai[sb.id]).length;
  const semuaSkor = daftarSubbab
    .map((sb) => skorTerbaikKuis(aktif, sb.id))
    .filter((v): v is number => v !== null);
  const rataKuis = semuaSkor.length > 0 ? Math.round(semuaSkor.reduce((a, b) => a + b, 0) / semuaSkor.length) : null;
  const resensi = aktif.resensi;
  const rubrik = resensi.nilaiRubrik ? hitungTotalRubrik(resensi.nilaiRubrik) : null;

  return (
    <div className="space-y-6">
      <div className="kaca-tipis flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
        <div>
          <p className="label-kecil text-jati">Akun Siswa</p>
          <h2 className="mt-1 font-serif text-2xl font-medium">{aktif.siswa.nama}</h2>
          <p className="text-redup">{aktif.siswa.sekolah}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-kabut/12 bg-kabut/4 px-4 py-2 text-center">
            <p className="text-xs font-semibold text-redup">Subbab Selesai</p>
            <p className="font-serif text-2xl text-emas">{jumlahSelesai}/5</p>
          </div>
          <div className="rounded-2xl border border-kabut/12 bg-kabut/4 px-4 py-2 text-center">
            <p className="text-xs font-semibold text-redup">Rata-rata Kuis</p>
            <p className="font-serif text-2xl text-sungai">{rataKuis ?? "-"}</p>
          </div>
          <div className="rounded-2xl border border-kabut/12 bg-kabut/4 px-4 py-2 text-center">
            <p className="text-xs font-semibold text-redup">Nilai Resensi</p>
            <p className="font-serif text-2xl text-jati">{resensi.total ?? "-"}</p>
          </div>
          <button type="button" onClick={keluar} className="tombol tombol-kaca min-h-11 text-sm">
            <LogOut className="size-4" aria-hidden="true" />
            Keluar
          </button>
        </div>
      </div>

      <section aria-labelledby="judul-kuis-tantangan" className="space-y-3">
        <h2 id="judul-kuis-tantangan" className="font-serif text-2xl font-medium">
          Progres Subbab, Kuis, & Tantangan
        </h2>
        <div className="grid gap-3">
          {daftarSubbab.map((sb) => {
            const w = warnaKelas[sb.warna];
            const selesai = Boolean(aktif.selesai[sb.id]);
            const terbaik = skorTerbaikKuis(aktif, sb.id);
            const terakhir = skorTerakhirKuis(aktif, sb.id);
            const riwayat = aktif.kuis[sb.id]?.length ?? 0;
            const tantangan = aktif.tantangan[sb.id];
            const isiTantangan = Boolean(tantangan?.teks.trim());

            return (
              <div key={sb.id} className="kaca-tipis rounded-2xl p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl font-serif text-lg", w.isi)}>
                      {sb.huruf}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium">{sb.judul}</h3>
                      <div className="mt-1 flex flex-wrap gap-2 text-xs font-bold">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5",
                            selesai ? "bg-jati/15 text-jati" : "bg-kabut/8 text-redup",
                          )}
                        >
                          {selesai ? <Check className="size-3.5" aria-hidden="true" /> : null}
                          {selesai ? "Lentera menyala" : "Belum dikerjakan"}
                        </span>
                        {terbaik !== null ? (
                          <span className="rounded-full bg-sungai/15 px-2.5 py-0.5 text-sungai">
                            Skor terbaik: {terbaik} ({riwayat}x percobaan{terakhir ? `, terakhir ${terakhir.skor}` : ""})
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <Link href={`/materi/${sb.id}#latihan`} className="tombol tombol-kaca min-h-11 text-sm">
                    {selesai ? "Buka Kuis" : "Kerjakan Kuis"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-3 border-t border-kabut/10 pt-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-redup">
                      Tantangan Berpikir Kritis:{" "}
                      <span className={isiTantangan ? "text-krem" : "text-redup"}>
                        {isiTantangan ? "Sudah diisi" : "Belum diisi"}
                      </span>
                    </span>
                    {tantangan?.skorGuru !== null && tantangan?.skorGuru !== undefined ? (
                      <span className="rounded-full bg-jati/15 px-2.5 py-0.5 text-xs font-bold text-jati">
                        Skor Pengajar: {tantangan.skorGuru}
                      </span>
                    ) : null}
                  </div>
                  {tantangan?.komentarGuru ? (
                    <p className="mt-1.5 rounded-xl bg-kabut/5 px-3 py-2 text-krem/90">
                      <strong>Komentar pengajar:</strong> {tantangan.komentarGuru}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="judul-resensi" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="judul-resensi" className="font-serif text-2xl font-medium">
            Resensi (Ruang Menulis)
          </h2>
          <Link href="/ruang-menulis" className="tombol tombol-api min-h-11 text-sm">
            <PenLine className="size-4" aria-hidden="true" />
            {resensi.status === "belum" ? "Tulis Resensi" : "Buka Ruang Menulis"}
          </Link>
        </div>

        <div className="kaca-tipis rounded-3xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold">
              Status:{" "}
              <span
                className={cn(
                  resensi.status === "dikirim"
                    ? "text-jati"
                    : resensi.status === "draf"
                      ? "text-emas"
                      : "text-redup",
                )}
              >
                {resensi.status === "dikirim"
                  ? "Sudah dikirim ke pengajar"
                  : resensi.status === "draf"
                    ? "Masih berupa draf"
                    : "Belum ditulis"}
              </span>
            </p>
            {rubrik ? (
              <p className="font-serif text-2xl text-jati">
                Skor Akhir: {rubrik.skala100} / 100 ({rubrik.mentah}/{rubrik.maksimal})
              </p>
            ) : resensi.total !== null ? (
              <p className="font-serif text-2xl text-jati">
                Nilai sistem: {resensi.total} / 100 ({kategoriResensi(resensi.total)})
              </p>
            ) : null}
          </div>

          {resensi.komentarGuru ? (
            <p className="mt-3 rounded-2xl border border-jati/35 bg-jati/10 p-4 text-krem">
              <strong>Komentar pengajar:</strong> {resensi.komentarGuru}
            </p>
          ) : null}

          {resensi.nilaiRubrik ? (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {rubrikResensi.map((aspek) => (
                <li key={aspek.id} className="rounded-2xl border border-kabut/12 bg-kabut/4 p-3">
                  <p className="text-xs font-bold text-redup">{aspek.nama}</p>
                  <p className="mt-1 font-serif text-xl text-emas">{resensi.nilaiRubrik?.[aspek.id] ?? 0} / 4</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-redup">
              {resensi.status !== "dikirim"
                ? "Selesaikan dan kirim resensimu di Ruang Menulis. Resensi yang memuat 8 unsur langsung mendapat nilai 85."
                : resensi.total !== null
                  ? "Resensimu memuat 8 unsur. Nilai ini berlaku sampai pengajar menilai dengan rubrik."
                  : "Sebagian unsur belum lengkap, jadi belum ada nilai. Lengkapi lagi di Ruang Menulis."}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
