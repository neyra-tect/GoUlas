"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, GraduationCap, LogIn, School, User, UserPlus } from "lucide-react";
import { useActionState, useEffect, useId, useState } from "react";
import { sekolahTerdaftar } from "@/app/aksi/akun";
import { daftarSiswaAction, masukSiswaAction, useSiswaAktif, type MasukState } from "@/lib/layanan-frontend";

const stateAwal: MasukState = { ok: false, error: null };

/* Teks yang berbeda antara halaman Masuk dan Daftar. Struktur form sengaja sama supaya siswa tidak perlu belajar dua kali. */
const salinan = {
  masuk: {
    tombol: "Masuk & Lanjut Belajar",
    memproses: "Memeriksa…",
    catatan: "Isi nama dan sekolah persis seperti saat kalian mendaftar. Tidak perlu kata sandi.",
    pindahTanya: "Baru pertama kali memakai GoUlas?",
    pindahLabel: "Daftar akun siswa",
    pindahHref: "/daftar",
  },
  daftar: {
    tombol: "Buat Akun Siswa",
    memproses: "Membuat akun…",
    catatan:
      "Tulis nama lengkap dan nama sekolah dengan ejaan yang akan kalian pakai lagi setiap kali masuk. Tidak perlu kata sandi.",
    pindahTanya: "Sudah pernah mendaftar?",
    pindahLabel: "Masuk dengan akun yang ada",
    pindahHref: "/masuk",
  },
} as const;

export function FormMasuk({ jenis = "masuk" }: { jenis?: "masuk" | "daftar" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tujuan = searchParams.get("ke") || "/materi";
  const ke = searchParams.get("ke") ? `?ke=${encodeURIComponent(tujuan)}` : "";
  const aktif = useSiswaAktif();
  const idNama = useId();
  const idSekolah = useId();
  const idDaftarSekolah = useId();
  const idCatatan = useId();
  const teks = salinan[jenis];

  const [state, formAction, pending] = useActionState(
    jenis === "daftar" ? daftarSiswaAction : masukSiswaAction,
    stateAwal,
  );
  const [sekolah, setSekolah] = useState<string[]>([]);

  useEffect(() => {
    if (state.ok) router.push(state.tujuan || "/materi");
  }, [state, router]);

  /* Saran nama sekolah yang sudah terdaftar. Bila gagal dimuat, kolom tetap bisa diketik bebas. */
  useEffect(() => {
    let batal = false;
    sekolahTerdaftar()
      .then((h) => {
        if (!batal && h.ok) setSekolah(h.data);
      })
      .catch(() => undefined);
    return () => {
      batal = true;
    };
  }, []);

  const tautanLanjut =
    state.kode === "belum-terdaftar"
      ? { href: `/daftar${ke}`, label: "Daftar sekarang" }
      : state.kode === "sudah-terdaftar"
        ? { href: `/masuk${ke}`, label: "Ke halaman Masuk" }
        : null;

  return (
    <div className="space-y-6">
      {aktif ? (
        <div className="rounded-2xl border border-jati/35 bg-jati/10 p-4">
          <p className="font-semibold text-krem">
            Kamu sedang masuk sebagai <strong className="text-jati">{aktif.siswa.nama}</strong> ({aktif.siswa.sekolah}).
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/materi" className="tombol tombol-api min-h-11 text-sm">
              Lanjut ke Peta Materi
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/nilai" className="tombol tombol-kaca min-h-11 text-sm">
              Lihat Nilai Saya
            </Link>
          </div>
        </div>
      ) : null}

      <form action={formAction} className="space-y-4" noValidate aria-describedby={idCatatan}>
        <input type="hidden" name="tujuan" value={tujuan} />
        <p id={idCatatan} className="text-sm text-redup">
          {teks.catatan}
        </p>

        <div>
          <label htmlFor={idNama} className="flex items-center gap-2 text-sm font-bold text-krem">
            <User className="size-4 text-emas" aria-hidden="true" />
            Nama lengkap
          </label>
          <input
            id={idNama}
            name="nama"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            defaultValue={state.nama ?? ""}
            placeholder="misalnya Siti Nurhaliza"
            className="kaca-tipis mt-1.5 block min-h-12 w-full rounded-2xl px-4 text-krem placeholder:text-redup/80"
          />
        </div>

        <div>
          <label htmlFor={idSekolah} className="flex items-center gap-2 text-sm font-bold text-krem">
            <School className="size-4 text-sungai" aria-hidden="true" />
            Sekolah
          </label>
          <input
            id={idSekolah}
            name="sekolah"
            type="text"
            required
            minLength={2}
            maxLength={120}
            autoComplete="organization"
            list={sekolah.length ? idDaftarSekolah : undefined}
            defaultValue={state.sekolah ?? ""}
            placeholder="misalnya SMPN 1 Bojonegoro"
            className="kaca-tipis mt-1.5 block min-h-12 w-full rounded-2xl px-4 text-krem placeholder:text-redup/80"
          />
          {sekolah.length ? (
            <datalist id={idDaftarSekolah}>
              {sekolah.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          ) : null}
          {jenis === "daftar" && sekolah.length ? (
            <p className="mt-1.5 text-xs text-redup">
              Kalau sekolahmu muncul di saran, pilih dari sana supaya teman sekelas tercatat di sekolah yang sama.
            </p>
          ) : null}
        </div>

        <div aria-live="polite" className="min-h-6">
          {state.error ? (
            <div role="alert" className="rounded-xl border border-bata/40 bg-bata/10 px-4 py-3 text-sm text-bata">
              <p className="font-semibold">{state.error}</p>
              {tautanLanjut ? (
                <Link
                  href={tautanLanjut.href}
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold text-krem underline underline-offset-4 hover:text-emas"
                >
                  {tautanLanjut.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>

        <button type="submit" disabled={pending} className="tombol tombol-api min-h-12 w-full sm:w-auto">
          {jenis === "daftar" ? (
            <UserPlus className="size-5" aria-hidden="true" />
          ) : (
            <LogIn className="size-5" aria-hidden="true" />
          )}
          {pending ? teks.memproses : teks.tombol}
        </button>
      </form>

      <div className="space-y-2 border-t border-kabut/10 pt-4 text-sm text-redup">
        <p>
          {teks.pindahTanya}{" "}
          <Link
            href={`${teks.pindahHref}${ke}`}
            className="inline-flex min-h-11 items-center font-bold text-emas underline underline-offset-4 hover:text-krem"
          >
            {teks.pindahLabel}
          </Link>
        </p>
        <p>
          Anda pengajar pendamping?{" "}
          <Link
            href={jenis === "daftar" ? "/guru/daftar" : "/guru/masuk"}
            className="inline-flex min-h-11 items-center gap-1.5 font-bold text-emas underline underline-offset-4 hover:text-krem"
          >
            <GraduationCap className="size-4" aria-hidden="true" />
            {jenis === "daftar" ? "Daftar akun pengajar" : "Masuk ke Dasbor Pengajar"}
          </Link>
        </p>
      </div>
    </div>
  );
}
