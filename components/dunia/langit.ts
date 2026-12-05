import {
  AdditiveBlending,
  BackSide,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Mesh,
  Points,
  ShaderMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  Vector3,
} from "three";
import { teksturBulan, teksturCahaya } from "./bantu";

/* Kubah langit, bintang yang berkelip, dan bulan. Grup ini mengikuti kamera sehingga langit terasa tak berujung. */
export function buatLangit(ringan: boolean) {
  const grup = new Group();

  const kubah = new Mesh(
    new SphereGeometry(600, 32, 16),
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uAtas: { value: new Color("#03050f") },
        uTengah: { value: new Color("#0d0f2e") },
        uCakrawala: { value: new Color("#2a1d4a") },
        uHangat: { value: new Color("#8a3a2a") },
        uArahHangat: { value: new Vector3(1, 0, 0) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vArah;
        void main() {
          vArah = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uAtas;
        uniform vec3 uTengah;
        uniform vec3 uCakrawala;
        uniform vec3 uHangat;
        uniform vec3 uArahHangat;
        varying vec3 vArah;
        void main() {
          float h = vArah.y;
          vec3 c = mix(uCakrawala, uTengah, smoothstep(0.0, 0.22, h));
          c = mix(c, uAtas, smoothstep(0.22, 0.85, h));
          /* Cahaya hangat di cakrawala, paling kuat ke arah matahari (atau ke timur saat malam). */
          float arahHangat = dot(normalize(vec3(vArah.x, 0.0, vArah.z)), uArahHangat);
          float hangat = pow(max(0.0, 1.0 - abs(h) * 5.0), 2.0) * smoothstep(-0.3, 0.9, arahHangat);
          c += uHangat * hangat * 0.45;
          c = mix(c, uCakrawala * 0.35, smoothstep(0.0, -0.2, h));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }),
  );
  kubah.renderOrder = -10;
  grup.add(kubah);

  const jumlah = ringan ? 900 : 1900;
  const posisi: number[] = [];
  const acak: number[] = [];
  const ukuran: number[] = [];
  for (let i = 0; i < jumlah; i++) {
    const y = 0.04 + Math.pow(Math.random(), 0.75) * 0.96;
    const sudut = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - y * y);
    posisi.push(Math.cos(sudut) * r * 520, y * 520, Math.sin(sudut) * r * 520);
    acak.push(Math.random());
    ukuran.push(1.2 + Math.pow(Math.random(), 7) * 4.2);
  }
  const geoBintang = new BufferGeometry();
  geoBintang.setAttribute("position", new Float32BufferAttribute(posisi, 3));
  geoBintang.setAttribute("aAcak", new Float32BufferAttribute(acak, 1));
  geoBintang.setAttribute("aUkuran", new Float32BufferAttribute(ukuran, 1));
  const bahanBintang = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    fog: false,
    uniforms: { uWaktu: { value: 0 }, uSkala: { value: 1 }, uWarna: { value: new Color("#e9ecff") }, uRedup: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aAcak;
      attribute float aUkuran;
      uniform float uWaktu;
      uniform float uSkala;
      varying float vKedip;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        vKedip = 0.55 + 0.45 * sin(uWaktu * (0.6 + aAcak * 2.4) + aAcak * 60.0);
        gl_PointSize = aUkuran * uSkala;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uWarna;
      uniform float uRedup;
      varying float vKedip;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = pow(smoothstep(0.5, 0.0, r), 2.0) * vKedip * uRedup;
        gl_FragColor = vec4(uWarna * 1.6, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const bintang = new Points(geoBintang, bahanBintang);
  bintang.renderOrder = -9;
  grup.add(bintang);

  /* Bulan di arah hulu, sedikit ke kiri, supaya tampak di sebagian besar sudut pandang. */
  const arahBulan = new Vector3(-0.42, 0.3, -1).normalize();
  const halo = new Sprite(
    new SpriteMaterial({
      map: teksturCahaya(0.18),
      color: new Color("#7d8cff"),
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: AdditiveBlending,
      fog: false,
    }),
  );
  halo.position.copy(arahBulan).multiplyScalar(470);
  halo.scale.setScalar(190);
  halo.renderOrder = -8;
  const bulan = new Sprite(
    new SpriteMaterial({ map: teksturBulan(), color: new Color(1.6, 1.5, 1.35), depthWrite: false, fog: false }),
  );
  bulan.position.copy(arahBulan).multiplyScalar(480);
  bulan.scale.setScalar(46);
  bulan.renderOrder = -7;
  /* Matahari untuk tema siang dan sore; saat malam disembunyikan. */
  const matahari = new Sprite(
    new SpriteMaterial({
      map: teksturCahaya(0.12),
      color: new Color("#fff6dc"),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
      fog: false,
    }),
  );
  matahari.renderOrder = -7;
  grup.add(halo, bulan, matahari);

  return {
    grup,
    arahBulan,
    bahanBintang,
    bahanKubah: kubah.material,
    halo,
    bulan,
    matahari,
    update(waktu: number, posisiKamera: Vector3) {
      grup.position.copy(posisiKamera);
      bahanBintang.uniforms.uWaktu.value = waktu;
    },
  };
}
