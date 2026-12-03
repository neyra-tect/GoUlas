import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DodecahedronGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  PointLight,
  Points,
  ShaderMaterial,
  SphereGeometry,
  type Camera,
} from "three";
import { glslNoise, teksturCahaya } from "./bantu";
import { posisiApi } from "./peta";

const shaderNyala = (benih: number) =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
    uniforms: { uWaktu: { value: 0 }, uBesar: { value: 0 }, uBenih: { value: benih } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uWaktu;
      uniform float uBesar;
      uniform float uBenih;
      varying vec2 vUv;
      ${glslNoise}
      void main() {
        vec2 uv = vUv;
        float t = uWaktu * (1.5 + uBesar * 0.9);
        float n = fbm(vec2(uv.x * 3.0 + uBenih, uv.y * 2.4 - t));
        float n2 = fbm(vec2(uv.x * 6.0 - uBenih, uv.y * 5.0 - t * 1.7));
        float x = (uv.x - 0.5) * 2.0;
        x += (n - 0.5) * 0.6 * uv.y;
        float lebar = mix(0.62, 0.05, pow(uv.y, 0.85));
        float bentuk = 1.0 - smoothstep(lebar * 0.3, lebar, abs(x));
        float tinggi = 1.0 - smoothstep(0.3, 1.0, uv.y + (n2 - 0.5) * 0.4);
        float f = bentuk * tinggi * smoothstep(0.0, 0.06, uv.y);
        f = pow(f, 1.15) * (0.75 + n2 * 0.65);
        vec3 c = mix(vec3(0.55, 0.04, 0.02), vec3(1.0, 0.38, 0.05), smoothstep(0.05, 0.45, f));
        c = mix(c, vec3(1.0, 0.78, 0.32), smoothstep(0.45, 0.8, f));
        c = mix(c, vec3(1.0, 0.97, 0.86), smoothstep(0.8, 1.05, f));
        gl_FragColor = vec4(c * 1.15, clamp(f, 0.0, 1.0) * 0.9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

/* Api abadi Kayangan Api: nyala ber-shader, bara yang naik, batu tungku, dan cahaya yang berkedip. */
export function buatApi(ringan: boolean) {
  const grup = new Group();
  grup.position.copy(posisiApi);

  const nyala = new Group();
  const luar = new Mesh(new PlaneGeometry(3.4, 6, 1, 1).translate(0, 2.9, 0), shaderNyala(0));
  const dalam = new Mesh(new PlaneGeometry(2.2, 4, 1, 1).translate(0, 1.9, 0.05), shaderNyala(7.3));
  nyala.add(luar, dalam);
  grup.add(nyala);

  const bahanBatu = new MeshStandardMaterial({ color: new Color("#2c2b36"), roughness: 0.95, flatShading: true });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const r = 0.45 + ((i * 37) % 10) / 30;
    const batu = new Mesh(new DodecahedronGeometry(r, 0), bahanBatu);
    batu.position.set(Math.cos(a) * 1.7, r * 0.55, Math.sin(a) * 1.7);
    batu.rotation.set(i, i * 2, 0);
    grup.add(batu);
  }

  const sinarTanah = new Mesh(
    new PlaneGeometry(18, 18).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({
      map: teksturCahaya(0.2),
      color: new Color("#ff6a2a"),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  sinarTanah.position.y = 0.04;
  grup.add(sinarTanah);

  const jumlahBara = ringan ? 40 : 90;
  const benih: number[] = [];
  const posisi: number[] = [];
  for (let i = 0; i < jumlahBara; i++) {
    benih.push(Math.random());
    posisi.push(0, 0, 0);
  }
  const geoBara = new BufferGeometry();
  geoBara.setAttribute("position", new Float32BufferAttribute(posisi, 3));
  geoBara.setAttribute("aAcak", new Float32BufferAttribute(benih, 1));
  const bahanBara = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uWaktu: { value: 0 }, uBesar: { value: 0 }, uSkala: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float aAcak;
      uniform float uWaktu;
      uniform float uBesar;
      uniform float uSkala;
      varying float vUmur;
      void main() {
        float umur = fract(uWaktu * (0.22 + aAcak * 0.3) + aAcak * 7.0);
        vUmur = umur;
        vec3 p = vec3(
          sin(aAcak * 91.0) * 0.7 + sin(uWaktu * 1.3 + aAcak * 10.0) * 0.6 * umur,
          0.4 + umur * (6.5 + uBesar * 3.5),
          cos(aAcak * 53.0) * 0.7 + cos(uWaktu * 1.1 + aAcak * 12.0) * 0.6 * umur
        );
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = min(uSkala * (1.0 - umur) * (1.0 + uBesar * 0.5) * 70.0 / -mv.z, 26.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vUmur;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, r) * (1.0 - vUmur);
        vec3 c = mix(vec3(1.0, 0.85, 0.45), vec3(1.0, 0.3, 0.08), vUmur);
        gl_FragColor = vec4(c * 2.0, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  grup.add(new Points(geoBara, bahanBara));

  const cahaya = new PointLight(new Color("#ff8a3d"), 260, 0, 2);
  cahaya.position.y = 3;
  grup.add(cahaya);

  const sentuhan = new Mesh(new SphereGeometry(2.8, 12, 8), new MeshBasicMaterial({ visible: false }));
  sentuhan.position.y = 2.6;
  sentuhan.userData.id = "api";
  grup.add(sentuhan);

  let kuat = 1;

  return {
    grup,
    sentuhan,
    bahanBara,
    get kuat() {
      return kuat;
    },
    update(waktu: number, besar: number, kamera: Camera) {
      nyala.rotation.y = Math.atan2(kamera.position.x - posisiApi.x, kamera.position.z - posisiApi.z);
      const skala = 1 + besar * 0.55;
      nyala.scale.set(skala, skala, skala);
      for (const m of [luar.material, dalam.material]) {
        m.uniforms.uWaktu.value = waktu;
        m.uniforms.uBesar.value = besar;
      }
      bahanBara.uniforms.uWaktu.value = waktu;
      bahanBara.uniforms.uBesar.value = besar;
      const kedip = 0.86 + 0.08 * Math.sin(waktu * 11.3) + 0.06 * Math.sin(waktu * 23.7 + 1.3);
      kuat = kedip * (1 + besar * 0.7);
      cahaya.intensity = 260 * kuat;
      (sinarTanah.material as MeshBasicMaterial).opacity = 0.45 * kuat;
    },
  };
}
