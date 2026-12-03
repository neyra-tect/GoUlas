import { CanvasTexture, SRGBColorSpace, type Material, type Mesh, type Object3D, type Texture } from "three";

/* Fungsi noise untuk shader: dipakai api, air, dan langit. */
export const glslNoise = /* glsl */ `
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise2(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}
`;

/* Bercak cahaya radial untuk sinar, kilau, dan pantulan. */
export function teksturCahaya(lunak = 0.35): CanvasTexture {
  const kanvas = document.createElement("canvas");
  kanvas.width = 128;
  kanvas.height = 128;
  const g = kanvas.getContext("2d");
  if (g) {
    const gradasi = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradasi.addColorStop(0, "rgba(255,255,255,1)");
    gradasi.addColorStop(lunak, "rgba(255,255,255,0.5)");
    gradasi.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gradasi;
    g.fillRect(0, 0, 128, 128);
  }
  const t = new CanvasTexture(kanvas);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/* Bulan: piringan dengan tepi lembut dan bercak samar. */
export function teksturBulan(): CanvasTexture {
  const kanvas = document.createElement("canvas");
  kanvas.width = 256;
  kanvas.height = 256;
  const g = kanvas.getContext("2d");
  if (g) {
    const gradasi = g.createRadialGradient(128, 128, 96, 128, 128, 112);
    gradasi.addColorStop(0, "rgba(255,247,230,1)");
    gradasi.addColorStop(1, "rgba(255,247,230,0)");
    g.fillStyle = gradasi;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = "rgba(190,180,170,0.35)";
    for (const [x, y, r] of [
      [100, 98, 22],
      [150, 140, 30],
      [120, 165, 14],
      [165, 92, 12],
    ]) {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new CanvasTexture(kanvas);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/* Bilangan acak yang selalu sama setiap kali dimuat, supaya letak pohon tidak berubah-ubah. */
export function acakTetap(benih: number) {
  let a = benih >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buangObjek(akar: Object3D) {
  const tekstur = new Set<Texture>();
  akar.traverse((o) => {
    const m = o as Mesh;
    m.geometry?.dispose();
    const bahan = m.material as Material | Material[] | undefined;
    for (const b of Array.isArray(bahan) ? bahan : bahan ? [bahan] : []) {
      const peta = (b as Material & { map?: Texture | null }).map;
      if (peta) tekstur.add(peta);
      b.dispose();
    }
  });
  tekstur.forEach((t) => t.dispose());
}
