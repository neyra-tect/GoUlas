"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound, LogIn, School, User, UserPlus, type LucideIcon } from "lucide-react";
import { useActionState, useEffect, useId, useState, type InputHTMLAttributes } from "react";
import { sekolahTerdaftar } from "@/app/aksi/akun";
import { SANDI_MAKS, SANDI_MIN } from "@/lib/akun";
import {
  daftarGuruAction,
  masukGuruAction,
  useLayanan,
  useLayananTerbaca,
  type MasukState,
} from "@/lib/layanan-frontend";

const stateAwal: MasukState = { ok: false, error: null };

function Kolom({
  label,
  Ikon,
  bantuan,
  ...input
}: { label: string; Ikon: LucideIcon; bantuan?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-bold text-krem">
        <Ikon className="size-4 text-emas" aria-hidden="true" />
        {label}
      </label>
      <input
        {...input}
        id={id}
        required
        aria-describedby={bantuan ? `${id}-bantuan` : undefined}
        className="kaca-tipis mt-1.5 block min-h-12 w-full rounded-2xl px-4 text-krem placeholder:text-redup/70"
      />
      {bantuan ? (
        <p id={`${id}-bantuan`} className="mt-1.5 text-xs text-redup">
          {bantuan}
        </p>
      ) : null}
    </div>
  );
}

export function FormMasukGuru({ jenis = "masuk" }: { jenis?: "masuk" | "daftar" }) {
  const router = useRouter();
  const terbaca = useLayananTerbaca();
  const pengajar = useLayanan((s) => s.pengajar);
  const idDaftarSekolah = useId();
  const mendaftar = jenis === "daftar";
  const [state, formAction, pending] = useActionState(mendaftar ? daftarGuruAction : masukGuruAction, stateAwal);
  const [sekolah, setSekolah] = useState<string[]>([]);

  useEffect(() => {
    if (state.ok) router.push(state.tujuan || "/guru");
  }, [state, router]);

  /* Saran sekolah. Pengajar hanya melihat siswa dari sekolah yang sama, jadi ejaannya perlu cocok. */
  useEffect(() => {
    if (!mendaftar) return;
    let batal = false;
    sekolahTerdaftar()
      .then((h) => {
        if (!batal && h.ok) setSekolah(h.data);
      })
      .catch(() => undefined);
    return () => {
      batal = true;
    };
  }, [mendaftar]);

  return (
    <div className="space-y-6">
      {terbaca && pengajar ? (
        <div className="rounded-2xl border border-jati/35 bg-jati/10 p-4">
          <p className="font-semibold text-krem">
            Anda sedang masuk sebagai <strong className="text-jati">{pengajar.nama}</strong> ({pengajar.sekolah}).
          </p>
          <Link href="/guru" className="tombol tombol-api mt-3 min-h-11 text-sm">
            Buka Dasbor Pengajar
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      <form action={formAction} className="space-y-4" noValidate>
        <Kolom
          label="Nama lengkap"
          Ikon={User}
          name="nama"
          type="text"
          maxLength={80}
          autoComplete="username"
          defaultValue={state.nama ?? ""}
          placeholder="misalnya Rina Wulandari"
          bantuan={
            mendaftar
              ? "Nama ini dipakai untuk masuk, jadi ingat apakah Anda menulis gelar."
              : "Tulis persis seperti saat mendaftar, termasuk gelar kalau ada."
          }
        />
        {mendaftar ? (
          <>
            <Kolom
              label="Sekolah"
              Ikon={School}
              name="sekolah"
              type="text"
              maxLength={120}
              autoComplete="organization"
              list={sekolah.length ? idDaftarSekolah : undefined}
              defaultValue={state.sekolah ?? ""}
              placeholder="misalnya SMPN 1 Bojonegoro"
              bantuan="Dasbor hanya menampilkan siswa dari sekolah ini. Kalau sekolah Anda muncul di saran, pilih dari sana."
            />
            {sekolah.length ? (
              <datalist id={idDaftarSekolah}>
                {sekolah.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            ) : null}
          </>
        ) : null}
        <Kolom
          label="Kata sandi"
          Ikon={KeyRound}
          name="password"
          type="password"
          maxLength={SANDI_MAKS}
          autoComplete={mendaftar ? "new-password" : "current-password"}
          bantuan={mendaftar ? `Minimal ${SANDI_MIN} karakter.` : undefined}
        />
        {mendaftar ? (
          <Kolom
            label="Ulangi kata sandi"
            Ikon={KeyRound}
            name="ulangi"
            type="password"
            maxLength={SANDI_MAKS}
            autoComplete="new-password"
          />
        ) : null}

        <div aria-live="polite" className="min-h-6">
          {state.error ? (
            <div role="alert" className="rounded-xl border border-bata/40 bg-bata/10 px-4 py-2.5 text-sm text-bata">
              <p className="font-semibold">{state.error}</p>
              {state.kode === "sudah-terdaftar" ? (
                <Link href="/guru/masuk" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">
                  Ke halaman Masuk
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>

        <button type="submit" disabled={pending} className="tombol tombol-api min-h-12 w-full sm:w-auto">
          {mendaftar ? <UserPlus className="size-5" aria-hidden="true" /> : <LogIn className="size-5" aria-hidden="true" />}
          {mendaftar
            ? pending
              ? "Membuat akun…"
              : "Buat Akun Pengajar"
            : pending
              ? "Memeriksa…"
              : "Masuk ke Dasbor Pengajar"}
        </button>
      </form>

      <p className="border-t border-kabut/10 pt-4 text-sm text-redup">
        {mendaftar ? "Sudah punya akun pengajar?" : "Belum punya akun pengajar?"}{" "}
        <Link
          href={mendaftar ? "/guru/masuk" : "/guru/daftar"}
          className="inline-flex min-h-11 items-center font-bold text-emas underline underline-offset-4 hover:text-krem"
        >
          {mendaftar ? "Masuk" : "Daftar akun pengajar"}
        </Link>
      </p>
    </div>
  );
}
