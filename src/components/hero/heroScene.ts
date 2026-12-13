import {
  CanvasTexture,
  ClampToEdgeWrapping,
  Group,
  ImageBitmapLoader,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NoColorSpace,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  type Texture,
  TextureLoader,
  WebGLRenderer,
} from "three";

export type HeroTextureSet = {
  key: string;
  sketch: string;
  render: string;
  depth: string;
  /** lebar / tinggi gambar */
  aspect: number;
  /** titik fokus (u dari kiri, v dari bawah) yang dijaga tetap terlihat saat gambar terpotong */
  focus: readonly [number, number];
  segments: readonly [number, number];
};

const FOV = 30;
const OVERSCAN = 1.1;
const MAX_RELIEF = 0.15;

const WIPE = /* glsl */ `
uniform float uReveal;
uniform float uTime;
float wipeMask(vec2 uv) {
  float wobble = sin(uv.y * 14.0 + uTime * 0.5) * 0.010 + sin(uv.y * 41.0 - uTime * 0.3) * 0.004;
  float coord = uv.x * 0.84 + (1.0 - uv.y) * 0.16 + wobble;
  float edge = mix(-0.10, 1.10, uReveal);
  return 1.0 - smoothstep(edge - 0.06, edge + 0.06, coord);
}
`;

const vertexShader = /* glsl */ `
uniform sampler2D tDepth;
uniform float uRelief;
uniform float uSketchRelief;
varying vec2 vUv;
${WIPE}
void main() {
  vUv = uv;
  float depth = texture2D(tDepth, uv).r;
  float mask = wipeMask(uv);
  vec3 p = position;
  // Bagian yang sudah "terbangun" terangkat menjadi relief; sketsa hampir datar.
  p.z += depth * (uSketchRelief + uRelief * mask);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

const fragmentShader = /* glsl */ `
precision highp float;
uniform sampler2D tSketch;
uniform sampler2D tRender;
uniform vec3 uGold;
varying vec2 vUv;
${WIPE}
void main() {
  vec3 sketch = texture2D(tSketch, vUv).rgb;
  vec3 render = texture2D(tRender, vUv).rgb;
  float mask = wipeMask(vUv);
  float band = mask * (1.0 - mask) * 4.0;
  // Tepat di belakang garis sapuan, render masih pucat seperti cat dasar.
  float luma = dot(render, vec3(0.299, 0.587, 0.114));
  vec3 primer = vec3(luma) * vec3(1.06, 1.0, 0.9);
  vec3 built = mix(primer, render, smoothstep(0.45, 1.0, mask));
  vec3 color = mix(sketch, built, mask);
  // Garis sketsa menyala emas saat dilewati sapuan.
  float line = smoothstep(0.28, 0.7, dot(sketch, vec3(0.3333)));
  color += uGold * band * (0.16 + 0.85 * line);
  gl_FragColor = vec4(color, 1.0);
}
`;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Serahkan kendali ke browser satu frame, supaya unggahan GPU tidak menumpuk jadi satu long task. */
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

export type HeroScene = ReturnType<typeof createHeroScene>;

/** Adegan hero: bidang bergambar yang berubah dari sketsa ke render dan terangkat menjadi relief 3D. */
export function createHeroScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  renderer.setClearColor(0x1e1c19, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.05, 20);
  const group = new Group();
  scene.add(group);

  const uniforms = {
    tSketch: { value: null as Texture | null },
    tRender: { value: null as Texture | null },
    tDepth: { value: null as Texture | null },
    uReveal: { value: 0 },
    uRelief: { value: 0 },
    uSketchRelief: { value: 0.02 },
    uTime: { value: 0 },
    uGold: { value: [0.914, 0.639, 0.102] },
  };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader });
  // ImageBitmap di-decode di luar main thread; TextureLoader hanya cadangan browser lama.
  const bitmapLoader =
    typeof createImageBitmap === "function"
      ? new ImageBitmapLoader().setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" })
      : null;
  const imageLoader = new TextureLoader();
  const loadTexture = async (url: string): Promise<Texture> => {
    if (!bitmapLoader) return imageLoader.loadAsync(url);
    const bitmap = await bitmapLoader.loadAsync(url);
    const texture = new CanvasTexture(bitmap);
    // flipY diabaikan untuk ImageBitmap; pembalikan sudah dilakukan saat decode.
    texture.flipY = false;
    texture.onUpdate = () => {
      bitmap.close();
      texture.onUpdate = null;
    };
    return texture;
  };
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  let mesh: Mesh<PlaneGeometry, ShaderMaterial> | null = null;
  let textures: Texture[] = [];
  let current: HeroTextureSet | null = null;
  let width = 1;
  let height = 1;
  let baseDistance = 2;
  let basePos: [number, number] = [0, 0];
  let disposed = false;
  let loadToken = 0;

  const layout = () => {
    if (!current) return;
    const viewAspect = width / height;
    const visibleH = Math.min(1, current.aspect / viewAspect) / OVERSCAN;
    const visibleW = visibleH * viewAspect;
    baseDistance = visibleH / (2 * Math.tan((FOV * Math.PI) / 360));
    const maxX = Math.max(0, (current.aspect - visibleW * 1.06) / 2);
    const maxY = Math.max(0, (1 - visibleH * 1.06) / 2);
    const clamp = (v: number, m: number) => Math.min(m, Math.max(-m, v));
    basePos = [clamp((0.5 - current.focus[0]) * current.aspect, maxX), clamp(0.5 - current.focus[1], maxY)];
    camera.aspect = viewAspect;
    camera.updateProjectionMatrix();
  };

  const prepare = (texture: Texture, mip: boolean) => {
    texture.colorSpace = NoColorSpace;
    texture.wrapS = texture.wrapT = ClampToEdgeWrapping;
    texture.magFilter = LinearFilter;
    texture.minFilter = mip ? LinearMipmapLinearFilter : LinearFilter;
    texture.generateMipmaps = mip;
    texture.anisotropy = mip ? maxAnisotropy : 1;
    return texture;
  };

  return {
    get key() {
      return current?.key ?? null;
    },

    /** Muat satu set tekstur; set lama dibuang setelah set baru siap. */
    async load(set: HeroTextureSet) {
      const token = ++loadToken;
      const [sketch, render, depth] = await Promise.all([loadTexture(set.sketch), loadTexture(set.render), loadTexture(set.depth)]);
      const next = [prepare(sketch, true), prepare(render, true), prepare(depth, false)];
      const stale = () => disposed || token !== loadToken;
      // Unggah tekstur satu per frame agar tidak memblokir input.
      for (const texture of next) {
        if (stale()) break;
        renderer.initTexture(texture);
        await nextFrame();
      }
      if (stale()) {
        next.forEach((t) => t.dispose());
        return false;
      }
      textures.forEach((t) => t.dispose());
      textures = next;
      uniforms.tSketch.value = next[0];
      uniforms.tRender.value = next[1];
      uniforms.tDepth.value = next[2];
      const geometry = new PlaneGeometry(set.aspect, 1, set.segments[0], set.segments[1]);
      if (mesh) {
        mesh.geometry.dispose();
        mesh.geometry = geometry;
      } else {
        mesh = new Mesh(geometry, material);
        group.add(mesh);
      }
      current = set;
      layout();
      // Kompilasi shader tanpa menahan frame bila driver mendukungnya.
      await renderer.compileAsync(scene, camera).catch(() => undefined);
      return !disposed;
    },

    resize(w: number, h: number, dpr: number) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      layout();
    },

    /** progress 0..1 sepanjang hero; pointer -1..1; time dalam detik. */
    render(progress: number, pointerX: number, pointerY: number, time: number) {
      if (!mesh || disposed) return;
      const reveal = smooth(0.06, 0.64, progress);
      const settle = smooth(0.55, 1, progress);
      uniforms.uReveal.value = reveal;
      uniforms.uRelief.value = MAX_RELIEF * smooth(0.1, 0.8, progress);
      uniforms.uTime.value = time;
      // Ayunan kamera memperlihatkan relief; pointer menambah kemiringan halus.
      group.rotation.y = -Math.sin(progress * Math.PI) * 0.11 + pointerX * 0.075;
      group.rotation.x = -pointerY * 0.04 - settle * 0.02;
      group.position.set(basePos[0], basePos[1], 0);
      camera.position.set(0, 0, baseDistance * (1 - 0.05 * settle));
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    },

    dispose() {
      disposed = true;
      textures.forEach((t) => t.dispose());
      mesh?.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
