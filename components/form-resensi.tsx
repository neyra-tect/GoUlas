"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Check, CircleAlert, CircleCheck, LogIn, Save, Send } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { ChecklistApi } from "@/components/interaktif/checklist-api";
import {
  isianResensiKosong,
  kolomResensi,
  type IsianResensi,
  type KunciKolomResensi,
} from "@/lib/kontrak";
import { useLayanan, useLayananTerbaca, useSiswaAktif } from "@/lib/layanan-frontend";
import { hitungTotalRubrik, kategoriResensi, periksaUnsurResensi, rubrikResensi } from "@/lib/rubrik";
import { useGoUlas, useSudahTerbaca } from "@/lib/store";
import { checklistRevisi } from "@/lib/subbab";
import { cn } from "@/lib/cn";

export function FormResensi() {
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const simpanResensi = useLayanan((s) => s.simpanResensi);

  const [drafLokal, setDrafLokal] = useState<IsianResensi | null>(null);
  const [statusSimpan, setStatusSimpan] = useState<"diam" | "menyimpan" | "tersimpan" | "gagal">("diam");
  const [infoSimpan, setInfoSimpan] = useState<string | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const idDasar = useId();

  const resensi = aktif?.resensi;
  const sudahDinilai = Boolean(resensi?.nilaiRubrik);
  const isian: IsianResensi = drafLokal ?? (terbaca && resensi ? resensi.isian : isianResensiKosong());
  const masalah = periksaUnsurResensi(isian);
  const jumlahLengkap = kolomResensi.filter((k) => !masalah[k.kunci]).length;
  const lengkap = jumlahLengkap === kolomResensi.length;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function ubahKolom(kunci: KunciKolomResensi, nilai: string) {
    if (!aktif || sudahDinilai) return;
    const baru = { ...isian, [kunci]: nilai };
    setDrafLokal(baru);
    setGalat(null);
    setStatusSimpan("menyimpan");
    setInfoSimpan("Menyimpan draf…");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(async () => {
      const ok = await simpanResensi(baru, false);
      if (ok) {
        setDrafLokal(null);
        setStatusSimpan("tersimpan");
        setInfoSimpan("Draf tersimpan otomatis ke akunmu.");
      } else {
        setStatusSimpan("gagal");
        setInfoSimpan("Draf belum tersimpan ke server. Periksa koneksi lalu tekan Simpan Draf.");
      }
    }, 600);
  }

  async function simpanManual() {
    if (!aktif || sudahDinilai) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setGalat(null);
    setStatusSimpan("menyimpan");
    setInfoSimpan("Menyimpan draf…");
    const ok = await simpanResensi(isian, false);
    if (ok) {
      setDrafLokal(null);
      setStatusSimpan("tersimpan");
      setInfoSimpan("Draf tersimpan ke akunmu.");
    } else {
      setStatusSimpan("gagal");
      setGalat(useLayanan.getState().galat ?? "Draf belum tersimpan. Periksa koneksi.");
      setInfoSimpan(null);
    }
  }

  async function lanjutKeChecklist(e: React.FormEvent) {
    e.preventDefault();
    if (!aktif) return;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (!sudahDinilai && drafLokal) {
      setStatusSimpan("menyimpan");
      const ok = await simpanResensi(isian, false);
      if (ok) {
        setDrafLokal(null);
        setStatusSimpan("tersimpan");
      } else {
        setStatusSimpan("gagal");
        setGalat(useLayanan.getState().galat ?? "Draf belum tersimpan. Periksa koneksi lalu coba lagi.");
        return;
      }
    }
    if (!lengkap) {
      const kurang = kolomResensi.filter((k) => masalah[k.kunci]);
      setGalat(`Lengkapi bagian ini dulu sebelum checklist: ${kurang.map((k) => k.nama).join(", ")}.`);
      return;
    }
    setGalat(null);
    window.location.hash = "checklist";
  }

  const rubrik = resensi?.nilaiRubrik;
  const rincianSkor = rubrik ? hitungTotalRubrik(rubrik) : null;

  return (
    <div className="space-y-6">
      {terbaca && !aktif ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emas/35 bg-emas/10 p-4">
          <div>
            <p className="font-bold text-krem">Masuk sebelum menulis resensi</p>
            <p className="text-sm text-redup">
              Kamu perlu masuk dengan Nama dan Sekolah agar draf dan resensimu terkirim ke pengajar tanpa isi nama berulang
              kali.
            </p>
          </div>
          <Link href="/masuk?ke=/ruang-menulis#form-resensi" className="tombol tombol-api min-h-11 text-sm">
            <LogIn className="size-4" aria-hidden="true" />
            Masuk Akun Siswa
          </Link>
        </div>
      ) : aktif ? (
        <div className="kaca-tipis flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
          <div>
            <p className="text-sm text-redup">Penulis resensi</p>
            <p className="font-semibold text-krem">
              {aktif.siswa.nama} · <span className="text-redup">{aktif.siswa.sekolah}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold",
                resensi?.status === "dikirim"
                  ? "bg-jati/15 text-jati"
                  : resensi?.status === "draf"
                    ? "bg-emas/15 text-emas"
                    : "bg-kabut/8 text-redup",
              )}
            >
              {resensi?.status === "dikirim" ? <CircleCheck className="size-3.5" aria-hidden="true" /> : null}
              {sudahDinilai
                ? "Sudah dinilai"
                : resensi?.status === "dikirim"
                  ? "Sudah dikirim"
                  : resensi?.status === "draf"
                    ? "Draf tersimpan"
                    : "Belum diisi"}
            </span>
            <span
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold",
                lengkap ? "border-jati/40 text-jati" : "border-kabut/12 text-redup",
              )}
            >
              Lengkap: {jumlahLengkap}/{kolomResensi.length} bagian
            </span>
          </div>
        </div>
      ) : null}

      {rincianSkor ? (
        <div className="rounded-3xl border border-jati/40 bg-jati/10 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="label-kecil text-jati">Penilaian Pengajar</p>
              <p className="mt-1 font-serif text-3xl font-medium">
                Nilai Resensi: {rincianSkor.skala100}
                <span className="ml-2 text-base font-normal text-redup">
                  ({rincianSkor.mentah}/{rincianSkor.maksimal} poin rubrik)
                </span>
              </p>
              <p className="mt-1 text-sm text-redup">
                Resensi sudah dinilai pengajar sehingga isian dikunci.
              </p>
            </div>
            <Link href="/nilai" className="tombol tombol-kaca min-h-11 text-sm">
              <Award className="size-4 text-emas" aria-hidden="true" />
              Lihat Rekap Nilai
            </Link>
          </div>
          {resensi?.komentarGuru ? (
            <p className="mt-3 rounded-2xl border border-kabut/12 bg-malam/35 p-4 text-krem">
              <strong>Catatan pengajar:</strong> {resensi.komentarGuru}
            </p>
          ) : null}
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {rubrikResensi.map((aspek) => (
              <li key={aspek.id} className="rounded-2xl border border-kabut/12 bg-kabut/4 p-3">
                <p className="text-xs font-bold text-redup">{aspek.nama}</p>
                <p className="mt-1 font-serif text-xl text-emas">{rubrik?.[aspek.id] ?? 0} / 4</p>
              </li>
            ))}
          </ul>
        </div>
      ) : resensi?.status === "dikirim" ? (
        <div className="rounded-3xl border border-jati/40 bg-jati/10 p-5 sm:p-6">
          <p className="label-kecil text-jati">Penilaian Sistem</p>
          {resensi.total !== null ? (
            <>
              <p className="mt-1 font-serif text-3xl font-medium">
                Nilai Resensi: {resensi.total}
                <span className="ml-2 text-base font-normal text-redup">({kategoriResensi(resensi.total)})</span>
              </p>
              <p className="mt-1 text-sm text-redup">
                Resensimu memuat 8 unsur. Kamu masih bisa memperbaikinya sampai pengajar memberi nilai.
              </p>
            </>
          ) : (
            <p className="mt-1 text-krem">
              Belum ada nilai karena sebagian unsur belum lengkap. Lengkapi bagian yang ditandai di bawah.
            </p>
          )}
        </div>
      ) : null}

      <form onSubmit={lanjutKeChecklist} className="space-y-4" noValidate>
        {kolomResensi.map((k, i) => {
          const idInput = `${idDasar}-${k.kunci}`;
          const idHint = `${idInput}-hint`;
          const idMasalah = `${idInput}-masalah`;
          const pesanMasalah = !sudahDinilai && isian[k.kunci].trim() ? masalah[k.kunci] : undefined;
          return (
            <div key={k.kunci} className="kaca-tipis rounded-2xl p-4 sm:p-5">
              <label htmlFor={idInput} className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-lg font-medium sm:text-xl">
                  {i + 1}. {k.nama}
                </span>
                <span className="text-xs font-semibold text-redup">Bagian {i + 1}/8</span>
              </label>
              <p id={idHint} className="mt-1 text-sm italic text-redup">
                {k.pemandu} <span className="not-italic">(minimal {k.minKata} kata)</span>
              </p>
              <textarea
                id={idInput}
                aria-describedby={pesanMasalah ? `${idHint} ${idMasalah}` : idHint}
                rows={k.baris}
                value={isian[k.kunci]}
                readOnly={!terbaca || !aktif || sudahDinilai}
                onChange={(e) => ubahKolom(k.kunci, e.target.value)}
                placeholder={aktif ? k.pemandu : "Masuk akun terlebih dahulu untuk menulis…"}
                className="mt-2.5 block w-full resize-y rounded-xl border border-kabut/15 bg-malam/35 px-3.5 py-2.5 leading-relaxed text-krem placeholder:text-redup/65 read-only:opacity-80"
              />
              {pesanMasalah ? (
                <p id={idMasalah} className="mt-1.5 text-sm font-semibold text-emas">
                  {pesanMasalah}
                </p>
              ) : null}
            </div>
          );
        })}

        <div aria-live="polite" className="space-y-2">
          {galat ? (
            <p role="alert" className="rounded-xl border border-bata/40 bg-bata/10 px-4 py-3 text-sm font-semibold text-bata">
              {galat}
            </p>
          ) : null}
          {infoSimpan ? (
            <p
              className={cn(
                "inline-flex items-center gap-2 text-sm font-semibold",
                statusSimpan === "gagal" ? "text-bata" : "text-jati",
              )}
            >
              {statusSimpan === "gagal" ? (
                <CircleAlert className="size-4" aria-hidden="true" />
              ) : (
                <Check className="size-4" aria-hidden="true" />
              )}
              {infoSimpan}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!sudahDinilai ? (
            <button
              type="button"
              disabled={!aktif || statusSimpan === "menyimpan"}
              onClick={() => void simpanManual()}
              className="tombol tombol-kaca min-h-12 disabled:opacity-45"
            >
              <Save className="size-4" aria-hidden="true" />
              {statusSimpan === "menyimpan" ? "Menyimpan…" : "Simpan Draf"}
            </button>
          ) : null}
          <button
            type="submit"
            disabled={!aktif}
            className="tombol tombol-api min-h-12 disabled:opacity-45"
          >
            Lanjut ke Checklist
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}

export function ChecklistKirimResensi() {
  const terbaca = useLayananTerbaca();
  const aktif = useSiswaAktif();
  const simpanResensi = useLayanan((s) => s.simpanResensi);

  const [mengirim, setMengirim] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  const [sukses, setSukses] = useState<string | null>(null);

  const resensi = aktif?.resensi;
  const sudahDinilai = Boolean(resensi?.nilaiRubrik);
  const isian = resensi?.isian ?? isianResensiKosong();
  const masalah = periksaUnsurResensi(isian);
  const bagianKurang = kolomResensi.filter((k) => masalah[k.kunci]);
  const jumlahLengkap = kolomResensi.length - bagianKurang.length;
  const resensiLengkap = Boolean(aktif) && bagianKurang.length === 0;

  return (
    <div className="space-y-5">
      {terbaca && !aktif ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emas/35 bg-emas/10 p-4">
          <p className="text-sm font-semibold text-krem">
            Masuk dengan Nama dan Sekolah terlebih dahulu, lalu tulis resensimu sebelum mengisi checklist.
          </p>
          <Link href="/masuk?ke=/ruang-menulis#form-resensi" className="tombol tombol-api min-h-11 text-sm">
            <LogIn className="size-4" aria-hidden="true" />
            Masuk Akun Siswa
          </Link>
        </div>
      ) : aktif && !resensiLengkap ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emas/35 bg-emas/10 p-4">
          <div className="space-y-1">
            <p className="font-bold text-krem">
              Lengkapi resensimu terlebih dahulu ({jumlahLengkap}/{kolomResensi.length} bagian lengkap)
            </p>
            <p className="text-sm text-redup">
              Bagian yang belum lengkap: {bagianKurang.map((k) => k.nama).join(", ")}.
            </p>
          </div>
          <a href="#form-resensi" className="tombol tombol-api min-h-11 text-sm">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Tulis Resensi
          </a>
        </div>
      ) : aktif && sudahDinilai ? (
        <div className="rounded-2xl border border-jati/40 bg-jati/10 p-4">
          <p className="font-semibold text-jati">
            Resensi sudah dikirim dan dinilai pengajar ({resensi?.total ?? "-"} / 100).
          </p>
        </div>
      ) : null}

      <PanelChecklistDanKirim
        aktif={Boolean(aktif)}
        resensiLengkap={resensiLengkap}
        sudahDinilai={sudahDinilai}
        statusResensi={resensi?.status ?? "belum"}
        mengirim={mengirim}
        galat={galat}
        sukses={sukses}
        onKirim={async () => {
          if (!aktif || !resensiLengkap || sudahDinilai) return;
          setMengirim(true);
          setGalat(null);
          setSukses(null);
          const ok = await simpanResensi(isian, true);
          setMengirim(false);
          if (ok) {
            const total = useLayanan.getState().aktif?.resensi.total;
            setSukses(
              total != null
                ? `Resensi terkirim. Nilaimu ${total}${kategoriResensi(total) ? ` (${kategoriResensi(total)})` : ""}. Pengajar masih bisa mengubah nilai ini.`
                : "Resensi terkirim ke dasbor pengajar.",
            );
          } else {
            setGalat(useLayanan.getState().galat ?? "Resensi belum terkirim. Periksa koneksi lalu coba lagi.");
          }
        }}
      />
    </div>
  );
}

function PanelChecklistDanKirim({
  aktif,
  resensiLengkap,
  sudahDinilai,
  statusResensi,
  mengirim,
  galat,
  sukses,
  onKirim,
}: {
  aktif: boolean;
  resensiLengkap: boolean;
  sudahDinilai: boolean;
  statusResensi: "belum" | "draf" | "dikirim";
  mengirim: boolean;
  galat: string | null;
  sukses: string | null;
  onKirim: () => Promise<void>;
}) {
  const checklistTerbaca = useSudahTerbaca();
  const checklist = useGoUlas((s) => s.checklist);
  const jumlahChecklist = checklistTerbaca && resensiLengkap ? checklist.filter(Boolean).length : 0;
  const checklistPenuh = resensiLengkap && jumlahChecklist === checklistRevisi.length;
  const bisaKirim = aktif && resensiLengkap && checklistPenuh && !sudahDinilai;

  return (
    <div className="space-y-5">
      <ChecklistApi
        terkunci={!resensiLengkap || sudahDinilai}
        pesanKunci={
          sudahDinilai
            ? "Resensi sudah dinilai pengajar. Checklist terkunci."
            : "Tulis dan lengkapi seluruh 8 bagian resensi terlebih dahulu untuk membuka checklist."
        }
        pesanPenuh={
          statusResensi === "dikirim"
            ? "Api Kayangan Api menyala penuh. Resensimu sudah terkirim ke pengajar."
            : "Api Kayangan Api menyala penuh. Resensimu siap dikirim."
        }
      />

      <div aria-live="polite" className="space-y-2">
        {galat ? (
          <p role="alert" className="rounded-xl border border-bata/40 bg-bata/10 px-4 py-3 text-sm font-semibold text-bata">
            {galat}
          </p>
        ) : null}
        {sukses ? (
          <p className="inline-flex items-center gap-2 rounded-xl border border-jati/40 bg-jati/10 px-4 py-3 text-sm font-semibold text-jati">
            <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
            {sukses}
          </p>
        ) : null}
      </div>

      {!sudahDinilai ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-redup">
            {!aktif
              ? "Masuk akun dan tulis resensi dulu sebelum mengirim."
              : !resensiLengkap
                ? "Lengkapi ke-8 bagian resensi terlebih dahulu."
                : !checklistPenuh
                  ? `Centang semua butir checklist (${jumlahChecklist}/${checklistRevisi.length}) untuk mengaktifkan tombol Kirim.`
                  : "Semua bagian lengkap dan sudah diperiksa."}
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="#form-resensi" className="tombol tombol-kaca min-h-12 text-sm">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Periksa Ulang Tulisan
            </a>
            <button
              type="button"
              disabled={!bisaKirim || mengirim}
              onClick={() => void onKirim()}
              className="tombol tombol-api min-h-12 disabled:opacity-45"
            >
              <Send className="size-4" aria-hidden="true" />
              {mengirim
                ? "Mengirim…"
                : statusResensi === "dikirim"
                  ? "Perbarui Kiriman Resensi"
                  : "Kirim Resensi"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
