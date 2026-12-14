import * as THREE from 'three';
import { createStarMaterial } from '../utils/shaders.js';
import { sunTexture, moonTexture, streakGlowTexture } from '../utils/textures.js';
import { clamp, damp, lerp, smoothstep, mulberry32, TAU } from '../utils/math.js';
import { ISLAND } from '../world/Layout.js';

const PALETTE = [
  {
    t: 0,
    top: '#081022',
    mid: '#111c36',
    horizon: '#23344d',
    fog: '#19263c',
    sun: '#b7caff',
    hemiSky: '#33476a',
    hemiGround: '#23281f',
    hemi: 0.34,
    exposure: 1.03,
  },
  {
    t: 4.9,
    top: '#081022',
    mid: '#111c36',
    horizon: '#23344d',
    fog: '#19263c',
    sun: '#b7caff',
    hemiSky: '#33476a',
    hemiGround: '#23281f',
    hemi: 0.33,
    exposure: 1.03,
  },
  {
    t: 6.0,
    top: '#3a5179',
    mid: '#8b7f99',
    horizon: '#f0ad83',
    fog: '#a38982',
    sun: '#ffc28f',
    hemiSky: '#5d6f92',
    hemiGround: '#3b3a2c',
    hemi: 0.46,
    exposure: 1.05,
  },
  {
    t: 7.4,
    top: '#5b95cd',
    mid: '#a1c8df',
    horizon: '#eadfc8',
    fog: '#c8d7d9',
    sun: '#ffedc8',
    hemiSky: '#8db7d5',
    hemiGround: '#414b2e',
    hemi: 0.62,
    exposure: 1.04,
  },
  {
    t: 11.5,
    top: '#4c90d0',
    mid: '#9ccde6',
    horizon: '#deeddd',
    fog: '#c9dfe2',
    sun: '#fff8e6',
    hemiSky: '#9cc8df',
    hemiGround: '#44502e',
    hemi: 0.72,
    exposure: 1.1,
  },
  {
    t: 15.2,
    top: '#5f9acd',
    mid: '#a6cee2',
    horizon: '#ecdfc4',
    fog: '#d0d8d0',
    sun: '#fff1cf',
    hemiSky: '#a8c9dd',
    hemiGround: '#4d5b35',
    hemi: 0.82,
    exposure: 1.13,
  },
  {
    t: 17.15,
    top: '#7098c1',
    mid: '#a9c1d0',
    horizon: '#ffd7a2',
    fog: '#ddc4a8',
    sun: '#ffce8c',
    hemiSky: '#b9b8b0',
    hemiGround: '#6d583a',
    hemi: 0.92,
    exposure: 1.14,
  },
  {
    t: 18.5,
    top: '#3f4e79',
    mid: '#a57186',
    horizon: '#ff9c66',
    fog: '#a5756d',
    sun: '#ffaf74',
    hemiSky: '#84778d',
    hemiGround: '#594a34',
    hemi: 0.64,
    exposure: 1.05,
  },
  {
    t: 19.9,
    top: '#1b2644',
    mid: '#3d4968',
    horizon: '#8a5d68',
    fog: '#554657',
    sun: '#ffb691',
    hemiSky: '#4a5777',
    hemiGround: '#2e2c26',
    hemi: 0.38,
    exposure: 1.02,
  },
  {
    t: 21.2,
    top: '#081022',
    mid: '#111c36',
    horizon: '#23344d',
    fog: '#19263c',
    sun: '#b7caff',
    hemiSky: '#33476a',
    hemiGround: '#23281f',
    hemi: 0.33,
    exposure: 1.03,
  },
  {
    t: 24,
    top: '#081022',
    mid: '#111c36',
    horizon: '#23344d',
    fog: '#19263c',
    sun: '#b7caff',
    hemiSky: '#33476a',
    hemiGround: '#23281f',
    hemi: 0.34,
    exposure: 1.03,
  },
];

const WEATHER_TARGETS = {
  sunny: { cloud: 0.04, rain: 0, snow: 0, wind: 0.35, storm: 0 },
  rainy: { cloud: 0.8, rain: 1, snow: 0, wind: 0.85, storm: 0.04 },
  snowy: { cloud: 0.62, rain: 0, snow: 1, wind: 0.45, storm: 0 },
  stormy: { cloud: 1, rain: 1.55, snow: 0, wind: 1.7, storm: 1 },
};

const colorCache = {};

function c(hex) {
  if (!colorCache[hex]) colorCache[hex] = new THREE.Color(hex);
  return colorCache[hex];
}

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform float uSunGlow;
  uniform float uMoonGlow;
  uniform float uFlash;
  varying vec3 vDir;

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    // Widen the horizon blends: a narrow band at h=0 reads as a hard seam
    // across the sky, especially at golden hour and night.
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
    col = mix(col, uTop, smoothstep(0.16, 0.72, h));
    col = mix(uBottom, col, smoothstep(-0.32, 0.0, h));

    float sd = max(dot(dir, normalize(uSunDir)), 0.0);
    float sunCore = pow(sd, 900.0) * 2.2;
    float sunHalo = pow(sd, 18.0) * 0.32;
    float sunSea = pow(sd, 4.0) * 0.08;
    col += uSunColor * (sunCore + sunHalo + sunSea) * uSunGlow;

    float md = max(dot(dir, normalize(uMoonDir)), 0.0);
    float moonHalo = pow(md, 32.0) * 0.12 + pow(md, 6.0) * 0.03;
    col += uMoonColor * moonHalo * uMoonGlow;

    // A gentle warm band hugging the horizon.
    col += uHorizon * pow(1.0 - abs(h), 7.0) * 0.12;
    col = mix(col, vec3(0.72, 0.78, 0.85), clamp(uFlash, 0.0, 1.0) * 0.5);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export class Atmosphere {
  constructor({ scene, renderer, lowPower = false } = {}) {
    this.scene = scene;
    this.renderer = renderer;
    this.lowPower = lowPower;
    this.time = 17.05;
    this.auto = true;
    this.dayLength = 1200; // seconds for a full 24h cycle
    this.mode = 'sunny';
    this.flashAmount = 0;
    this.flashSeed = 0;
    this.random = mulberry32(2026);

    this.target = { ...WEATHER_TARGETS.sunny };
    this.current = { ...WEATHER_TARGETS.sunny };
    this.weatherState = {
      mode: 'sunny',
      cloud: 0.04,
      rain: 0,
      snow: 0,
      wind: 0.35,
      storm: 0,
    };

    this.palette = {};
    this.sunDir = new THREE.Vector3();
    this.moonDir = new THREE.Vector3();
    this.lightDir = new THREE.Vector3();
    this.state = {
      time: this.time,
      skyColor: new THREE.Color(),
      midColor: new THREE.Color(),
      horizonColor: new THREE.Color(),
      fogColor: new THREE.Color(),
      sunColor: new THREE.Color(),
      sunDir: new THREE.Vector3(0, 1, 0),
      night: 0,
      daylight: 1,
      windowGlow: 0,
      rain: 0,
      snow: 0,
      wind: 0.35,
      cloud: 0.04,
      storm: 0,
      flash: 0,
      nightGlow: 0,
    };

    this.buildSky();
    this.buildLights();
    this.buildStars();
    this.buildBodies();
    this.buildShootingStar();
    this.scene.fog = new THREE.FogExp2('#cbdad8', 0.0049);
    this.applyPalette(true);
  }

  buildSky() {
    const geo = new THREE.SphereGeometry(155, 48, 28);
    this.skyMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTop: { value: new THREE.Color() },
        uMid: { value: new THREE.Color() },
        uHorizon: { value: new THREE.Color() },
        uBottom: { value: new THREE.Color() },
        uSunDir: { value: new THREE.Vector3(0.2, 0.4, 0.3) },
        uSunColor: { value: new THREE.Color('#ffd8a0') },
        uMoonDir: { value: new THREE.Vector3(-0.3, -0.2, 0.1) },
        uMoonColor: { value: new THREE.Color('#c8d8ff') },
        uSunGlow: { value: 1 },
        uMoonGlow: { value: 0 },
        uFlash: { value: 0 },
      },
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    const sky = new THREE.Mesh(geo, this.skyMaterial);
    sky.frustumCulled = false;
    sky.renderOrder = -100;
    sky.name = 'sky-dome';
    this.scene.add(sky);
    this.sky = sky;
  }

  buildLights() {
    this.hemi = new THREE.HemisphereLight('#a5c8e2', '#4b4b33', 0.6);
    this.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight('#fff3d0', 2.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(this.lowPower ? 1024 : 2048, this.lowPower ? 1024 : 2048);
    this.sun.shadow.camera.left = -17;
    this.sun.shadow.camera.right = 17;
    this.sun.shadow.camera.top = 18;
    this.sun.shadow.camera.bottom = -14;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 90;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.035;
    this.sun.shadow.radius = 2;
    this.sun.target.position.set(0, 1, 0);
    this.scene.add(this.sun.target);
    this.scene.add(this.sun);

    this.fill = new THREE.DirectionalLight('#9db8de', 0.18);
    this.fill.position.set(8, 9, -10);
    this.scene.add(this.fill);

    this.bounce = new THREE.DirectionalLight('#ffd0a0', 0.24);
    this.bounce.position.set(4, -7, 9);
    this.scene.add(this.bounce);

    this.ambient = new THREE.AmbientLight('#dbe9f0', 0.08);
    this.scene.add(this.ambient);
  }

  buildStars() {
    const random = mulberry32(9271);
    const count = this.lowPower ? 700 : 1300;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      let x, y, z;
      if (i < count * 0.72) {
        const theta = random() * TAU;
        // Spread stars below the dome's equator too: the camera looks down at
        // the island, so the visible night sky is the band around the horizon.
        y = -0.24 + random() * 1.16;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        x = Math.cos(theta) * r;
        z = Math.sin(theta) * r;
      } else {
        // A loose band of stars for a hint of a galaxy.
        const theta = random() * TAU;
        const bandCenter = new THREE.Vector3(0.4, 0.45, -0.8).normalize();
        const tangent = new THREE.Vector3(-0.7, 0.18, -0.44).normalize();
        const v = tangent.clone().multiplyScalar(Math.cos(theta) * 0.55);
        v.add(new THREE.Vector3(0.2, 0.32, 0.2).normalize().multiplyScalar(Math.sin(theta) * 0.22));
        v.add(bandCenter);
        v.normalize();
        x = v.x;
        y = Math.max(-0.12, v.y);
        z = v.z;
      }
      const radius = 132;
      positions[i * 3] = x * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = z * radius;
      sizes[i] = 1.0 + Math.pow(random(), 3) * 3.2;
      phases[i] = random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    this.starMaterial = createStarMaterial();
    this.starMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    const stars = new THREE.Points(geo, this.starMaterial);
    stars.frustumCulled = false;
    stars.renderOrder = -90;
    this.scene.add(stars);
    this.stars = stars;
  }

  buildBodies() {
    this.sunSpriteMat = new THREE.SpriteMaterial({
      map: sunTexture(),
      color: '#ffe6b5',
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    this.sunSprite = new THREE.Sprite(this.sunSpriteMat);
    this.sunSprite.scale.setScalar(19);
    this.sunSprite.renderOrder = -80;
    this.scene.add(this.sunSprite);

    this.moonSpriteMat = new THREE.SpriteMaterial({
      map: moonTexture(),
      color: '#eef4ff',
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      opacity: 0,
      fog: false,
    });
    this.moonSprite = new THREE.Sprite(this.moonSpriteMat);
    this.moonSprite.scale.setScalar(11);
    this.moonSprite.renderOrder = -80;
    this.scene.add(this.moonSprite);
  }

  buildShootingStar() {
    this.shootingStar = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: streakGlowTexture(),
        color: '#e8f1ff',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        rotation: -0.45,
      })
    );
    this.shootingStar.scale.set(9, 0.5, 1);
    this.scene.add(this.shootingStar);
    this.shootingStarTimer = 10 + this.random() * 18;
    this.shootingStarProgress = -1;
    this.shootingStarStart = new THREE.Vector3();
    this.shootingStarEnd = new THREE.Vector3();
  }

  resolvePalette(time) {
    let a = PALETTE[0];
    let b = PALETTE[PALETTE.length - 1];
    for (let i = 0; i < PALETTE.length - 1; i++) {
      if (time >= PALETTE[i].t && time <= PALETTE[i + 1].t) {
        a = PALETTE[i];
        b = PALETTE[i + 1];
        break;
      }
    }
    const t = b.t === a.t ? 0 : smoothstep(0, 1, (time - a.t) / (b.t - a.t));
    const top = c(a.top).clone().lerp(c(b.top), t);
    const mid = c(a.mid).clone().lerp(c(b.mid), t);
    const horizon = c(a.horizon).clone().lerp(c(b.horizon), t);
    const fog = c(a.fog).clone().lerp(c(b.fog), t);
    const sun = c(a.sun).clone().lerp(c(b.sun), t);
    const hemiSky = c(a.hemiSky).clone().lerp(c(b.hemiSky), t);
    const hemiGround = c(a.hemiGround).clone().lerp(c(b.hemiGround), t);
    return {
      top,
      mid,
      horizon,
      fog,
      sun,
      hemiSky,
      hemiGround,
      hemi: lerp(a.hemi, b.hemi, t),
      exposure: lerp(a.exposure, b.exposure, t),
    };
  }

  setTime(hours) {
    this.time = ((hours % 24) + 24) % 24;
    this.applyPalette();
  }

  setAuto(on) {
    this.auto = on;
  }

  // Adaptive-quality hook: rebuild the sun's shadow map at a cheaper size.
  setShadowQuality(size) {
    if (!this.sun) return;
    this.sun.shadow.mapSize.set(size, size);
    this.sun.shadow.radius = 1;
    if (this.sun.shadow.map) {
      this.sun.shadow.map.dispose();
      this.sun.shadow.map = null;
    }
  }

  setWeather(mode) {
    if (!WEATHER_TARGETS[mode]) return;
    this.mode = mode;
    this.target = { ...WEATHER_TARGETS[mode] };
    this.weatherState.mode = mode;
    if (mode === 'stormy') {
      this.flashAmount = Math.max(this.flashAmount, 0.35);
    }
  }

  flash(strength = 1) {
    this.flashAmount = Math.max(this.flashAmount, clamp(strength, 0, 1.4));
  }

  getSunDirection(time = this.time, out = new THREE.Vector3()) {
    // Mirrored along x so the low evening light falls across the side of the
    // island the camera looks at, instead of leaving it in silhouette.
    const angle = ((time - 6.2) / 12) * Math.PI;
    const x = -Math.cos(angle) * 0.98;
    const y = Math.sin(angle);
    const z = 0.34 - Math.cos(angle) * 0.16;
    return out.set(x, y, z).normalize();
  }

  getMoonDirection(time = this.time, out = new THREE.Vector3()) {
    const angle = ((time - 18.2) / 12) * Math.PI;
    return out.set(Math.cos(angle) * 0.95, Math.sin(angle), -0.22).normalize();
  }

  applyPalette(force = false) {
    const t = this.time;
    const p = this.resolvePalette(t);
    this.palette = p;

    const sunDir = this.getSunDirection(t, this.sunDir);
    const moonDir = this.getMoonDirection(t, this.moonDir);
    const altitude = sunDir.y;
    const daylight = smoothstep(-0.12, 0.16, altitude);
    const starNight = 1 - smoothstep(-0.2, 0.02, altitude);
    const windowGlow = 1 - smoothstep(0.0, 0.42, altitude);

    const w = this.current;
    const cloud = clamp(w.cloud, 0, 1);
    const storm = clamp(w.storm, 0, 1);
    const snow = clamp(w.snow, 0, 1);

    // Weather pushes the palette towards overcast / snowy greys.
    const grey = new THREE.Color('#717d86');
    const snowGrey = new THREE.Color('#a9bcc8');
    const snowAir = new THREE.Color('#c8d7e0');
    const snowMix = smoothstep(0.04, 0.8, snow);
    const overcast = grey.clone().lerp(snowGrey, clamp(snow * 0.85, 0, 1));
    const amt = clamp(cloud * 0.82 + storm * 0.08, 0, 0.94);
    const top = p.top.clone().lerp(overcast, amt * 0.55).multiplyScalar(1 - cloud * 0.08 - storm * 0.16);
    const mid = p.mid.clone().lerp(overcast, amt * 0.76);
    const horizon = p.horizon.clone().lerp(overcast, amt * 0.7);
    const fog = p.fog.clone().lerp(overcast, amt * 0.6).lerp(snowAir, snowMix * 0.28);

    const sunColor = p.sun
      .clone()
      .lerp(new THREE.Color('#d5dde1'), cloud * 0.5)
      .lerp(new THREE.Color('#eef5fb'), snowMix * 0.42);
    const flash = this.flashAmount;
    const fogDensity = 0.0046 + cloud * 0.0048 + storm * 0.0027 + snow * 0.0031;

    this.state.time = t;
    this.state.skyColor.copy(mid);
    this.state.midColor.copy(mid);
    this.state.horizonColor.copy(horizon);
    this.state.fogColor.copy(fog).lerp(new THREE.Color('#d9e5ea'), flash * 0.35);
    this.state.sunColor.copy(sunColor);
    this.state.night = starNight;
    this.state.nightGlow = windowGlow;
    this.state.daylight = daylight;
    this.state.windowGlow = windowGlow;
    this.state.rain = w.rain;
    this.state.snow = w.snow;
    this.state.wind = w.wind;
    this.state.cloud = cloud;
    this.state.storm = storm;
    this.state.flash = flash;
    this.state.mode = this.mode;
    this.state.lightning = this.flashAmount;

    // Sky uniforms.
    const sk = this.skyMaterial.uniforms;
    sk.uTop.value.copy(top);
    sk.uMid.value.copy(mid);
    sk.uHorizon.value.copy(horizon);
    sk.uBottom.value.copy(fog);
    sk.uSunDir.value.copy(sunDir);
    sk.uMoonDir.value.copy(moonDir);
    sk.uSunColor.value.copy(p.sun);
    sk.uMoonColor.value.set('#b8cbff');
    sk.uSunGlow.value = clamp(daylight * 1.1 + 0.06, 0, 1.2) * (1 - cloud * 0.72);
    sk.uMoonGlow.value = starNight * (1 - cloud * 0.85);
    sk.uFlash.value = flash;

    // Scene fog.
    this.scene.fog.color.copy(this.state.fogColor);
    this.scene.fog.density = damp(this.scene.fog.density, fogDensity, 2.2, 1 / 60);

    // Sun/moon sprites.
    this.sunSprite.position.copy(sunDir).multiplyScalar(122);
    this.moonSprite.position.copy(moonDir).multiplyScalar(124);
    this.sunSpriteMat.opacity = clamp(smoothstep(-0.06, 0.05, altitude), 0, 1) * (1 - cloud * 0.8) * (1 - storm * 0.2);
    this.sunSpriteMat.color.copy(p.sun);
    this.moonSpriteMat.opacity = starNight * (1 - cloud * 0.75);

    // Ambient and hemisphere lighting. Snow acts like a huge softbox: the
    // sky fill climbs, the ground bounce turns cool, and the punctual sun
    // gives up some of its punch so shadows stay open and blue rather than
    // black.
    const snowFill = snowMix;
    this.hemi.color
      .copy(p.hemiSky)
      .lerp(overcast, cloud * 0.45)
      .lerp(new THREE.Color('#c8dbea'), snowFill * 0.55);
    this.hemi.groundColor
      .copy(p.hemiGround)
      .lerp(new THREE.Color('#77807a'), 0.34)
      .lerp(new THREE.Color('#9aabb5'), snowFill * 0.55);
    this.hemi.intensity =
      p.hemi * (1 - cloud * 0.18 - storm * 0.1) * (1 + snowFill * 0.7) + flash * 0.6;
    this.ambient.intensity = 0.022 + daylight * 0.028 + snowFill * 0.045 + flash * 0.18;

    // One shadow-casting light; it follows the sun by day, the moon by night.
    let activeDir = sunDir;
    let lightIntensity;
    let lightColor;
    if (altitude > -0.025) {
      activeDir = sunDir.clone();
      activeDir.y = Math.max(activeDir.y, 0.07);
      activeDir.normalize();
      // A little atmospheric extinction near the horizon keeps the low sun
      // from washing the whole island in the same flat value as noon.
      const lift = smoothstep(-0.02, 0.55, altitude);
      lightIntensity =
        (0.72 + Math.max(0, altitude) * 2.55) *
        (0.82 + lift * 0.18) *
        (1 - cloud * 0.55 - storm * 0.14) *
        (1 - snowFill * 0.34);
      lightColor = sunColor;
    } else {
      activeDir = moonDir.clone();
      activeDir.y = Math.max(activeDir.y, 0.12);
      activeDir.normalize();
      lightIntensity = 0.42 * starNight * (1 - cloud * 0.6) * (1 + snowFill * 0.35);
      lightColor = new THREE.Color('#bcd0ff');
    }
    this.lightDir.copy(activeDir);
    this.state.sunDir.copy(activeDir);
    this.sun.position.copy(activeDir).multiplyScalar(34);
    this.sun.target.position.set(0, 0.8, 0);
    this.sun.target.updateMatrixWorld();
    this.sun.intensity = lightIntensity + flash * 1.2;
    this.sun.color.copy(lightColor);
    this.fill.color
      .copy(daylight > 0.4 ? new THREE.Color('#aebfe0') : new THREE.Color('#6e86b3'))
      .lerp(new THREE.Color('#d2e2ee'), snowFill * 0.45);
    this.fill.intensity = 0.08 + daylight * 0.15 + starNight * 0.03 + snowFill * 0.2;
    this.fill.position.copy(activeDir).multiplyScalar(-12);
    this.fill.position.y = 9;
    this.bounce.color
      .copy(new THREE.Color('#d9bb96'))
      .lerp(new THREE.Color('#a7bdcd'), (1 - daylight) * 0.85)
      .lerp(new THREE.Color('#c9dbe6'), snowFill * 0.85);
    this.bounce.intensity = 0.5 + daylight * 0.78 + starNight * 0.1 + snowFill * 0.5;
    this.bounce.position.set(activeDir.x * 8, -7, activeDir.z * 8 + 4);

    this.starMaterial.uniforms.uOpacity.value = starNight * (1 - cloud * 0.9) * (1 - storm * 0.2);
    this.starMaterial.uniforms.uTime.value = this.state.time * 3.0;

    this.renderer.toneMappingExposure =
      p.exposure * (1 - cloud * 0.13 - storm * 0.04) * (1 + snowFill * 0.06) + flash * 0.15;
    this.stars.rotation.y = t * 0.004;
    this.sunSpriteMat.needsUpdate = true;
    this.moonSpriteMat.needsUpdate = true;
  }

  update(dt) {
    if (this.auto) {
      this.time += (dt * 24) / this.dayLength;
      if (this.time >= 24) this.time -= 24;
    }

    // Smooth weather transitions.
    const lambda = 1.6;
    for (const key of Object.keys(this.target)) {
      this.current[key] = damp(this.current[key], this.target[key], lambda, dt);
    }
    this.weatherState.mode = this.mode;
    this.weatherState.cloud = this.current.cloud;
    this.weatherState.rain = this.current.rain;
    this.weatherState.snow = this.current.snow;
    this.weatherState.wind = this.current.wind;
    this.weatherState.storm = this.current.storm;

    this.flashAmount = Math.max(0, this.flashAmount - dt * 5.2);
    if (this.flashAmount < 0.005) this.flashAmount = 0;

    this.applyPalette();
    this.scene.fog.density = damp(this.scene.fog.density, this.scene.fog.density, 1, dt);

    this.skyMaterial.uniforms.uFlash.value = this.flashAmount;

    // Shooting star.
    if (this.shootingStarProgress >= 0) {
      this.shootingStarProgress += dt / 0.95;
      if (this.shootingStarProgress >= 1) {
        this.shootingStarProgress = -1;
        this.shootingStar.material.opacity = 0;
        this.shootingStarTimer = 14 + this.random() * 22;
      } else {
        const t = this.shootingStarProgress;
        const p = this.shootingStarStart.clone().lerp(this.shootingStarEnd, t);
        this.shootingStar.position.copy(p);
        this.shootingStar.material.opacity = Math.sin(t * Math.PI) * 0.9 * this.state.night;
        this.shootingStar.material.rotation = -0.55;
      }
    } else if (this.state.night > 0.25) {
      this.shootingStarTimer -= dt;
      if (this.shootingStarTimer <= 0) {
        this.shootingStarProgress = 0;
        const angle = this.random() * TAU;
        this.shootingStarStart.set(Math.cos(angle) * 100, 50 + this.random() * 35, Math.sin(angle) * 100);
        this.shootingStarEnd.copy(this.shootingStarStart).add(new THREE.Vector3(-35, -22, -12));
        this.shootingStarEnd.setLength(130);
      }
    }

    this.starMaterial.uniforms.uTime.value += dt;
    this.starMaterial.uniforms.uOpacity.value = this.state.night * (1 - this.weatherState.cloud * 0.9);
    return this.state;
  }

  getClockString() {
    const h = Math.floor(this.time);
    const m = Math.floor((this.time - h) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  getTimeLabel() {
    const t = this.time;
    if (t < 5.4) return 'Deep night';
    if (t < 6.8) return 'Dawn';
    if (t < 10.5) return 'Morning';
    if (t < 15.8) return 'Afternoon';
    if (t < 17.8) return 'Golden hour';
    if (t < 19.2) return 'Sunset';
    if (t < 20.8) return 'Dusk';
    return 'Starry night';
  }
}
