import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  Vector2,
  Vector3,
} from "three";
import { teksturCahaya } from "./bantu";
import { posisiLentera } from "./peta";
import { daftarSubbab, warnaHex } from "@/lib/subbab";
import type { Sentuhan } from "@/lib/dunia";

/* Lima lentera kertas yang mengapung di Bengawan Solo, satu untuk tiap subbab. Lentera menyala terang setelah subbabnya selesai. */
export function buatLentera() {
  const grup = new Group();
  const profil = [
    [0.4, 0],
    [0.66, 0.28],
    [0.76, 0.7],
    [0.66, 1.12],
    [0.4, 1.4],
  ].map(([x, y]) => new Vector2(x, y));
  const geoBadan = new LatheGeometry(profil, 18).translate(0, 0.32, 0);
  const geoTutup = new CylinderGeometry(0.42, 0.42, 0.12, 18);
  const geoRakit = new BoxGeometry(1.9, 0.22, 1.9);
  const geoInti = new SphereGeometry(0.28, 12, 8);
  const geoSentuh = new SphereGeometry(2, 10, 8);
  const bahanKayu = new MeshStandardMaterial({ color: new Color("#3b2618"), roughness: 0.9 });
  const bahanTutup = new MeshStandardMaterial({ color: new Color("#22180f"), roughness: 0.8 });
  const bahanSentuh = new MeshBasicMaterial({ visible: false });
  const cahaya = teksturCahaya(0.25);

  const daftar = daftarSubbab.map((s, i) => {
    const warna = new Color(warnaHex[s.warna]);
    const wadah = new Group();
    wadah.position.copy(posisiLentera[i]).setY(0.22);
    const ayun = new Group();
    wadah.add(ayun);

    const badan = new Mesh(
      geoBadan,
      new MeshStandardMaterial({
        color: warna.clone().multiplyScalar(0.35),
        emissive: warna,
        emissiveIntensity: 0.6,
        roughness: 0.55,
        side: DoubleSide,
        transparent: true,
        opacity: 0.94,
      }),
    );
    const inti = new Mesh(geoInti, new MeshBasicMaterial({ color: new Color("#fff2d0") }));
    inti.position.y = 1;
    const atas = new Mesh(geoTutup, bahanTutup);
    atas.position.y = 1.76;
    const bawah = new Mesh(geoTutup, bahanTutup);
    bawah.position.y = 0.3;
    const rakit = new Mesh(geoRakit, bahanKayu);
    rakit.position.y = 0.11;
    const sinar = new Sprite(
      new SpriteMaterial({
        map: cahaya,
        color: warna,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    );
    sinar.position.y = 1;
    sinar.scale.setScalar(5);
    const sentuh = new Mesh(geoSentuh, bahanSentuh);
    sentuh.position.y = 1;
    sentuh.userData.id = s.id;

    ayun.add(rakit, bawah, badan, inti, atas, sinar);
    wadah.add(sentuh);
    grup.add(wadah);
    return { id: s.id, wadah, ayun, badan, inti, sinar, warna, kuat: 0.6, skala: 1 };
  });

  const posisi = daftar.map(() => new Vector3());
  const kuat = daftar.map(() => 0);

  return {
    grup,
    sentuhan: daftar.map((d) => d.wadah.children[1] as Mesh),
    warna: daftar.map((d) => d.warna),
    posisi,
    kuat,
    update(waktu: number, dt: number, selesai: boolean[], sorot: Sentuhan, langsung: boolean) {
      const k = langsung ? 1 : 1 - Math.exp(-dt * 4);
      daftar.forEach((d, i) => {
        const disorot = sorot === d.id;
        const tujuan = (selesai[i] ? 2.6 : 0.75) + (disorot ? 1.6 : 0);
        d.kuat += (tujuan - d.kuat) * k;
        d.skala += ((disorot ? 1.22 : 1) - d.skala) * k;
        (d.badan.material as MeshStandardMaterial).emissiveIntensity = d.kuat;
        (d.inti.material as MeshBasicMaterial).color.setScalar(0.6 + d.kuat * 0.5);
        d.sinar.material.opacity = 0.18 + d.kuat * 0.2;
        d.sinar.scale.setScalar(3.6 + d.kuat * 1.5);
        const goyang = langsung ? 0 : waktu;
        d.ayun.position.y = Math.sin(goyang * 1.2 + i * 1.7) * 0.14;
        d.ayun.rotation.z = Math.sin(goyang * 0.9 + i) * 0.05;
        d.ayun.rotation.y = goyang * 0.15 + i;
        d.wadah.scale.setScalar(d.skala);
        posisi[i].copy(d.wadah.position).setY(1 + d.ayun.position.y);
        kuat[i] = 0.12 + d.kuat * 0.14;
      });
    },
  };
}
