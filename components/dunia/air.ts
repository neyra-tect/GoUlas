import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  UniformsLib,
  UniformsUtils,
  Vector3,
} from "three";
import { glslNoise, teksturCahaya } from "./bantu";
import { kurvaSungai, posisiApi, SETENGAH_LEBAR_SUNGAI } from "./peta";

function pitaSungai() {
  const segmen = 420;
  const posisi: number[] = [];
  const uv: number[] = [];
  const indeks: number[] = [];
  const panjang = kurvaSungai.getLength();
  for (let i = 0; i <= segmen; i++) {
    const t = i / segmen;
    const p = kurvaSungai.getPointAt(t);
    const tg = kurvaSungai.getTangentAt(t);
    const nx = -tg.z;
    const nz = tg.x;
    const w = SETENGAH_LEBAR_SUNGAI;
    posisi.push(p.x + nx * w, 0.3, p.z + nz * w, p.x - nx * w, 0.3, p.z - nz * w);
    const v = (t * panjang) / 12;
    uv.push(0, v, 1, v);
  }
  for (let i = 0; i < segmen; i++) {
    const a = i * 2;
    indeks.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(posisi, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(indeks);
  return g;
}

/* Perahu kecil yang berlayar ke lentera terakhir yang sudah dinyalakan. */
function buatPerahu() {
  const perahu = new Group();
  const lambung = new Shape();
  lambung.moveTo(0, 2.4);
  lambung.lineTo(0.85, 1.0);
  lambung.lineTo(0.72, -1.8);
  lambung.lineTo(-0.72, -1.8);
  lambung.lineTo(-0.85, 1.0);
  lambung.closePath();
  const geoLambung = new ExtrudeGeometry(lambung, {
    depth: 0.55,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 1,
  });
  geoLambung.translate(0, 0, -0.27);
  geoLambung.rotateX(Math.PI / 2);
  const badan = new Mesh(geoLambung, new MeshStandardMaterial({ color: new Color("#6a3d22"), roughness: 0.8 }));
  badan.position.y = 0.2;

  const tiang = new Mesh(
    new CylinderGeometry(0.05, 0.06, 2.6, 6),
    new MeshStandardMaterial({ color: new Color("#2a1d16") }),
  );
  tiang.position.set(0, 1.5, 0.1);
  const bentukLayar = new Shape();
  bentukLayar.moveTo(0, 0);
  bentukLayar.lineTo(0, 2.1);
  bentukLayar.lineTo(1.4, 0);
  bentukLayar.closePath();
  const layar = new Mesh(
    new ShapeGeometry(bentukLayar),
    new MeshStandardMaterial({ color: new Color("#eadfc8"), side: DoubleSide, roughness: 0.9 }),
  );
  layar.rotation.y = -Math.PI / 2;
  layar.position.set(0, 0.55, 0.15);

  const pelita = new Mesh(new SphereGeometry(0.16, 10, 8), new MeshBasicMaterial({ color: new Color(2, 1.5, 0.7) }));
  pelita.position.set(0, 0.7, 1.7);
  const sinar = new Sprite(
    new SpriteMaterial({
      map: teksturCahaya(0.2),
      color: new Color("#ffb85c"),
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  sinar.position.copy(pelita.position);
  sinar.scale.setScalar(2.4);

  perahu.add(badan, tiang, layar, pelita, sinar);
  return perahu;
}

export function buatAir() {
  const grup = new Group();

  const bahan = new ShaderMaterial({
    fog: true,
    side: DoubleSide,
    uniforms: UniformsUtils.merge([
      UniformsLib.fog,
      {
        uWaktu: { value: 0 },
        uDalam: { value: new Color("#0d2f57") },
        uTerang: { value: new Color("#8fd0ff") },
        uApiPos: { value: posisiApi.clone() },
        uApiKuat: { value: 1 },
        uLenPos: { value: Array.from({ length: 5 }, () => new Vector3()) },
        uLenWarna: { value: Array.from({ length: 5 }, () => new Color()) },
        uLenKuat: { value: [0, 0, 0, 0, 0] },
      },
    ]),
    vertexShader: /* glsl */ `
      #include <fog_pars_vertex>
      varying vec2 vUv;
      varying vec3 vDunia;
      void main() {
        vUv = uv;
        vec4 w = modelMatrix * vec4(position, 1.0);
        vDunia = w.xyz;
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <fog_pars_fragment>
      uniform float uWaktu;
      uniform vec3 uDalam;
      uniform vec3 uTerang;
      uniform vec3 uApiPos;
      uniform float uApiKuat;
      uniform vec3 uLenPos[5];
      uniform vec3 uLenWarna[5];
      uniform float uLenKuat[5];
      varying vec2 vUv;
      varying vec3 vDunia;
      ${glslNoise}
      void main() {
        float tepi = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
        float arus = fbm(vec2(vUv.x * 3.0, vUv.y * 1.2 - uWaktu * 0.25));
        float riak = noise2(vec2(vUv.x * 46.0, vUv.y * 16.0 - uWaktu * 1.4));
        float kilau = smoothstep(0.84, 0.99, riak) * (0.35 + arus);
        /* Kilau memudar di dekat kamera agar tidak tampak seperti coretan besar. */
        float jauh = smoothstep(8.0, 40.0, length(cameraPosition - vDunia));
        vec3 c = mix(uDalam * 0.5, uDalam * 1.3, arus);
        c += uTerang * kilau * mix(0.12, 0.42, jauh);
        float dApi = length(vDunia.xz - uApiPos.xz);
        c += vec3(1.0, 0.42, 0.12) * uApiKuat * exp(-dApi * 0.15) * (0.5 + 0.5 * riak);
        for (int i = 0; i < 5; i++) {
          vec2 d = vDunia.xz - uLenPos[i].xz;
          float g = exp(-dot(d, d) * 0.16) + exp(-(d.x * d.x * 0.7 + d.y * d.y * 0.025)) * 0.45;
          c += uLenWarna[i] * uLenKuat[i] * g * (0.5 + 0.5 * riak);
        }
        c *= mix(0.4, 1.0, tepi);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });
  const sungai = new Mesh(pitaSungai(), bahan);
  grup.add(sungai);

  const perahu = buatPerahu();
  grup.add(perahu);
  let tPerahu = 0.12;
  let tTujuan = 0.12;
  const p = new Vector3();
  const tg = new Vector3();

  return {
    grup,
    bahanAir: bahan,
    aturPerahu(t: number) {
      tTujuan = t;
    },
    update(
      waktu: number,
      dt: number,
      langsung: boolean,
      lentera: { posisi: Vector3[]; warna: Color[]; kuat: number[] },
      apiKuat: number,
    ) {
      const u = bahan.uniforms;
      u.uWaktu.value = waktu;
      u.uApiKuat.value = apiKuat;
      for (let i = 0; i < 5; i++) {
        u.uLenPos.value[i].copy(lentera.posisi[i]);
        u.uLenWarna.value[i].copy(lentera.warna[i]);
        u.uLenKuat.value[i] = lentera.kuat[i];
      }

      tPerahu = langsung ? tTujuan : tPerahu + (tTujuan - tPerahu) * (1 - Math.exp(-dt * 0.9));
      kurvaSungai.getPointAt(Math.min(Math.max(tPerahu, 0), 1), p);
      kurvaSungai.getTangentAt(Math.min(Math.max(tPerahu, 0), 1), tg);
      perahu.position.set(p.x - tg.z * 2.6, langsung ? 0.32 : 0.32 + Math.sin(waktu * 1.6) * 0.07, p.z + tg.x * 2.6);
      perahu.rotation.set(0, Math.atan2(tg.x, tg.z), langsung ? 0 : Math.sin(waktu * 1.2) * 0.05);
    },
  };
}
