import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Points,
  Quaternion,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Vector3,
} from "three";
import { acakTetap } from "./bantu";
import { hitungPose, jarakKeSungai, posisiApi, semuaPose, SETENGAH_LEBAR_SUNGAI } from "./peta";

/* Siluet Pegunungan Kendeng: punggung bukit dari jumlah gelombang sinus. */
function punggungBukit(z: number, dasar: number, tinggi: number, benih: number, warna: string) {
  const bentuk = new Shape();
  bentuk.moveTo(-900, -10);
  for (let x = -900; x <= 900; x += 24) {
    const y =
      dasar +
      tinggi *
        (0.5 +
          0.26 * Math.sin(x * 0.009 + benih) +
          0.16 * Math.sin(x * 0.023 + benih * 2.1) +
          0.08 * Math.sin(x * 0.061 + benih * 3.7));
    bentuk.lineTo(x, y);
  }
  bentuk.lineTo(900, -10);
  bentuk.closePath();
  const bukit = new Mesh(new ShapeGeometry(bentuk), new MeshBasicMaterial({ color: new Color(warna) }));
  bukit.position.z = z;
  return bukit;
}

export function buatAlam(ringan: boolean) {
  const grup = new Group();

  const tanah = new Mesh(
    new PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2),
    new MeshStandardMaterial({
      color: new Color("#14241e"),
      roughness: 1,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: 2,
      polygonOffsetUnits: 2,
    }),
  );

  /* Pohon tidak boleh tumbuh tepat di depan kamera di sudut pandang mana pun. */
  const titikKamera = semuaPose.flatMap((nama) => [hitungPose(nama, 1.6).posisi, hitungPose(nama, 0.5).posisi]);
  const dekatKamera = (x: number, z: number) => titikKamera.some((k) => Math.hypot(k.x - x, k.z - z) < 16);
  grup.add(tanah);

  const bukitJauh = punggungBukit(-340, 18, 78, 1.3, "#1d1b44");
  const bukitDekat = punggungBukit(-260, 6, 50, 4.1, "#131536");
  grup.add(bukitJauh, bukitDekat);

  /* Pohon jati bergaya low-poly di kedua tepi sungai. */
  const acak = acakTetap(20260927);
  const jumlah = ringan ? 50 : 96;
  const daun = new InstancedMesh(
    new IcosahedronGeometry(1, 0),
    new MeshStandardMaterial({ color: new Color("#ffffff"), roughness: 0.85, flatShading: true }),
    jumlah,
  );
  const batang = new InstancedMesh(
    new CylinderGeometry(0.16, 0.28, 1, 6).translate(0, 0.5, 0),
    new MeshStandardMaterial({ color: new Color("#2a1d16"), roughness: 1 }),
    jumlah,
  );
  const m = new Matrix4();
  const q = new Quaternion();
  const sumbuY = new Vector3(0, 1, 0);
  const warnaGelap = new Color("#1a4a34");
  const warnaTerang = new Color("#3d7046");
  const warna = new Color();
  let n = 0;
  for (let coba = 0; coba < 2000 && n < jumlah; coba++) {
    const x = -120 + acak() * 240;
    const z = -230 + acak() * 300;
    if (jarakKeSungai(x, z) < SETENGAH_LEBAR_SUNGAI + 4) continue;
    if (Math.hypot(x - posisiApi.x, z - posisiApi.z) < 10) continue;
    if (z > 18 && Math.abs(x - 8) < 34) continue;
    if (dekatKamera(x, z)) continue;
    const s = 1.8 + acak() * 2.6;
    q.setFromAxisAngle(sumbuY, acak() * Math.PI * 2);
    m.compose(new Vector3(x, s * 1.75, z), q, new Vector3(s * 1.15, s * 1.3, s * 1.15));
    daun.setMatrixAt(n, m);
    daun.setColorAt(n, warna.copy(warnaGelap).lerp(warnaTerang, acak()));
    m.compose(new Vector3(x, 0, z), q, new Vector3(s, s * 1.4, s));
    batang.setMatrixAt(n, m);
    n++;
  }
  daun.count = n;
  batang.count = n;
  grup.add(daun, batang);

  /* Kunang-kunang yang melayang dan berkedip. */
  const jumlahKunang = ringan ? 70 : 170;
  const posisi: number[] = [];
  const benih: number[] = [];
  for (let i = 0; i < jumlahKunang; i++) {
    posisi.push(-55 + Math.random() * 110, 0.6 + Math.random() * 5, -130 + Math.random() * 180);
    benih.push(Math.random());
  }
  const geoKunang = new BufferGeometry();
  geoKunang.setAttribute("position", new Float32BufferAttribute(posisi, 3));
  geoKunang.setAttribute("aAcak", new Float32BufferAttribute(benih, 1));
  const bahanKunang = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uWaktu: { value: 0 }, uSkala: { value: 1 }, uWarna: { value: new Color("#ffe58a") }, uRedup: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aAcak;
      uniform float uWaktu;
      uniform float uSkala;
      varying float vNyala;
      void main() {
        vec3 p = position;
        p.x += sin(uWaktu * 0.35 + aAcak * 30.0) * 1.8;
        p.y += sin(uWaktu * 0.5 + aAcak * 17.0) * 0.8;
        p.z += cos(uWaktu * 0.3 + aAcak * 23.0) * 1.8;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float k = sin(uWaktu * (0.8 + aAcak * 1.4) + aAcak * 40.0) * 0.5 + 0.5;
        vNyala = pow(k, 3.0);
        gl_PointSize = min(uSkala * (2.0 + 7.0 * vNyala) * (40.0 / -mv.z), 44.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uWarna;
      uniform float uRedup;
      varying float vNyala;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = pow(smoothstep(0.5, 0.0, r), 1.6) * vNyala * uRedup;
        gl_FragColor = vec4(uWarna * 2.2, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  grup.add(new Points(geoKunang, bahanKunang));

  return {
    grup,
    bahanKunang,
    bahanTanah: tanah.material as MeshStandardMaterial,
    bahanBukit: [bukitJauh.material, bukitDekat.material] as MeshBasicMaterial[],
    update(waktu: number) {
      bahanKunang.uniforms.uWaktu.value = waktu;
    },
  };
}
