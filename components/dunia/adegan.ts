import {
  ACESFilmicToneMapping,
  AmbientLight,
  Color,
  DirectionalLight,
  FogExp2,
  HemisphereLight,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { buatAir } from "./air";
import { buatAlam } from "./alam";
import { buatApi } from "./api";
import { buangObjek } from "./bantu";
import { buatLangit } from "./langit";
import { buatLentera } from "./lentera";
import { hitungPose, tLentera } from "./peta";
import { buatSuasana } from "./suasana";
import type { NamaPose, Proyeksi, Sentuhan } from "@/lib/dunia";
import type { Tema } from "@/lib/tema";

export type Keadaan = { selesai: boolean[]; apiBesar: boolean; sorot: Sentuhan };

export type Dunia = {
  aturPose: (nama: NamaPose, langsung: boolean) => void;
  aturGulir: (p: number) => void;
  aturPenunjuk: (x: number, y: number) => void;
  aturKeadaan: (k: Keadaan) => void;
  aturSuasana: (tema: Tema, langsung: boolean) => void;
  sentuh: (x: number, y: number) => Sentuhan;
  proyeksiLentera: (i: number) => Proyeksi;
  ukur: (lebar: number, tinggi: number) => void;
  frame: (waktu: number, dt: number, diam: boolean) => void;
  buang: () => void;
};

export function buatDunia(kanvas: HTMLCanvasElement, ringan: boolean, tema: Tema): Dunia | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas: kanvas, antialias: !ringan, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  const rasioPiksel = Math.min(window.devicePixelRatio, ringan ? 1.25 : 1.75);
  renderer.setPixelRatio(rasioPiksel);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const adegan = new Scene();
  const latar = new Color("#05071a");
  adegan.background = latar;
  const kabut = new FogExp2(new Color("#1a1638"), 0.0042);
  adegan.fog = kabut;

  /* Bidang dekat 0,5 menjaga ketelitian kedalaman, supaya permukaan sungai tidak "tenggelam" ke tanah dari kejauhan. */
  const kamera = new PerspectiveCamera(45, 1, 0.5, 2000);

  const ambien = new AmbientLight(new Color("#6f7fd0"), 1.1);
  const hemi = new HemisphereLight(new Color("#8ea0ff"), new Color("#2a1a10"), 1.3);
  /* Sinar dari bulan saat malam, dari matahari saat siang dan sore. */
  const cahayaLangit = new DirectionalLight(new Color("#b4c4ff"), 1.8);
  adegan.add(ambien, hemi, cahayaLangit);

  const langit = buatLangit(ringan);
  const alam = buatAlam(ringan);
  const air = buatAir();
  const api = buatApi(ringan);
  const lentera = buatLentera();
  adegan.add(langit.grup, alam.grup, air.grup, api.grup, lentera.grup);

  let komposer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  if (!ringan) {
    komposer = new EffectComposer(renderer);
    komposer.setPixelRatio(rasioPiksel);
    komposer.addPass(new RenderPass(adegan, kamera));
    bloom = new UnrealBloomPass(new Vector2(512, 512), 0.6, 0.5, 0.72);
    komposer.addPass(bloom);
    komposer.addPass(new OutputPass());
  }

  const skalaTitik = [langit.bahanBintang, alam.bahanKunang, api.bahanBara];
  skalaTitik.forEach((b) => (b.uniforms.uSkala.value = rasioPiksel));

  const suasana = buatSuasana(tema);
  function terapkanSuasana() {
    const s = suasana.kini;
    latar.copy(s.latar);
    kabut.color.copy(s.kabut);
    kabut.density = s.kepadatanKabut;
    const u = langit.bahanKubah.uniforms;
    u.uAtas.value.copy(s.langitAtas);
    u.uTengah.value.copy(s.langitTengah);
    u.uCakrawala.value.copy(s.cakrawala);
    u.uHangat.value.copy(s.hangat);
    u.uArahHangat.value.copy(s.arahHangat);
    langit.bahanBintang.uniforms.uRedup.value = s.bintang;
    langit.bulan.material.opacity = s.bulan;
    langit.bulan.visible = s.bulan > 0.01;
    langit.bulan.position.copy(s.arahLangit).multiplyScalar(480);
    langit.matahari.material.color.copy(s.warnaMatahari);
    langit.matahari.material.opacity = s.matahari;
    langit.matahari.visible = s.matahari > 0.01;
    langit.matahari.position.copy(s.arahLangit).multiplyScalar(480);
    langit.matahari.scale.setScalar(s.ukuranMatahari);
    langit.halo.material.color.copy(s.warnaHalo);
    langit.halo.material.opacity = s.halo;
    langit.halo.position.copy(s.arahLangit).multiplyScalar(470);
    langit.halo.scale.setScalar(s.ukuranHalo);
    ambien.color.copy(s.warnaAmbien);
    ambien.intensity = s.ambien;
    hemi.color.copy(s.hemiAtas);
    hemi.groundColor.copy(s.hemiBawah);
    hemi.intensity = s.hemi;
    cahayaLangit.color.copy(s.warnaSinar);
    cahayaLangit.intensity = s.sinar;
    cahayaLangit.position.copy(s.arahLangit).multiplyScalar(200);
    alam.bahanTanah.color.copy(s.tanah);
    alam.bahanBukit[0].color.copy(s.bukitJauh);
    alam.bahanBukit[1].color.copy(s.bukitDekat);
    alam.bahanKunang.uniforms.uRedup.value = s.kunang;
    air.bahanAir.uniforms.uDalam.value.copy(s.airDalam);
    air.bahanAir.uniforms.uTerang.value.copy(s.airTerang);
    if (bloom) bloom.strength = s.bloom;
    renderer.toneMappingExposure = s.pajanan;
  }
  terapkanSuasana();

  let lebar = 1;
  let tinggi = 1;
  let pose: NamaPose = "beranda";
  const posSekarang = new Vector3();
  const lihatSekarang = new Vector3();
  let posTujuan = new Vector3();
  let lihatTujuan = new Vector3();
  let gulir = 0;
  let gulirHalus = 0;
  const penunjuk = new Vector2();
  const penunjukHalus = new Vector2();
  let besar = 0;
  let keadaan: Keadaan = { selesai: [false, false, false, false, false], apiBesar: false, sorot: null };
  let mulai = true;

  const kameraAkhir = new Vector3();
  const lihatAkhir = new Vector3();
  const kanan = new Vector3();
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const sasaran = [api.sentuhan, ...lentera.sentuhan];
  const bantu = new Vector3();

  function tentukanPose(langsung: boolean) {
    const p = hitungPose(pose, lebar / tinggi);
    posTujuan = p.posisi;
    lihatTujuan = p.lihat;
    if (langsung || mulai) {
      posSekarang.copy(posTujuan);
      lihatSekarang.copy(lihatTujuan);
      mulai = false;
    }
  }

  function aturPerahu() {
    let terakhir = -1;
    keadaan.selesai.forEach((s, i) => {
      if (s) terakhir = i;
    });
    air.aturPerahu(terakhir < 0 ? 0.12 : tLentera[terakhir] + 0.035);
  }

  return {
    aturPose(nama, langsung) {
      pose = nama;
      tentukanPose(langsung);
    },
    aturGulir(p) {
      gulir = Math.min(Math.max(p, 0), 1.6);
    },
    aturPenunjuk(x, y) {
      penunjuk.set(x, y);
    },
    aturKeadaan(k) {
      keadaan = k;
      aturPerahu();
    },
    aturSuasana(t, langsung) {
      suasana.atur(t, langsung);
      if (langsung) terapkanSuasana();
    },
    sentuh(x, y) {
      ndc.set((x / lebar) * 2 - 1, -(y / tinggi) * 2 + 1);
      raycaster.setFromCamera(ndc, kamera);
      const kena = raycaster.intersectObjects(sasaran, false)[0];
      return (kena?.object.userData.id as Sentuhan) ?? null;
    },
    proyeksiLentera(i) {
      bantu.copy(lentera.posisi[i]).setY(lentera.posisi[i].y + 1.6).project(kamera);
      const x = (bantu.x * 0.5 + 0.5) * lebar;
      const y = (-bantu.y * 0.5 + 0.5) * tinggi;
      return { x, y, tampak: bantu.z < 1 && x > -40 && x < lebar + 40 && y > -40 && y < tinggi + 40 };
    },
    ukur(l, t) {
      lebar = l;
      tinggi = t;
      renderer.setSize(l, t, false);
      komposer?.setSize(l, t);
      bloom?.resolution.set(l / 2, t / 2);
      kamera.aspect = l / t;
      kamera.fov = l / t < 0.9 ? 58 : 45;
      kamera.updateProjectionMatrix();
      tentukanPose(false);
    },
    frame(waktu, dt, diam) {
      const k = diam ? 1 : 1 - Math.exp(-dt * 1.6);
      posSekarang.lerp(posTujuan, k);
      lihatSekarang.lerp(lihatTujuan, k);
      penunjukHalus.lerp(penunjuk, diam ? 1 : 1 - Math.exp(-dt * 3));
      gulirHalus += (gulir - gulirHalus) * (diam ? 1 : 1 - Math.exp(-dt * 6));
      besar += ((keadaan.apiBesar ? 1 : 0) - besar) * (diam ? 1 : 1 - Math.exp(-dt * 3));
      if (suasana.maju(diam ? 1 : 1 - Math.exp(-dt * 1.4))) terapkanSuasana();

      /* Saat halaman digulir, pandangan naik ke langit sehingga teks berada di atas latar yang tenang. */
      kanan.subVectors(lihatSekarang, posSekarang).cross(kamera.up).normalize();
      kameraAkhir
        .copy(posSekarang)
        .addScaledVector(kanan, penunjukHalus.x * 1.4)
        .add(bantu.set(0, gulirHalus * 2.5 + penunjukHalus.y * 0.7, 0));
      lihatAkhir.copy(lihatSekarang).add(bantu.set(0, gulirHalus * 26, 0));
      kamera.position.copy(kameraAkhir);
      kamera.lookAt(lihatAkhir);

      langit.update(waktu, kamera.position);
      alam.update(waktu);
      api.update(waktu, besar, kamera);
      lentera.update(waktu, dt, keadaan.selesai, keadaan.sorot, diam);
      air.update(waktu, dt, diam, lentera, api.kuat);

      if (komposer) komposer.render(dt);
      else renderer.render(adegan, kamera);
    },
    buang() {
      buangObjek(adegan);
      komposer?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
