import { Color, Vector3 } from "three";
import type { Tema } from "@/lib/tema";

/*
 * Suasana dunia 3D untuk tiap tema. Saat tema berganti, semua nilai bergeser perlahan
 * dari suasana lama ke suasana baru, jadi langit seperti berganti waktu.
 */
export type Suasana = {
  latar: Color;
  kabut: Color;
  kepadatanKabut: number;
  langitAtas: Color;
  langitTengah: Color;
  cakrawala: Color;
  hangat: Color;
  arahHangat: Vector3;
  bintang: number;
  /* Arah benda langit yang bersinar: bulan saat malam, matahari saat siang dan sore. */
  arahLangit: Vector3;
  bulan: number;
  matahari: number;
  warnaMatahari: Color;
  ukuranMatahari: number;
  warnaHalo: Color;
  halo: number;
  ukuranHalo: number;
  warnaAmbien: Color;
  ambien: number;
  hemiAtas: Color;
  hemiBawah: Color;
  hemi: number;
  warnaSinar: Color;
  sinar: number;
  bukitJauh: Color;
  bukitDekat: Color;
  tanah: Color;
  kunang: number;
  airDalam: Color;
  airTerang: Color;
  bloom: number;
  pajanan: number;
};

const arah = (x: number, y: number, z: number) => new Vector3(x, y, z).normalize();

const bahan: Record<Tema, Suasana> = {
  malam: {
    latar: new Color("#05071a"),
    kabut: new Color("#1a1638"),
    kepadatanKabut: 0.0042,
    langitAtas: new Color("#03050f"),
    langitTengah: new Color("#0d0f2e"),
    cakrawala: new Color("#2a1d4a"),
    hangat: new Color("#8a3a2a"),
    arahHangat: arah(1, 0, 0),
    bintang: 1,
    arahLangit: arah(-0.42, 0.3, -1),
    bulan: 1,
    matahari: 0,
    warnaMatahari: new Color("#fff6dc"),
    ukuranMatahari: 40,
    warnaHalo: new Color("#7d8cff"),
    halo: 0.35,
    ukuranHalo: 190,
    warnaAmbien: new Color("#6f7fd0"),
    ambien: 1.1,
    hemiAtas: new Color("#8ea0ff"),
    hemiBawah: new Color("#2a1a10"),
    hemi: 1.3,
    warnaSinar: new Color("#b4c4ff"),
    sinar: 1.8,
    bukitJauh: new Color("#1d1b44"),
    bukitDekat: new Color("#131536"),
    tanah: new Color("#14241e"),
    kunang: 1,
    airDalam: new Color("#0d2f57"),
    airTerang: new Color("#8fd0ff"),
    bloom: 0.6,
    pajanan: 1.05,
  },
  sore: {
    latar: new Color("#3a2240"),
    kabut: new Color("#a85a5a"),
    kepadatanKabut: 0.0036,
    langitAtas: new Color("#1f2a66"),
    langitTengah: new Color("#6a3a78"),
    cakrawala: new Color("#ff8a52"),
    hangat: new Color("#ff6a2a"),
    arahHangat: arah(-0.5, 0, -1),
    bintang: 0.18,
    arahLangit: arah(-0.5, 0.07, -1),
    bulan: 0,
    matahari: 1,
    warnaMatahari: new Color("#ffb070"),
    ukuranMatahari: 70,
    warnaHalo: new Color("#ff7a3a"),
    halo: 0.7,
    ukuranHalo: 320,
    warnaAmbien: new Color("#d98a7a"),
    ambien: 0.9,
    hemiAtas: new Color("#ffaa7a"),
    hemiBawah: new Color("#3a2014"),
    hemi: 1.2,
    warnaSinar: new Color("#ff9a5a"),
    sinar: 2.4,
    bukitJauh: new Color("#6a3a5e"),
    bukitDekat: new Color("#472a48"),
    tanah: new Color("#2a3320"),
    kunang: 0.45,
    airDalam: new Color("#3a3466"),
    airTerang: new Color("#ffc08a"),
    bloom: 0.45,
    pajanan: 1.05,
  },
  siang: {
    latar: new Color("#8cc4ee"),
    kabut: new Color("#9cc6e6"),
    kepadatanKabut: 0.002,
    langitAtas: new Color("#2f7fd0"),
    langitTengah: new Color("#6eb0e6"),
    cakrawala: new Color("#a9d2ef"),
    hangat: new Color("#ffe9b8"),
    arahHangat: arah(-0.3, 0, -1),
    bintang: 0,
    arahLangit: arah(-0.3, 0.55, -1),
    bulan: 0,
    matahari: 1,
    warnaMatahari: new Color("#fffbe8"),
    ukuranMatahari: 52,
    warnaHalo: new Color("#fff1c4"),
    halo: 0.55,
    ukuranHalo: 260,
    warnaAmbien: new Color("#ffffff"),
    ambien: 1.15,
    hemiAtas: new Color("#cfe6ff"),
    hemiBawah: new Color("#6a5a3a"),
    hemi: 1.4,
    warnaSinar: new Color("#fff2d8"),
    sinar: 2.8,
    bukitJauh: new Color("#7f9fbc"),
    bukitDekat: new Color("#5d8a6a"),
    tanah: new Color("#4d7a3c"),
    kunang: 0,
    airDalam: new Color("#2a74b0"),
    airTerang: new Color("#ffffff"),
    bloom: 0.12,
    pajanan: 0.95,
  },
};

function salin(s: Suasana): Suasana {
  const hasil = {} as Record<string, unknown>;
  for (const [k, v] of Object.entries(s)) hasil[k] = v instanceof Color || v instanceof Vector3 ? v.clone() : v;
  return hasil as Suasana;
}

export function buatSuasana(awal: Tema) {
  const kini = salin(bahan[awal]);
  let tujuan = bahan[awal];
  let bergerak = false;
  /* Sisa jarak ke suasana tujuan; di bawah ambang, nilai langsung disamakan dan pergeseran berhenti. */
  let sisa = 0;

  return {
    kini,
    atur(tema: Tema, langsung: boolean) {
      tujuan = bahan[tema];
      bergerak = true;
      sisa = 1;
      if (langsung) this.maju(1);
    },
    /* Geser suasana sebesar k (0..1). Mengembalikan true jika masih ada yang berubah. */
    maju(k: number) {
      if (!bergerak) return false;
      sisa *= 1 - k;
      if (sisa < 0.002) k = 1;
      const t = tujuan as Record<string, unknown>;
      const n = kini as Record<string, unknown>;
      for (const key of Object.keys(t)) {
        const a = n[key];
        const b = t[key];
        if (a instanceof Color) a.lerp(b as Color, k);
        else if (a instanceof Vector3) a.lerp(b as Vector3, k).normalize();
        else n[key] = (a as number) + ((b as number) - (a as number)) * k;
      }
      if (k >= 1) bergerak = false;
      return true;
    },
  };
}
