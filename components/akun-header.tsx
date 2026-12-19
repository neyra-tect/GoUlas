"use client";

import Link from "next/link";
import { Award, ChevronDown, GraduationCap, LogIn, LogOut, UserPlus } from "lucide-react";
import { useId } from "react";
import { useLayanan, useLayananTerbaca, useSiswaAktif } from "@/lib/layanan-frontend";
import { usePopover } from "@/lib/pakai-popover";
import { cn } from "@/lib/cn";

const butir =
  "flex min-h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-semibold text-redup transition-colors hover:bg-kabut/6 hover:text-krem";

function useAkun() {
  const terbaca = useLayananTerbaca();
  const siswa = useSiswaAktif()?.siswa ?? null;
  const pengajar = useLayanan((s) => s.pengajar);
  const guru = Boolean(pengajar);
  const keluarSiswa = useLayanan((s) => s.keluarSiswa);
  const keluarGuru = useLayanan((s) => s.keluarGuru);
  return {
    terbaca,
    masuk: Boolean(siswa) || guru,
    siswa,
    guru,
    nama: siswa?.nama ?? pengajar?.nama ?? "",
    keterangan: siswa?.sekolah ?? (pengajar ? `Pengajar, ${pengajar.sekolah}` : ""),
    keluar: siswa ? keluarSiswa : keluarGuru,
  };
}

type Akun = ReturnType<typeof useAkun>;

function Inisial({ nama }: { nama: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-jati text-sm font-bold text-malam"
    >
      {nama.charAt(0).toUpperCase()}
    </span>
  );
}

function ButirAkun({ akun, onPilih }: { akun: Akun; onPilih: () => void }) {
  return (
    <>
      {akun.siswa ? (
        <Link href="/nilai" onNavigate={onPilih} className={butir}>
          <Award className="size-4 shrink-0" aria-hidden="true" />
          Nilai Saya
        </Link>
      ) : null}
      {akun.guru ? (
        <Link href="/guru" onNavigate={onPilih} className={butir}>
          <GraduationCap className="size-4 shrink-0" aria-hidden="true" />
          Dasbor Pengajar
        </Link>
      ) : null}
      <button
        type="button"
        onClick={() => {
          onPilih();
          void akun.keluar();
        }}
        className={cn(butir, "hover:text-bata")}
      >
        <LogOut className="size-4 shrink-0" aria-hidden="true" />
        Keluar
      </button>
    </>
  );
}

/* Zona akun di ujung kanan header. Sebelum masuk: Daftar dan Masuk. Sesudah masuk: satu tombol berisi menu akun. */
export function AkunHeader() {
  const akun = useAkun();
  const { buka, setBuka, wadah } = usePopover();
  const idPanel = useId();

  if (!akun.terbaca) {
    return (
      <span role="status" className="block h-10 w-24 rounded-full bg-kabut/8">
        <span className="sr-only">Memuat akun…</span>
      </span>
    );
  }

  if (!akun.masuk) {
    return (
      <div className="flex items-center gap-1">
        <Link
          href="/daftar"
          className="hidden min-h-11 items-center rounded-full px-3 text-sm font-semibold text-krem transition-colors hover:bg-kabut/8 xl:inline-flex"
        >
          Daftar
        </Link>
        <Link
          href="/masuk"
          className="inline-flex min-h-11 items-center rounded-full bg-api px-5 text-sm font-bold text-malam transition-opacity hover:opacity-90"
        >
          Masuk
        </Link>
      </div>
    );
  }

  return (
    <div ref={wadah} className="relative">
      <button
        type="button"
        aria-expanded={buka}
        aria-controls={idPanel}
        onClick={() => setBuka((b) => !b)}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-full pl-1.5 pr-2.5 text-sm font-semibold text-krem transition-colors hover:bg-kabut/8",
          buka && "bg-kabut/8",
        )}
      >
        <Inisial nama={akun.nama} />
        <span className="sr-only">Menu akun</span>
        <span className="max-w-20 truncate xl:max-w-28">{akun.nama.split(" ")[0]}</span>
        <ChevronDown className={cn("size-4 shrink-0 text-redup transition-transform", buka && "rotate-180")} aria-hidden="true" />
      </button>

      {buka ? (
        <div
          id={idPanel}
          role="group"
          aria-label="Menu akun"
          className="kaca-pekat absolute right-0 bg-(--pekat-pekat) top-full z-50 mt-4 w-64 rounded-3xl p-1.5"
        >
          <div className="mb-1 border-b border-kabut/10 px-3 pb-2.5 pt-2 leading-snug">
            <p className="break-words text-sm font-bold text-krem">{akun.nama}</p>
            <p className="break-words text-xs text-redup">{akun.keterangan}</p>
          </div>
          <ButirAkun akun={akun} onPilih={() => setBuka(false)} />
        </div>
      ) : null}
    </div>
  );
}

/* Bagian Akun di menu ponsel, dengan isi yang sama seperti zona akun di header. */
export function AkunMenuPonsel({ onPilih }: { onPilih: () => void }) {
  const akun = useAkun();

  if (!akun.terbaca) return <p className="px-3 py-2 text-sm text-redup">Memuat akun…</p>;

  if (!akun.masuk) {
    return (
      <div className="grid grid-cols-2 gap-2">
        <Link
          href="/masuk"
          onNavigate={onPilih}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-api px-4 text-sm font-bold text-malam"
        >
          <LogIn className="size-4 shrink-0" aria-hidden="true" />
          Masuk
        </Link>
        <Link
          href="/daftar"
          onNavigate={onPilih}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-kabut/20 px-4 text-sm font-bold text-krem"
        >
          <UserPlus className="size-4 shrink-0" aria-hidden="true" />
          Daftar
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 px-3 pb-1.5 leading-snug">
        <Inisial nama={akun.nama} />
        <div className="min-w-0">
          <p className="break-words text-sm font-bold text-krem">{akun.nama}</p>
          <p className="break-words text-xs text-redup">{akun.keterangan}</p>
        </div>
      </div>
      <ButirAkun akun={akun} onPilih={onPilih} />
    </div>
  );
}
