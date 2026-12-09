import { WEATHERS } from '../world/Layout.js';
import { clamp } from '../utils/math.js';

const RELIC_GLYPHS = {
  acorn: '❖',
  star: '✦',
  moonstone: '◐',
  bell: '♢',
  mushroom: '❧',
};

const WEATHER_ICONS = {
  sunny: '☀',
  rainy: '☂',
  snowy: '❄',
  stormy: 'ϟ',
};

export class UI {
  constructor({
    onTool,
    onWeather,
    onTime,
    onAuto,
    onReset,
    onInteriorClose,
  } = {}) {
    this.onTool = onTool || (() => {});
    this.onWeather = onWeather || (() => {});
    this.onTime = onTime || (() => {});
    this.onAuto = onAuto || (() => {});
    this.onReset = onReset || (() => {});
    this.onInteriorClose = onInteriorClose || (() => {});

    this.weather = 'sunny';
    this.tool = 'explore';
    this.auto = true;
    this.scrubbing = false;
    this.lastClock = '';
    this.lastLabel = '';
    this.lastSlider = -1;
    this.clockTimer = 0;
    this.interiorActions = [];
    this.interiorActionHandler = null;
    this.toasts = [];
    this.relicItems = [];
    this.foundIds = new Set();
    this.helpOpen = false;

    this.cacheElements();
    this.bind();
  }

  cacheElements() {
    const $ = (id) => document.getElementById(id);
    this.root = document.getElementById('app');
    this.loading = $('loading');
    this.loadingFill = $('loading-fill');
    this.clockEl = $('clock');
    this.timeLabelEl = $('time-label');
    this.timeRange = $('time-range');
    this.autoBtn = $('auto-btn');
    this.autoLabel = $('auto-label');
    this.weatherBlurb = $('weather-blurb');
    this.weatherButtons = Array.from(document.querySelectorAll('.weather-btn'));
    this.toolButtons = Array.from(document.querySelectorAll('.tool-btn'));
    this.hintEl = $('hint');
    this.tooltipEl = $('tooltip');
    this.toastStack = $('toast-stack');
    this.relicsBtn = $('relics-btn');
    this.relicsCountEl = $('relic-count');
    this.relicsPanel = $('relics-panel');
    this.relicsCloseBtn = $('relics-close');
    this.relicList = $('relic-list');
    this.panelScrim = $('panel-scrim');
    this.resetBtn = $('reset-btn');
    this.helpBtn = $('help-btn');
    this.helpModal = $('help-modal');
    this.interiorModal = $('interior-modal');
    this.interiorTitle = $('interior-title');
    this.interiorSubtitle = $('interior-subtitle');
    this.interiorKicker = $('interior-kicker');
    this.interiorHint = $('interior-hint');
    this.interiorActions = $('interior-actions');
    this.interiorClose = $('interior-close');
    this.interiorStage = document.querySelector('.interior-stage');
    this.interiorTooltip = $('interior-tooltip');
    this.interiorLoading = $('interior-loading');
  }

  bind() {
    this.weatherButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.weather;
        if (mode === this.weather) return;
        this.setWeather(mode);
        this.onWeather(mode);
      });
    });

    this.toolButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tool = btn.dataset.tool;
        this.setTool(tool);
        this.onTool(tool);
      });
    });

    this.autoBtn.addEventListener('click', () => {
      this.onAuto(!this.auto);
    });

    this.timeRange.addEventListener('pointerdown', () => {
      this.scrubbing = true;
    });
    window.addEventListener('pointerup', () => {
      this.scrubbing = false;
    });
    this.timeRange.addEventListener('input', () => {
      const value = Number(this.timeRange.value);
      this.onTime(value);
    });

    this.resetBtn.addEventListener('click', () => {
      this.onReset();
    });

    this.relicsBtn.addEventListener('click', () => this.toggleRelics());
    this.relicsCloseBtn.addEventListener('click', () => this.closeRelics());
    this.panelScrim.addEventListener('click', () => this.closeRelics());

    this.interiorClose.addEventListener('click', () => this.onInteriorClose());
    this.interiorModal.querySelector('.interior-backdrop').addEventListener('click', () => this.onInteriorClose());

    this.helpBtn.addEventListener('click', () => this.toggleHelp());
    this.helpModal.addEventListener('click', (e) => {
      if (e.target === this.helpModal || e.target.closest('[data-close-help]')) this.toggleHelp(false);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!this.interiorModal.hidden) {
          this.onInteriorClose();
        } else if (this.helpOpen) {
          this.toggleHelp(false);
        } else if (this.relicsPanel.classList.contains('open')) {
          this.closeRelics();
        }
      }
    });
  }

  setWeather(mode) {
    this.weather = mode;
    for (const btn of this.weatherButtons) {
      const active = btn.dataset.weather === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    if (this.weatherBlurb && WEATHERS[mode]) {
      this.weatherBlurb.textContent = WEATHERS[mode].blurb;
      this.weatherBlurb.classList.remove('pop');
      void this.weatherBlurb.offsetWidth;
      this.weatherBlurb.classList.add('pop');
    }
  }

  setTool(tool) {
    this.tool = tool;
    for (const btn of this.toolButtons) {
      const active = btn.dataset.tool === tool;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    const hints = {
      explore: 'Drag to orbit · scroll to zoom · click a cottage to step inside',
      tree: 'Click open grass to plant a tree · click a house to step inside',
      grass: 'Click the meadow to grow tufts of grass',
      flower: 'Click the meadow to scatter wildflowers · click a house to step inside',
      house: 'Click a flat, open patch to raise a house · the style changes with each build',
      remove: 'Click a house, tree, flower or tuft of grass to clear it away',
    };
    this.setHint(hints[tool] || hints.explore);
  }

  setHint(text) {
    if (!this.hintEl) return;
    this.hintEl.textContent = text;
    this.hintEl.classList.remove('flash');
    void this.hintEl.offsetWidth;
    this.hintEl.classList.add('flash');
  }

  setAuto(on) {
    this.auto = on;
    this.autoBtn.classList.toggle('on', on);
    this.autoBtn.setAttribute('aria-pressed', String(on));
    this.autoLabel.textContent = on ? 'Cycle: on' : 'Cycle: paused';
  }

  update(state) {
    if (!state) return;
    this.clockTimer += 1;
    const now = performance.now();
    if (!this.lastUiUpdate) this.lastUiUpdate = 0;
    if (now - this.lastUiUpdate < 90) return;
    this.lastUiUpdate = now;

    const time = state.time;
    const h = Math.floor(time);
    const m = Math.floor((time - h) * 60);
    const clock = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    if (clock !== this.lastClock) {
      this.lastClock = clock;
      this.clockEl.textContent = clock;
    }
    const label = this.stateLabel(time);
    if (label !== this.lastLabel) {
      this.lastLabel = label;
      this.timeLabelEl.textContent = label;
    }
    if (!this.scrubbing && Math.abs(this.timeRange.value - time) > 0.02) {
      this.timeRange.value = String(time);
    }
    if (state.mode && state.mode !== this.weather) {
      this.setWeather(state.mode);
    }
  }

  stateLabel(t) {
    if (t < 5.2) return 'Deep night';
    if (t < 6.6) return 'Dawn';
    if (t < 10.4) return 'Morning';
    if (t < 15.7) return 'Afternoon';
    if (t < 17.8) return 'Golden hour';
    if (t < 19.25) return 'Sunset';
    if (t < 20.9) return 'Dusk';
    return 'Starry night';
  }

  setLoadingProgress(value) {
    if (this.loadingFill) this.loadingFill.style.width = `${clamp(value, 0, 1) * 100}%`;
  }

  hideLoading() {
    if (!this.loading) return;
    this.loading.classList.add('done');
    window.setTimeout(() => {
      if (this.loading) this.loading.hidden = true;
    }, 1100);
  }

  showTooltip(info) {
    if (!info) {
      this.tooltipEl.hidden = true;
      this.tooltipEl.classList.remove('visible');
      return;
    }
    this.tooltipEl.hidden = false;
    this.tooltipEl.innerHTML = `
      <span class="tt-title">${info.title}</span>
      <span class="tt-sub">${info.subtitle || ''}</span>
    `;
    this.tooltipEl.dataset.kind = info.kind || '';
    if (info.valid === false) this.tooltipEl.dataset.valid = 'false';
    else delete this.tooltipEl.dataset.valid;

    const pad = 16;
    this.tooltipEl.style.left = '0px';
    this.tooltipEl.style.top = '0px';
    const rect = this.tooltipEl.getBoundingClientRect();
    let x = info.x + 18;
    let y = info.y + 20;
    if (x + rect.width + pad > window.innerWidth) x = info.x - rect.width - 18;
    if (y + rect.height + pad > window.innerHeight) y = info.y - rect.height - 16;
    this.tooltipEl.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    this.tooltipEl.classList.add('visible');
  }

  hideTooltip() {
    this.tooltipEl.hidden = true;
    this.tooltipEl.classList.remove('visible');
  }

  toast(message, { kind = 'default', icon = '', duration = 3800 } = {}) {
    if (!this.toastStack) return;
    const el = document.createElement('div');
    el.className = `toast toast-${kind}`;
    el.innerHTML = `${icon ? `<span class="toast-icon">${icon}</span>` : ''}<span>${message}</span>`;
    this.toastStack.appendChild(el);
    while (this.toastStack.children.length > 3) {
      this.toastStack.removeChild(this.toastStack.firstChild);
    }
    requestAnimationFrame(() => el.classList.add('show'));
    const timer = window.setTimeout(() => {
      el.classList.remove('show');
      window.setTimeout(() => el.remove(), 420);
    }, duration);
    this.toasts.push({ el, timer });
  }

  setRelicItems(items) {
    this.relicItems = items;
    this.relicList.innerHTML = '';
    for (const item of items) {
      const li = document.createElement('li');
      li.className = 'relic-item';
      li.dataset.id = item.id;
      li.innerHTML = `
        <div class="relic-glyph" style="--relic:${item.color}">${RELIC_GLYPHS[item.icon] || '✦'}</div>
        <div class="relic-copy">
          <div class="relic-name">???</div>
          <p class="relic-text">${item.clue}</p>
        </div>
        <span class="relic-check" aria-hidden="true">✓</span>
      `;
      this.relicList.appendChild(li);
    }
    this.updateRelicCount();
  }

  setRelicFound(id) {
    const item = this.relicItems.find((entry) => entry.id === id);
    const li = this.relicList.querySelector(`[data-id="${id}"]`);
    if (!item || !li) return;
    this.foundIds.add(id);
    li.classList.add('found');
    li.querySelector('.relic-name').textContent = item.name;
    li.querySelector('.relic-text').textContent = item.found;
    this.updateRelicCount();
  }

  resetRelics() {
    this.foundIds.clear();
    const items = this.relicItems;
    this.setRelicItems(items);
  }

  updateRelicCount() {
    const total = this.relicItems.length || 5;
    const found = this.foundIds.size;
    this.relicsCountEl.textContent = `${found}/${total}`;
    this.relicsBtn.classList.toggle('complete', found === total);
  }

  toggleRelics(force) {
    const shouldOpen = force === undefined ? !this.relicsPanel.classList.contains('open') : force;
    this.relicsPanel.classList.toggle('open', shouldOpen);
    this.panelScrim.hidden = !shouldOpen;
    this.relicsBtn.setAttribute('aria-expanded', String(shouldOpen));
    this.relicsPanel.setAttribute('aria-hidden', String(!shouldOpen));
  }

  closeRelics() {
    this.toggleRelics(false);
  }

  toggleHelp(force) {
    const next = force === undefined ? this.helpModal.hidden : force;
    this.helpOpen = next;
    this.helpModal.hidden = !next;
    document.body.classList.toggle('help-open', next);
  }

  openInterior(house, { kicker = 'Inside the village', hint = '' } = {}) {
    this.interiorTitle.textContent = house.name;
    this.interiorSubtitle.textContent = house.subtitle || '';
    this.interiorKicker.textContent = kicker;
    this.interiorHint.textContent = hint;
    this.interiorTooltip.hidden = true;
    this.interiorModal.hidden = false;
    this.interiorModal.classList.remove('ready');
    this.interiorLoading.hidden = false;
    requestAnimationFrame(() => {
      this.interiorModal.classList.add('open');
    });
    document.body.classList.add('interior-open');
    this.closeRelics();
  }

  setInteriorReady() {
    this.interiorModal.classList.add('ready');
    this.interiorLoading.hidden = true;
  }

  setInteriorKicker(text) {
    this.interiorKicker.textContent = text;
  }

  closeInterior() {
    this.interiorModal.classList.remove('open');
    document.body.classList.remove('interior-open');
    this.interiorTooltip.hidden = true;
    window.setTimeout(() => {
      this.interiorModal.hidden = true;
      this.interiorModal.classList.remove('ready');
    }, 340);
  }

  setInteriorActions(actions, onAction) {
    this.interiorActions.innerHTML = '';
    this.interiorActionHandler = onAction;
    for (const action of actions) {
      const btn = document.createElement('button');
      btn.className = 'interior-action';
      btn.type = 'button';
      btn.textContent = action.label;
      btn.addEventListener('click', () => {
        if (this.interiorActionHandler) this.interiorActionHandler(action.id);
      });
      this.interiorActions.appendChild(btn);
    }
  }

  showInteriorTooltip(info) {
    if (!info) {
      this.interiorTooltip.hidden = true;
      this.interiorTooltip.classList.remove('visible');
      return;
    }
    this.interiorTooltip.hidden = false;
    this.interiorTooltip.innerHTML = `<strong>${info.title}</strong><span>${info.subtitle || ''}</span>`;
    const rect = this.interiorStage.getBoundingClientRect();
    const x = info.x - rect.left;
    const y = info.y - rect.top;
    const ttRect = this.interiorTooltip.getBoundingClientRect();
    let left = x + 16;
    let top = y - ttRect.height - 10;
    if (left + ttRect.width + 16 > rect.width) left = x - ttRect.width - 16;
    if (top < 12) top = y + 18;
    this.interiorTooltip.style.left = `${Math.round(left)}px`;
    this.interiorTooltip.style.top = `${Math.round(top)}px`;
    this.interiorTooltip.classList.add('visible');
  }

  setInteriorHint(text) {
    this.interiorHint.textContent = text;
    this.interiorHint.classList.remove('pulse');
    void this.interiorHint.offsetWidth;
    this.interiorHint.classList.add('pulse');
  }
}
