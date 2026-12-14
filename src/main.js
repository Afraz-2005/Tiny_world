import * as THREE from 'three';
import './style.css';
import { Engine } from './core/Engine.js';
import { Terrain } from './world/Terrain.js';
import { Island } from './world/Island.js';
import { Water } from './world/Water.js';
import { Vegetation } from './world/Vegetation.js';
import { Village } from './world/Village.js';
import { Clouds } from './world/Clouds.js';
import { Collectibles } from './world/Collectibles.js';
import { Wildlife } from './world/Wildlife.js';
import { Atmosphere } from './systems/Atmosphere.js';
import { Weather } from './systems/Weather.js';
import { Effects } from './systems/Effects.js';
import { Interactions } from './systems/Interactions.js';
import { UI } from './ui/UI.js';
import { InteriorView } from './interiors/InteriorView.js';
import { WEATHERS } from './world/Layout.js';

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

function detectLowPower() {
  // ?quality=low / ?quality=high lets anyone (or a link) force a path.
  const forced = new URLSearchParams(window.location.search).get('quality');
  if (forced === 'low') return true;
  if (forced === 'high') return false;

  const ua = navigator.userAgent || '';
  const mobile = /Android|iPhone|iPad|iPod|Mobile|Silk/i.test(ua);
  const cores = navigator.hardwareConcurrency || 8;
  const memory = navigator.deviceMemory || 8;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Core count and RAM lie on cheap laptops with integrated graphics, so read
  // the GPU string too. Only clearly weak families are flagged: modern Intel
  // Arc/Iris and Adreno 6xx+ are left on the full path.
  let weakGpu = false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const gpu = String((ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) || '');
      weakGpu =
        /intel.*(hd|uhd) graphics|mali-(4|t[0-9])|powervr|adreno [1-5][0-9][0-9]|swiftshader|llvmpipe|microsoft basic render/i.test(
          gpu
        );
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
    }
  } catch {
    /* WebGL probing must never block the boot. */
  }

  return mobile || cores <= 4 || memory <= 4 || reduced || weakGpu;
}

const lowPower = detectLowPower();

// Props smaller than a fist do not need to cast a shadow. Their casters would
// cost one draw call each in the shadow pass for a shadow nobody can see, and
// the village alone carries hundreds of them.
function trimSmallShadowCasters(root) {
  root.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || !o.castShadow) return;
    const geo = o.geometry;
    if (!geo) return;
    if (!geo.boundingSphere) geo.computeBoundingSphere();
    const r = geo.boundingSphere ? geo.boundingSphere.radius : 0;
    const s = Math.max(o.scale.x, o.scale.y, o.scale.z);
    if (r * s > 0 && r * s < 0.3) o.castShadow = false;
  });
}

let engine;
let terrain;
let island;
let water;
let village;
let vegetation;
let clouds;
let collectibles;
let wildlife;
let atmosphere;
let weather;
let effects;
let interactions;
let interiorView;
let ui;
let booting = false;
let lastTime = 0;
let elapsed = 0;
let paused = false;

const container = document.getElementById('scene');

ui = new UI({
  onTool: (tool) => {
    if (interactions) interactions.setTool(tool);
  },
  onWeather: (mode) => {
    if (!atmosphere) return;
    atmosphere.setWeather(mode);
    const blurb = WEATHERS[mode] ? WEATHERS[mode].blurb : '';
    if (blurb) {
      const icons = { sunny: '☀', rainy: '☂', snowy: '❄', stormy: 'ϟ' };
      ui.toast(blurb, { kind: 'weather', icon: icons[mode] || '' });
    }
  },
  onTime: (value) => {
    if (!atmosphere) return;
    atmosphere.setTime(value);
    atmosphere.setAuto(false);
    ui.setAuto(false);
  },
  onAuto: (on) => {
    if (!atmosphere) return;
    atmosphere.setAuto(on);
    ui.setAuto(on);
  },
  onReset: () => resetWorld(),
  onInteriorClose: () => closeInterior(),
});

async function boot() {
  if (booting) return;
  booting = true;
  try {
    ui.setLoadingProgress(0.08);
    await nextFrame();

    engine = new Engine({ container, lowPower });
    if (!engine.renderer) throw new Error('WebGL could not start.');
    ui.setLoadingProgress(0.18);
    await nextFrame();

    terrain = new Terrain({ lowPower });
    engine.scene.add(terrain.group);
    ui.setLoadingProgress(0.3);
    await nextFrame();

    island = new Island({ terrain, lowPower });
    engine.scene.add(island.group);
    water = new Water({ lowPower });
    engine.scene.add(water.group);
    ui.setLoadingProgress(0.43);
    await nextFrame();

    village = new Village({ lowPower });
    engine.scene.add(village.group);
    vegetation = new Vegetation({ terrain, lowPower });
    engine.scene.add(vegetation.root);
    island.attachTreeSource(vegetation);
    vegetation.plantFloatingGrass(island.floatingGrassSpots);
    clouds = new Clouds({ lowPower });
    engine.scene.add(clouds.group);
    ui.setLoadingProgress(0.57);
    await nextFrame();

    effects = new Effects({ scene: engine.scene, lowPower });
    collectibles = new Collectibles({
      scene: engine.scene,
      island,
      onCollect: (item, position) => {
        effects.burst(position, item.color, 38, 2.8);
        effects.sparkle(position, '#fff3cf', 24);
        ui.setRelicFound(item.id);
        const total = collectibles.getData().length;
        ui.toast(`${item.name} found · ${collectibles.foundCount} of ${total}`, {
          kind: 'relic',
          icon: '✦',
          duration: 4200,
        });
      },
      onAllFound: () => {
        window.setTimeout(() => {
          effects.fireflyFlourish(new THREE.Vector3(0, 2.2, 0));
          ui.toast('All five relics found. The island hums with an old, quiet joy.', {
            kind: 'magic',
            icon: '✺',
            duration: 7000,
          });
          ui.toggleRelics(true);
        }, 900);
      },
    });
    ui.setLoadingProgress(0.68);
    await nextFrame();

    wildlife = new Wildlife({ lowPower });
    engine.scene.add(wildlife.group);

    atmosphere = new Atmosphere({ scene: engine.scene, renderer: engine.renderer, lowPower });
    weather = new Weather({
      scene: engine.scene,
      lowPower,
      onFlash: (strength) => {
        if (atmosphere) atmosphere.flash(strength);
      },
    });
    ui.setLoadingProgress(0.8);
    await nextFrame();

    interiorView = new InteriorView({
      canvas: document.getElementById('interior-canvas'),
      onReady: (data) => {
        ui.setInteriorReady();
        ui.setInteriorKicker(data.kicker || 'Inside the village');
        ui.setInteriorHint(data.hint || '');
        ui.setInteriorActions(data.actions || [], (id) => {
          if (interiorView) interiorView.triggerAction(id);
        });
      },
      onHint: (text) => {
        ui.setInteriorHint(text);
      },
      onTooltip: (info) => {
        ui.showInteriorTooltip(info);
      },
    });
    interiorView.setWorld(engine.scene);

    interactions = new Interactions({
      engine,
      terrain,
      village,
      collectibles,
      clouds,
      vegetation,
      effects,
      isBlocked: () => Boolean(interiorView && interiorView.isOpen),
      onHouseClick: (house) => openInterior(house),
      onCollect: (id) => collectibles.collect(id),
      onPlant: (kind) => {
        if (kind === 'tree') {
          ui.toast('A tree takes root, and the island grows a little wilder.', {
            kind: 'hint',
            duration: 2500,
          });
        } else if (kind === 'grass') {
          ui.toast('A little more green in the meadow.', {
            kind: 'hint',
            duration: 1600,
          });
        }
      },
      onBuild: (kind, house) => {
        if (kind === 'house' && house) {
          ui.toast(`${house.name} rises from the meadow.`, {
            kind: 'magic',
            icon: '⌂',
            duration: 3000,
          });
        }
      },
      onRemove: (target) => {
        if (!target) return;
        if (target.kind === 'house') {
          ui.toast(`${target.house.name} settles back into the meadow.`, {
            kind: 'hint',
            duration: 2400,
          });
        } else if (target.kind === 'tree') {
          ui.toast('The tree is cleared, and the light comes through.', {
            kind: 'hint',
            duration: 2000,
          });
        } else if (target.kind === 'grass') {
          ui.toast('The meadow smooths over.', { kind: 'hint', duration: 1500 });
        } else if (target.kind === 'flower') {
          ui.toast('The wildflowers are gathered away.', { kind: 'hint', duration: 1500 });
        }
      },
      onCloudGrab: () => {
        ui.hideTooltip();
      },
      onTooltip: (info) => {
        if (info) ui.showTooltip(info);
        else ui.hideTooltip();
      },
      onHint: (text) => {
        if (text) ui.toast(text, { kind: 'hint', duration: 2600 });
      },
    });

    engine.onPixelRatioChange = (ratio) => {
      effects.setPixelRatio(ratio);
      wildlife.setPixelRatio(ratio);
      if (atmosphere) atmosphere.starMaterial.uniforms.uPixelRatio.value = ratio;
    };

    // If the device is still slow at 1x, trim the shadow cost rather than the
    // artwork. Two gentle steps, then leave it alone.
    engine.onQualityStep = (step) => {
      if (!atmosphere) return;
      if (step === 1) atmosphere.setShadowQuality(1024);
      else if (step === 2) atmosphere.setShadowQuality(512);
    };

    trimSmallShadowCasters(engine.scene);

    ui.setRelicItems(collectibles.getData());
    ui.setWeather('sunny');
    ui.setAuto(true);
    ui.setTool('explore');
    interactions.setTool('explore');

    terrain.snowUniform.value = 0;
    ui.setLoadingProgress(1);
    await nextFrame();
    ui.hideLoading();

    // Let the intro camera breathe before the interface settles in.
    window.setTimeout(() => {
      document.getElementById('app').classList.add('ready');
    }, 250);

    window.__tiny = {
      engine,
      terrain,
      island,
      water,
      village,
      vegetation,
      clouds,
      collectibles,
      wildlife,
      atmosphere,
      weather,
      effects,
      interactions,
      interiorView,
      ui,
      openInterior,
      closeInterior,
      resetWorld,
    };

    lastTime = performance.now();
    requestAnimationFrame(loop);
  } catch (error) {
    console.error(error);
    booting = false;
    const loading = document.getElementById('loading');
    if (loading) {
      loading.classList.add('error');
      const p = loading.querySelector('p');
      const fill = document.getElementById('loading-fill');
      if (p) p.textContent = 'This browser could not grow the island. WebGL 2 is required.';
      if (fill) fill.style.width = '0%';
    }
  }
}

function openInterior(house) {
  if (!interiorView) return;
  ui.hideTooltip();
  if (interactions) interactions.hideHover();
  ui.openInterior(house, { kicker: 'A door left ajar', hint: 'Looking around…' });
  interiorView.open(house.interiorId || house.id);
  if (interactions) interactions.setEnabled(false);
}

function closeInterior() {
  if (!interiorView) return;
  interiorView.close();
  ui.closeInterior();
  if (interactions) interactions.setEnabled(true);
}

function resetWorld() {
  if (!collectibles) return;
  if (interiorView && interiorView.isOpen) closeInterior();
  collectibles.reset();
  vegetation.clearPlanted();
  village.resetHouses();
  clouds.reset();
  weather.reset();
  atmosphere.setWeather('sunny');
  atmosphere.setTime(17.05);
  atmosphere.setAuto(true);
  if (interactions) {
    interactions.hideHover();
    interactions.setTool('explore');
  }
  ui.setWeather('sunny');
  ui.setAuto(true);
  ui.setTool('explore');
  ui.resetRelics();
  engine.flyHome(1.8);
  ui.toast('The island settles back into its first evening.', {
    kind: 'magic',
    icon: '✦',
    duration: 3600,
  });
}

function loop(now) {
  requestAnimationFrame(loop);
  if (!engine || !atmosphere) return;
  const dt = Math.min(0.05, Math.max(0.0001, (now - lastTime) / 1000 || 0.016));
  lastTime = now;

  if (interiorView && interiorView.isOpen) {
    elapsed += dt;
    const state = atmosphere.update(dt);
    weather.update(dt, elapsed, state);
    water.update(dt, elapsed);
    water.sync({
      skyColor: state.skyColor,
      sunColor: state.sunColor,
      sunDir: state.sunDir,
      rain: state.rain,
      night: state.night,
      time: elapsed,
      freeze: state.snow,
      snow: state.snow,
    });
    terrain.update(dt, elapsed);
    terrain.snowUniform.value = state.snow;
    vegetation.update(dt, elapsed, { wind: state.wind, snow: state.snow });
    village.update(dt, elapsed, {
      wind: state.wind,
      night: state.nightGlow,
      snow: state.snow,
    });
    clouds.update(dt, elapsed, state);
    collectibles.update(dt, elapsed, state);
    wildlife.update(dt, elapsed, state);
    effects.update(dt);
    island.update(dt, elapsed, { wind: state.wind, snow: state.snow });
    interiorView.update(dt);
    interiorView.render();
    ui.update(state);
    return;
  }

  elapsed += dt;
  const state = atmosphere.update(dt);
  weather.update(dt, elapsed, state);
  water.update(dt, elapsed);
  water.sync({
    skyColor: state.skyColor,
    sunColor: state.sunColor,
    sunDir: state.sunDir,
    rain: state.rain,
    night: state.night,
    time: elapsed,
    freeze: state.snow,
    snow: state.snow,
  });
  terrain.update(dt, elapsed);
  terrain.snowUniform.value = state.snow;
  vegetation.update(dt, elapsed, { wind: state.wind, snow: state.snow });
  village.update(dt, elapsed, {
    wind: state.wind,
    night: state.nightGlow,
    snow: state.snow,
  });
  clouds.update(dt, elapsed, state);
  collectibles.update(dt, elapsed, state);
  wildlife.update(dt, elapsed, state);
  effects.update(dt);
  island.update(dt, elapsed, { wind: state.wind, snow: state.snow });
  if (interactions) interactions.update(dt);

  engine.update(dt);
  engine.noteFrame(dt);
  engine.render();

  ui.update(state);
}

window.addEventListener('beforeunload', () => {
  if (engine) engine.dispose();
  if (interiorView) interiorView.dispose();
  if (interactions) interactions.dispose();
});

boot();
