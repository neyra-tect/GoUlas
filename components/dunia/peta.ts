import { CatmullRomCurve3, Vector3 } from "three";
import type { NamaPose } from "@/lib/dunia";

/* Bengawan Solo mengalir dari hulu (jauh, z negatif) ke hilir (dekat kamera). */
export const kurvaSungai = new CatmullRomCurve3(
  [
    new Vector3(-46, 0, -170),
    new Vector3(-14, 0, -128),
    new Vector3(-30, 0, -86),
    new Vector3(4, 0, -52),
    new Vector3(-10, 0, -18),
    new Vector3(10, 0, 10),
    new Vector3(2, 0, 44),
    new Vector3(-6, 0, 80),
  ],
  false,
  "catmullrom",
  0.5,
);

export const SETENGAH_LEBAR_SUNGAI = 6;

/* Letak lentera A sampai E di sepanjang sungai (parameter panjang busur 0..1). */
export const tLentera = [0.24, 0.36, 0.48, 0.6, 0.71];

export const posisiApi = new Vector3(20, 0, 22);

export const posisiLentera = tLentera.map((t) => kurvaSungai.getPointAt(t));

const titikSungai = Array.from({ length: 240 }, (_, i) => kurvaSungai.getPointAt(i / 239));

export function jarakKeSungai(x: number, z: number) {
  let min = Infinity;
  for (const p of titikSungai) {
    const d = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d < min) min = d;
  }
  return Math.sqrt(min);
}

export type Pose = { posisi: Vector3; lihat: Vector3 };

export const semuaPose: NamaPose[] = [
  "beranda",
  "peta",
  "petunjuk",
  "tujuan",
  "profil",
  "ruang-menulis",
  "masuk",
  "nilai",
  "guru",
  "lentera-a",
  "lentera-b",
  "lentera-c",
  "lentera-d",
  "lentera-e",
];

const v = (x: number, y: number, z: number) => new Vector3(x, y, z);

/* Setiap halaman punya sudut pandang sendiri. Layar tegak memakai susunan lain agar benda utama tidak tertutup teks. */
export function hitungPose(nama: NamaPose, aspek: number): Pose {
  const tegak = aspek < 0.9;
  const F = posisiApi;

  if (nama.startsWith("lentera-")) {
    const i = "abcde".indexOf(nama.slice(-1));
    const L = posisiLentera[Math.max(0, i)];
    return tegak
      ? { posisi: L.clone().add(v(3, 6.5, 24)), lihat: L.clone().add(v(0, -7.5, 0)) }
      : { posisi: L.clone().add(v(13, 6, 19)), lihat: L.clone().add(v(-6.5, 2.2, -2)) };
  }

  switch (nama) {
    case "peta":
      return tegak
        ? { posisi: v(-10, 95, 85), lihat: v(-12, -8, -26) }
        : { posisi: v(34, 60, 40), lihat: v(-38, -24, -50) };
    case "petunjuk":
      return { posisi: v(-24, 10, 40), lihat: v(-6, 9, -80) };
    case "tujuan":
      return { posisi: v(46, 18, 4), lihat: v(-20, 7, -90) };
    case "profil":
      return { posisi: v(-36, 24, 30), lihat: v(10, 4, -60) };
    case "masuk":
      return { posisi: v(-12, 12, 34), lihat: v(14, 3, 10) };
    case "nilai":
      return { posisi: v(28, 22, 36), lihat: v(-8, 4, -40) };
    case "guru":
      return { posisi: v(-20, 32, 42), lihat: v(0, 2, -35) };
    case "ruang-menulis":
      return tegak
        ? { posisi: F.clone().add(v(-3, 7, 24)), lihat: F.clone().add(v(0, -7, 0)) }
        : { posisi: F.clone().add(v(-11, 5, 15)), lihat: F.clone().add(v(-5.5, 3, -3)) };
    default:
      return tegak
        ? { posisi: F.clone().add(v(-3, 9, 32)), lihat: F.clone().add(v(-1, -9, -6)) }
        : { posisi: F.clone().add(v(-16, 7, 26)), lihat: F.clone().add(v(-8, 4, -8)) };
  }
}
