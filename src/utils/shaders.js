import * as THREE from 'three';

/**
 * Adds a soft snow dusting on upward-facing surfaces.
 * Returns the shared uniform object so weather can animate it.
 */
export function addSnowShader(material, initial = 0, options = {}) {
  const snowUniform = { value: initial };
  const {
    mode = 'dust',
    deadColor = '#6d5f4d',
    greyColor = '#8d8c84',
    snowColor = '#dde8f2',
    strength = 0.9,
  } = options;
  material.userData.snowUniform = snowUniform;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uSnow = snowUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying float vSnowUp;
        varying vec3 vSnowWorld;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vSnowUp = normal.y;
        vSnowWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uSnow;
        varying float vSnowUp;
        varying vec3 vSnowWorld;
        float snowHash(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        {
          float grain = snowHash(floor(vSnowWorld.xz * 7.0 + vSnowWorld.y * 3.1));
          float snowMask = smoothstep(0.1, 0.72, vSnowUp) * uSnow;
          vec3 snowTint = vec3(${new THREE.Color(snowColor).r.toFixed(4)}, ${new THREE.Color(snowColor).g.toFixed(4)}, ${new THREE.Color(snowColor).b.toFixed(4)});
          ${
            mode === 'leaf'
              ? `
          // Deciduous canopies die back to grey-brown in the cold. Individual
          // branches vary, so a few trees read almost silver while the rest
          // keep a rust-brown leaf.
          float winter = smoothstep(0.14, 0.66, uSnow);
          vec3 deadLeaf = vec3(${new THREE.Color(deadColor).r.toFixed(4)}, ${new THREE.Color(deadColor).g.toFixed(4)}, ${new THREE.Color(deadColor).b.toFixed(4)});
          vec3 greyLeaf = vec3(${new THREE.Color(greyColor).r.toFixed(4)}, ${new THREE.Color(greyColor).g.toFixed(4)}, ${new THREE.Color(greyColor).b.toFixed(4)});
          vec3 winterLeaf = mix(deadLeaf, greyLeaf, smoothstep(0.48, 0.92, grain));
          diffuseColor.rgb = mix(diffuseColor.rgb, winterLeaf, winter * (0.9 + grain * 0.1));
          diffuseColor.rgb = mix(diffuseColor.rgb, greyLeaf, winter * step(0.7, grain) * 0.3);
          snowMask *= 0.62 + grain * 0.5;
          `
              : mode === 'pine'
                ? `
          // Pines hold their needles but the green goes cold and sooty.
          float winter = smoothstep(0.08, 0.62, uSnow);
          vec3 pineWinter = mix(vec3(0.13, 0.17, 0.14), vec3(0.27, 0.31, 0.28), grain);
          pineWinter = mix(pineWinter, vec3(${new THREE.Color(greyColor).r.toFixed(4)}, ${new THREE.Color(greyColor).g.toFixed(4)}, ${new THREE.Color(greyColor).b.toFixed(4)}), step(0.78, grain) * 0.55);
          diffuseColor.rgb = mix(diffuseColor.rgb, pineWinter, winter * 0.9);
          snowMask *= 0.55 + grain * 0.55;
          `
                : ''
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, snowTint, clamp(snowMask, 0.0, 1.0) * ${strength.toFixed(3)});
        }`
      );
  };
  material.customProgramCacheKey = () =>
    `tinysnow-${mode}-${strength}-${snowColor}-${deadColor}-${greyColor}`;
  return snowUniform;
}

export function createWaterMaterial({
  skyColor = new THREE.Color('#cfe3e8'),
  waterColor = new THREE.Color('#4ea3a0'),
  deepColor = new THREE.Color('#1f5f6d'),
  sunColor = new THREE.Color('#ffedc0'),
} = {}) {
  const uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uTime: { value: 0 },
      uSky: { value: skyColor.clone() },
      uWater: { value: waterColor.clone() },
      uDeep: { value: deepColor.clone() },
      uSunColor: { value: sunColor.clone() },
      uSunDir: { value: new THREE.Vector3(0.4, 0.8, 0.2).normalize() },
      uOpacity: { value: 0.82 },
      uShoreFoam: { value: 1 },
      uWaves: { value: 1 },
      uRain: { value: 0 },
      uFreeze: { value: 0 },
      uSeed: { value: Math.random() * 10 },
    },
  ]);

  const vertexShader = /* glsl */ `
    #include <fog_pars_vertex>
    uniform float uTime;
    uniform float uWaves;
    uniform float uFreeze;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWave;

    void main() {
      vUv = uv;
      vec3 p = position;
      float phaseX = p.x * 2.8 + uTime * 1.4 + uSeed;
      float phaseY = p.y * 2.2 + uTime * 1.1;
      float w1 = sin(phaseX) * cos(phaseY);
      float w2 = sin((p.x + p.y) * 4.6 - uTime * 2.2) * 0.35;
      float mobile = 1.0 - clamp(uFreeze, 0.0, 1.0) * 0.94;
      float wave = (w1 + w2) * 0.032 * uWaves * mobile;
      p.z += wave;
      vWave = wave;

      float dx = cos(phaseX) * cos(phaseY) * 2.8 * 0.032 * uWaves * mobile;
      float dy = -sin(phaseX) * sin(phaseY) * 2.2 * 0.032 * uWaves * mobile;
      vec3 localN = normalize(vec3(-dx, -dy, 1.0));
      vNormalW = normalize(normalMatrix * localN);

      vec4 worldPosition = modelMatrix * vec4(p, 1.0);
      vWorldPos = worldPosition.xyz;
      vec4 mvPosition = viewMatrix * worldPosition;
      gl_Position = projectionMatrix * mvPosition;

      #include <fog_vertex>
    }
  `;

  const fragmentShader = /* glsl */ `
    #include <fog_pars_fragment>
    uniform float uTime;
    uniform vec3 uSky;
    uniform vec3 uWater;
    uniform vec3 uDeep;
    uniform vec3 uSunColor;
    uniform vec3 uSunDir;
    uniform float uOpacity;
    uniform float uShoreFoam;
    uniform float uRain;
    uniform float uFreeze;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying float vWave;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }

    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 normal = normalize(vNormalW);
      float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 2.4);

      float sparks = 0.0;
      for (int i = 0; i < 2; i++) {
        vec2 p = vWorldPos.xz * (2.0 + float(i) * 1.7) + vec2(uTime * 0.16, uTime * 0.11);
        vec2 cell = floor(p * 3.0);
        vec2 local = fract(p * 3.0) - 0.5;
        float rnd = hash(cell + float(i) * 17.0 + uSeed);
        float twinkle = smoothstep(0.0, 1.0, sin(uTime * (1.2 + rnd) + rnd * 6.28) * 0.5 + 0.5);
        sparks += smoothstep(0.12, 0.0, length(local)) * twinkle * step(0.72, rnd);
      }

      // Long, dragged brushstrokes of current across the pond.
      float currentA = noise(vWorldPos.xz * vec2(1.2, 2.4) + vec2(uTime * 0.045, uTime * 0.02));
      float currentB = noise(vWorldPos.xz * vec2(4.2, 8.0) - vec2(uTime * 0.07, uTime * 0.03));
      float stroke = smoothstep(0.52, 0.86, currentA * 0.72 + currentB * 0.4);
      float glint = smoothstep(0.9, 1.0, currentB) * 0.2;

      vec3 base = mix(uDeep, uWater, smoothstep(0.0, 0.9, fresnel + vWave * 4.0 + 0.15));
      base = mix(base, uSky, fresnel * 0.9);
      base = mix(base, uWater * 1.28 + vec3(0.03, 0.05, 0.04), stroke * 0.2);
      base += sparks * vec3(0.9, 0.98, 1.0) * 0.35;
      base += glint * uSunColor * 0.1;

      vec3 halfDir = normalize(uSunDir + viewDir);
      float spec = pow(max(dot(normal, halfDir), 0.0), 120.0);
      base += spec * uSunColor * 0.8;

      float foam = 0.0;
      float edge = smoothstep(0.34, 0.5, length(vUv - 0.5));
      foam += edge * 0.25 * uShoreFoam;

      float rainRipples = 0.0;
      for (int i = 0; i < 3; i++) {
        vec2 scaled = vWorldPos.xz * (6.0 + float(i) * 2.2);
        vec2 cell = floor(scaled);
        vec2 f = fract(scaled) - 0.5;
        float rnd = hash(cell + float(i) * 31.0 + uSeed);
        float cycle = fract(uTime * 0.7 + rnd);
        rainRipples += smoothstep(0.05, 0.0, abs(length(f) - cycle * 0.42)) * (1.0 - cycle) * step(0.5, rnd);
      }
      foam += rainRipples * uRain * 0.22;

      // Freeze-over: the current stills, a milky skin of ice closes over the
      // surface, and pale crack lines follow the shallow water.
      float ice = smoothstep(0.08, 0.82, uFreeze);
      float iceField = noise(vWorldPos.xz * 1.35 + 4.0);
      float iceFine = noise(vWorldPos.xz * 6.5 - 2.0);
      float cracks = smoothstep(0.78, 0.9, noise(vWorldPos.xz * 2.2 + 11.0))
                   * smoothstep(0.42, 0.78, noise(vWorldPos.xz * 0.85 - 5.0));
      vec3 iceColor = mix(vec3(0.66, 0.77, 0.83), vec3(0.9, 0.95, 0.98), iceField * 0.6 + iceFine * 0.25);
      // Ice mirrors the sky, so it must dim with the sky at night rather than
      // glowing like a sheet of paper under the moon.
      float nightMask = 1.0 - smoothstep(0.04, 0.3, (uSky.r + uSky.g + uSky.b) * 0.3333);
      base = mix(base, iceColor * (1.0 - nightMask * 0.45), ice * 0.94);
      base += vec3(0.08, 0.1, 0.11) * cracks * ice;
      base += vec3(0.06, 0.08, 0.09) * iceFine * ice * 0.4;
      foam *= 1.0 - ice;
      spec *= 1.0 - ice * 0.8;

      float alpha = (0.62 + fresnel * 0.34) * uOpacity;
      alpha = clamp(alpha + foam * 0.18, 0.0, 1.0);
      alpha = mix(alpha, 0.97, ice);
      gl_FragColor = vec4(base + foam * vec3(0.85, 0.95, 0.95), alpha);

      #include <fog_fragment>
    }
  `;

  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: true,
  });
}

let emptyFoamTex = null;
function emptyFoamPixel() {
  if (!emptyFoamTex) {
    emptyFoamTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1, THREE.RGBAFormat);
    emptyFoamTex.needsUpdate = true;
  }
  return emptyFoamTex;
}

export function createWaterfallMaterial({
  color = new THREE.Color('#d9f4f4'),
  deep = new THREE.Color('#7ac8cf'),
  top = new THREE.Color('#8fd6d8'),
  foamMap = null,
} = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: color.clone() },
      uDeep: { value: deep.clone() },
      uTop: { value: top.clone() },
      uOpacity: { value: 1 },
      uSpeed: { value: 1 },
      uSeed: { value: Math.random() * 10 },
      uNight: { value: 0 },
      uFoamMap: { value: foamMap || emptyFoamPixel() },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPos = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uDeep;
      uniform vec3 uTop;
      uniform float uOpacity;
      uniform float uSpeed;
      uniform float uSeed;
      uniform float uNight;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      uniform sampler2D uFoamMap;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                   mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
      }

      void main() {
        float t = uTime * uSpeed;
        // Two scrolling samples of the hand-painted foam sheet. The warp makes
        // them slide and bunch like real whitewater, and the different speeds
        // keep the pattern from looking like a single moving wallpaper.
        float warp = noise(vec2(vUv.x * 3.0 + uSeed * 0.2, vUv.y * 2.2 - t * 0.8));
        vec2 uvA = vec2(vUv.x * 1.05 + warp * 0.035, vUv.y * 2.6 - t * 1.35 + uSeed * 0.07);
        vec2 uvB = vec2(vUv.x * 1.65 - warp * 0.05 + 0.37, vUv.y * 3.4 - t * 1.95 + 0.61);
        float fA = texture2D(uFoamMap, uvA).a;
        float fB = texture2D(uFoamMap, uvB).a;
        float grain = noise(vec2(vUv.x * 34.0, vUv.y * 46.0 - t * 5.5));
        float foam = clamp(fA * 0.85 + fB * 0.6, 0.0, 1.0) * (0.8 + grain * 0.32);

        float body = noise(vec2(vUv.x * 5.0 + warp * 0.8, vUv.y * 7.0 - t * 2.1));
        // Wave the silhouette: the sheet's edges slosh in and out instead of
        // running down two straight rails.
        float edgeWobble = (noise(vec2(vUv.y * 7.5 - t * 1.6, vUv.x * 2.0 + 3.0)) - 0.5) * 0.08;
        float ux = vUv.x + edgeWobble;
        float edge = smoothstep(0.0, 0.05, ux) * smoothstep(1.0, 0.95, ux);
        float centre = 1.0 - abs(vUv.x - 0.5) * 2.0;
        float head = 1.0 - smoothstep(0.015, 0.16, vUv.y);
        // The surface ends in tattered threads instead of a cut hem.
        float bottomNoise = (fB - 0.5) * 0.14 + (body - 0.5) * 0.1;
        float fade = smoothstep(1.0, 0.6, vUv.y + bottomNoise);

        vec3 col = mix(uDeep, uColor, 0.5 + body * 0.4);
        // Near the crest the sheet keeps the river's own colour; the pale top
        // tone belongs to the aerated body a little further down.
        col = mix(col, uTop, head * 0.1 + centre * 0.06);
        // Deep shadow channels between the foam lobes give the sheet depth, but
        // they ease in below the crest so the lip does not start on a rack of
        // hard vertical stripes.
        float bodyIn = smoothstep(0.01, 0.1, vUv.y);
        col = mix(col, uDeep * 0.8, smoothstep(0.5, 0.18, fA) * 0.3 * bodyIn);
        vec3 foamColor = mix(vec3(0.97, 0.998, 0.99), vec3(0.54, 0.69, 0.73), uNight);
        col = mix(col, foamColor, smoothstep(0.1, 0.72, foam) * 0.82 * mix(0.66, 1.0, bodyIn));
        // The first hand-span is the river's brink, not a white collar: a soft
        // aerated tint, broken up by the foam map, carries the eye over the
        // edge with no drawn line.
        float crest = 1.0 - smoothstep(0.0, 0.09, vUv.y);
        col = mix(col, mix(uTop, foamColor, 0.55), crest * (0.14 + foam * 0.22));
        // Rounded shading: the centre catches the light, the edges fall into a
        // cool shadow, which gives the water body.
        col *= 0.8 + centre * 0.26 + head * 0.03;
        col = mix(col, col * vec3(0.36, 0.46, 0.6), uNight);
        float alpha = edge * fade * mix(0.9, 1.0, foam) * uOpacity;
        // The last third tears into individual threads and separate strands.
        float threadsOut = smoothstep(0.58, 0.98, vUv.y);
        alpha *= mix(1.0, 0.3 + 0.7 * smoothstep(0.28, 0.7, fA + fB * 0.4), threadsOut);
        float strands = noise(vec2(vUv.x * 7.5 + warp * 0.5, vUv.y * 1.4 - t * 0.6));
        float strandMask = smoothstep(0.22, 0.55, strands);
        alpha *= mix(1.0, 0.25 + strandMask * 0.85, smoothstep(0.4, 0.82, vUv.y));
        // Right at the foot the sheet is mostly holes: only the thickest foam
        // columns survive, which is what makes the tattered hem read.
        float tear = smoothstep(0.7, 0.9, vUv.y);
        alpha *= mix(1.0, smoothstep(0.2, 0.5, fA + fB * 0.35), tear);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export function createStarMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uPixelRatio: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      varying float vAlpha;
      uniform float uTime;
      uniform float uPixelRatio;
      void main() {
        vec3 p = position;
        float twinkle = 0.72 + 0.28 * sin(uTime * 1.4 + aPhase * 6.283);
        vAlpha = twinkle;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * uPixelRatio * (124.0 / -mv.z) * twinkle;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float dist = length(d);
        float core = smoothstep(0.5, 0.0, dist);
        float glow = smoothstep(0.5, 0.08, dist);
        float alpha = (core * 0.85 + glow * 0.35) * vAlpha * uOpacity;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(vec3(0.92, 0.95, 1.0), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}
