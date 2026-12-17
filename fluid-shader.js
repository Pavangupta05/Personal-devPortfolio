/**
 * macOS Dynamic Interactive Wallpaper & Mouse-Reactive Particle Field
 * - 5 Built-in Interactive Wallpapers (Sequoia, Sonoma, Ventura, Monterey, Obsidian)
 * - Smooth GPU crossfade transitions, mouse fluid bend, click ripples & magnetic particles
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WALLPAPERS = {
    sequoia: {
      id: 'sequoia',
      name: 'Sequoia',
      mode: 0.0,
      preview: 'linear-gradient(135deg, #070d18 0%, #0f2948 55%, #164863 100%)',
      c0: [0.024, 0.039, 0.075],
      c1: [0.055, 0.145, 0.275],
      c2: [0.095, 0.285, 0.420],
      c3: [0.045, 0.085, 0.185],
      glow: [0.22, 0.58, 0.85],
      particle: '125, 211, 252'
    },
    moonlight: {
      id: 'moonlight',
      name: 'Moonlight',
      mode: 5.0,
      preview: 'radial-gradient(circle at 72% 28%, #f8fafc 0%, #cbd5e1 10%, #1e293b 32%, #050811 100%)',
      c0: [0.020, 0.028, 0.055],
      c1: [0.055, 0.085, 0.165],
      c2: [0.880, 0.920, 0.980],
      c3: [0.120, 0.175, 0.305],
      glow: [0.82, 0.88, 0.98],
      particle: '226, 232, 240'
    },
    lunareclipse: {
      id: 'lunareclipse',
      name: 'Lunar Dusk',
      mode: 5.0,
      preview: 'radial-gradient(circle at 72% 28%, #fde68a 0%, #f59e0b 11%, #3b1938 34%, #09060e 100%)',
      c0: [0.032, 0.020, 0.048],
      c1: [0.135, 0.060, 0.145],
      c2: [0.960, 0.780, 0.520],
      c3: [0.240, 0.110, 0.220],
      glow: [0.96, 0.74, 0.45],
      particle: '253, 224, 171'
    },
    sonoma: {
      id: 'sonoma',
      name: 'Sonoma',
      mode: 1.0,
      preview: 'linear-gradient(135deg, #100816 0%, #3d1838 52%, #6d314d 100%)',
      c0: [0.048, 0.024, 0.062],
      c1: [0.195, 0.075, 0.165],
      c2: [0.420, 0.165, 0.265],
      c3: [0.120, 0.060, 0.170],
      glow: [0.75, 0.38, 0.52],
      particle: '244, 168, 194'
    },
    ventura: {
      id: 'ventura',
      name: 'Ventura',
      mode: 2.0,
      preview: 'linear-gradient(135deg, #070917 0%, #1b2254 55%, #37306b 100%)',
      c0: [0.024, 0.028, 0.078],
      c1: [0.085, 0.105, 0.275],
      c2: [0.240, 0.220, 0.480],
      c3: [0.070, 0.085, 0.210],
      glow: [0.45, 0.48, 0.85],
      particle: '165, 180, 252'
    },
    monterey: {
      id: 'monterey',
      name: 'Monterey',
      mode: 3.0,
      preview: 'linear-gradient(135deg, #041014 0%, #0b363a 55%, #145359 100%)',
      c0: [0.016, 0.048, 0.058],
      c1: [0.042, 0.175, 0.185],
      c2: [0.085, 0.320, 0.335],
      c3: [0.032, 0.095, 0.145],
      glow: [0.24, 0.68, 0.66],
      particle: '153, 246, 228'
    },
    obsidian: {
      id: 'obsidian',
      name: 'Obsidian',
      mode: 4.0,
      preview: 'linear-gradient(135deg, #050608 0%, #11151e 55%, #1e2432 100%)',
      c0: [0.020, 0.022, 0.030],
      c1: [0.062, 0.072, 0.102],
      c2: [0.145, 0.170, 0.225],
      c3: [0.038, 0.045, 0.065],
      glow: [0.60, 0.68, 0.80],
      particle: '148, 163, 184'
    },
    tahoe: {
      id: 'tahoe',
      name: 'Tahoe',
      mode: 4.0,
      preview: 'linear-gradient(135deg, #061221 0%, #0d3254 55%, #1b587a 100%)',
      c0: [0.020, 0.055, 0.105],
      c1: [0.045, 0.175, 0.305],
      c2: [0.125, 0.380, 0.520],
      c3: [0.035, 0.095, 0.210],
      glow: [0.34, 0.72, 0.90],
      particle: '165, 224, 245'
    },
    mojave: {
      id: 'mojave',
      name: 'Mojave Night',
      mode: 6.0,
      preview: 'radial-gradient(circle at 26% 30%, #e2e8f0 0%, #475569 12%, #1e1b36 38%, #090812 100%)',
      c0: [0.028, 0.025, 0.055],
      c1: [0.095, 0.080, 0.175],
      c2: [0.860, 0.860, 0.920],
      c3: [0.160, 0.115, 0.235],
      glow: [0.76, 0.74, 0.90],
      particle: '203, 213, 225'
    },
    aurora: {
      id: 'aurora',
      name: 'Northern Mist',
      mode: 3.0,
      preview: 'linear-gradient(135deg, #03100f 0%, #09332b 55%, #115247 100%)',
      c0: [0.012, 0.048, 0.045],
      c1: [0.032, 0.165, 0.135],
      c2: [0.080, 0.340, 0.275],
      c3: [0.025, 0.105, 0.165],
      glow: [0.22, 0.72, 0.56],
      particle: '167, 243, 208'
    },
    monterey_art: {
      id: 'monterey_art',
      name: 'Monterey Waves',
      isStatic: true,
      staticUrl: `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#19082b"/><stop offset="55%" stop-color="#3a1053"/><stop offset="100%" stop-color="#0b1026"/></linearGradient><linearGradient id="w1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#7c3aed" stop-opacity="0.72"/><stop offset="100%" stop-color="#db2777" stop-opacity="0.65"/></linearGradient><linearGradient id="w2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#4c1d95" stop-opacity="0.88"/><stop offset="100%" stop-color="#ec4899" stop-opacity="0.5"/></linearGradient></defs><rect width="1600" height="900" fill="url(#bg)"/><path d="M0 540 C380 340, 760 720, 1600 410 L1600 900 L0 900 Z" fill="url(#w1)"/><path d="M0 640 C460 470, 940 790, 1600 540 L1600 900 L0 900 Z" fill="url(#w2)"/><path d="M0 740 C520 620, 1080 860, 1600 680 L1600 900 L0 900 Z" fill="#120726" fill-opacity="0.92"/></svg>')}`,
      preview: 'linear-gradient(135deg, #19082b 0%, #7c3aed 55%, #db2777 100%)',
      c0: [0.09, 0.03, 0.16], c1: [0.22, 0.06, 0.32], c2: [0.48, 0.22, 0.92], c3: [0.1, 0.04, 0.2],
      glow: [0.78, 0.42, 0.98],
      particle: '216, 180, 254'
    },
    bigsur_art: {
      id: 'bigsur_art',
      name: 'Big Sur Layers',
      isStatic: true,
      staticUrl: `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bs" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="45%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#be185d"/></linearGradient></defs><rect width="1600" height="900" fill="url(#bs)"/><circle cx="1180" cy="240" r="320" fill="#fb923c" fill-opacity="0.22"/><path d="M0 500 Q450 280 880 510 T1600 440 L1600 900 L0 900 Z" fill="#f43f5e" fill-opacity="0.45"/><path d="M0 630 Q520 430 980 650 T1600 580 L1600 900 L0 900 Z" fill="#7e22ce" fill-opacity="0.65"/><path d="M0 740 Q600 620 1120 770 T1600 710 L1600 900 L0 900 Z" fill="#0f0720" fill-opacity="0.92"/></svg>')}`,
      preview: 'linear-gradient(135deg, #4c1d95 0%, #f43f5e 55%, #fb923c 100%)',
      c0: [0.06, 0.08, 0.16], c1: [0.3, 0.11, 0.58], c2: [0.95, 0.25, 0.37], c3: [0.1, 0.04, 0.15],
      glow: [0.96, 0.45, 0.56],
      particle: '253, 164, 175'
    },
    nightpeaks: {
      id: 'nightpeaks',
      name: 'Night Peaks',
      isStatic: true,
      staticUrl: `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#040814"/><stop offset="60%" stop-color="#0f2342"/><stop offset="100%" stop-color="#1b3a5c"/></linearGradient><radialGradient id="mn" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffffff"/><stop offset="40%" stop-color="#e2e8f0" stop-opacity="0.85"/><stop offset="100%" stop-color="#93c5fd" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#sky)"/><circle cx="1160" cy="210" r="170" fill="url(#mn)"/><circle cx="1160" cy="210" r="48" fill="#f8fafc"/><polygon points="0,720 280,450 560,650 860,390 1180,620 1440,470 1600,610 1600,900 0,900" fill="#0b182e"/><polygon points="0,790 360,570 720,740 1050,530 1380,720 1600,640 1600,900 0,900" fill="#060d1c"/></svg>')}`,
      preview: 'linear-gradient(180deg, #040814 0%, #0f2342 58%, #060d1c 100%)',
      c0: [0.02, 0.03, 0.08], c1: [0.06, 0.14, 0.26], c2: [0.8, 0.88, 0.98], c3: [0.04, 0.08, 0.16],
      glow: [0.7, 0.84, 1.0],
      particle: '186, 230, 253'
    },
    desertmoon: {
      id: 'desertmoon',
      name: 'Mojave Moon',
      isStatic: true,
      staticUrl: `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090714"/><stop offset="55%" stop-color="#28183b"/><stop offset="100%" stop-color="#4a2545"/></linearGradient></defs><rect width="1600" height="900" fill="url(#dm)"/><circle cx="420" cy="220" r="140" fill="#fde68a" fill-opacity="0.14"/><circle cx="420" cy="220" r="44" fill="#fef3c7"/><path d="M0 640 C420 520, 740 720, 1600 570 L1600 900 L0 900 Z" fill="#2d162e"/><path d="M0 730 C540 640, 1040 810, 1600 690 L1600 900 L0 900 Z" fill="#170b1a"/></svg>')}`,
      preview: 'linear-gradient(180deg, #090714 0%, #28183b 55%, #170b1a 100%)',
      c0: [0.04, 0.03, 0.08], c1: [0.16, 0.09, 0.23], c2: [0.96, 0.84, 0.62], c3: [0.22, 0.11, 0.2],
      glow: [0.95, 0.8, 0.55],
      particle: '253, 230, 138'
    }
  };

  let activeWallpaperId = localStorage.getItem('mac_wallpaper') || 'sequoia';
  let customWallpaperUrl = localStorage.getItem('mac_custom_wallpaper') || '';
  if (activeWallpaperId !== 'custom' && !WALLPAPERS[activeWallpaperId]) activeWallpaperId = 'sequoia';
  let particlesEnabled = localStorage.getItem('mac_particles') !== '0';
  let wallpaperIntensity = parseFloat(localStorage.getItem('mac_wp_intensity') || '1');
  if (!Number.isFinite(wallpaperIntensity)) wallpaperIntensity = 1;

  const initColorBase = WALLPAPERS[activeWallpaperId] || WALLPAPERS.sequoia;
  const currentColors = {
    c0: [...initColorBase.c0],
    c1: [...initColorBase.c1],
    c2: [...initColorBase.c2],
    c3: [...initColorBase.c3],
    glow: [...initColorBase.glow]
  };

  function syncStaticWallpaperLayer() {
    let layer = document.getElementById('mac-static-wallpaper');
    if (!layer && document.body) {
      layer = document.createElement('div');
      layer.id = 'mac-static-wallpaper';
      layer.setAttribute('aria-hidden', 'true');
      document.body.prepend(layer);
    }
    if (!layer) return;

    if (activeWallpaperId === 'custom' && customWallpaperUrl) {
      layer.style.backgroundImage = `url("${customWallpaperUrl}")`;
      layer.style.opacity = '1';
      layer.style.filter = `brightness(${Math.min(1.15, wallpaperIntensity).toFixed(2)})`;
    } else if (WALLPAPERS[activeWallpaperId] && WALLPAPERS[activeWallpaperId].isStatic) {
      layer.style.backgroundImage = `url("${WALLPAPERS[activeWallpaperId].staticUrl}")`;
      layer.style.opacity = '1';
      layer.style.filter = `brightness(${Math.min(1.15, wallpaperIntensity).toFixed(2)})`;
    } else {
      layer.style.opacity = '0';
    }
  }

  window.MAC_WALLPAPERS = Object.values(WALLPAPERS);
  window.getActiveMacWallpaper = () => activeWallpaperId;
  window.getCustomMacWallpaper = () => customWallpaperUrl;
  window.setCustomMacWallpaper = function (dataUrl) {
    if (!dataUrl) return;
    customWallpaperUrl = dataUrl;
    try { localStorage.setItem('mac_custom_wallpaper', dataUrl); } catch (_) {}
    activeWallpaperId = 'custom';
    localStorage.setItem('mac_wallpaper', 'custom');
    syncStaticWallpaperLayer();
    window.dispatchEvent(new CustomEvent('mac:wallpaperchange', { detail: { id: 'custom' } }));
  };
  window.setMacWallpaper = function (id) {
    if (id === 'custom' && customWallpaperUrl) {
      activeWallpaperId = 'custom';
      localStorage.setItem('mac_wallpaper', 'custom');
      syncStaticWallpaperLayer();
      window.dispatchEvent(new CustomEvent('mac:wallpaperchange', { detail: { id: 'custom' } }));
      return;
    }
    if (!WALLPAPERS[id]) return;
    activeWallpaperId = id;
    localStorage.setItem('mac_wallpaper', id);
    syncStaticWallpaperLayer();
    window.dispatchEvent(new CustomEvent('mac:wallpaperchange', { detail: { id } }));
  };
  window.getMacParticlesEnabled = () => particlesEnabled;
  window.setMacParticlesEnabled = function (enabled) {
    particlesEnabled = !!enabled;
    localStorage.setItem('mac_particles', particlesEnabled ? '1' : '0');
    const pc = document.getElementById('mac-particles-canvas');
    if (pc) pc.style.opacity = particlesEnabled ? '1' : '0';
    window.dispatchEvent(new CustomEvent('mac:visualchange'));
  };
  window.getMacWallpaperIntensity = () => wallpaperIntensity;
  window.setMacWallpaperIntensity = function (val) {
    const clamped = Math.max(0.45, Math.min(1.4, parseFloat(val) || 1));
    wallpaperIntensity = clamped;
    localStorage.setItem('mac_wp_intensity', String(clamped));
    const wc = document.getElementById('bg-canvas');
    if (wc) wc.style.filter = `brightness(${clamped.toFixed(2)}) saturate(${(0.85 + clamped * 0.25).toFixed(2)})`;
    syncStaticWallpaperLayer();
    window.dispatchEvent(new CustomEvent('mac:visualchange'));
  };

  // Shared pointer & ripple state
  const pointer = {
    x: 0.5,
    y: 0.5,
    tx: 0.5,
    ty: 0.5,
    px: window.innerWidth * 0.5,
    py: window.innerHeight * 0.5,
    active: false,
    rippleX: 0.5,
    rippleY: 0.5,
    rippleTime: -10.0
  };

  let clockTime = 0;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointer.tx = e.clientX / Math.max(window.innerWidth, 1);
    pointer.ty = 1.0 - (e.clientY / Math.max(window.innerHeight, 1));
    pointer.px = e.clientX;
    pointer.py = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    pointer.rippleX = e.clientX / Math.max(window.innerWidth, 1);
    pointer.rippleY = 1.0 - (e.clientY / Math.max(window.innerHeight, 1));
    pointer.rippleTime = clockTime;
  }, { passive: true });

  function lerpVec3(cur, target, alpha) {
    cur[0] += (target[0] - cur[0]) * alpha;
    cur[1] += (target[1] - cur[1]) * alpha;
    cur[2] += (target[2] - cur[2]) * alpha;
  }

  // ── LAYER 1: WEBGL INTERACTIVE MACOS AURORA & OPTICAL CLICK RIPPLE ─────────
  function initInteractiveAurora() {
    let canvas = document.getElementById('webgl-fluid-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'webgl-fluid-canvas';
      canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:-2;pointer-events:none;opacity:1;';
      document.body.prepend(canvas);
    }

    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const vsSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;

      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform vec2 u_ripplePos;
      uniform float u_rippleAge;
      uniform float u_time;
      uniform float u_scroll;
      uniform float u_mode;
      uniform vec3 u_c0;
      uniform vec3 u_c1;
      uniform vec3 u_c2;
      uniform vec3 u_c3;
      uniform vec3 u_glow;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p = rot * p * 2.02;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        float aspect = u_resolution.x / max(u_resolution.y, 1.0);
        vec2 st = vec2(uv.x * aspect, uv.y);
        vec2 mouse = vec2(u_mouse.x * aspect, u_mouse.y);
        vec2 rPos = vec2(u_ripplePos.x * aspect, u_ripplePos.y);

        vec2 toMouse = st - mouse;
        float mDist = length(toMouse);
        float mField = exp(-mDist * mDist * 4.5);
        vec2 warp = -normalize(toMouse + 0.0001) * mField * 0.16;

        float rDist = length(st - rPos);
        float rippleRadius = u_rippleAge * 0.95;
        float ring = exp(-pow((rDist - rippleRadius) * 14.0, 2.0)) * exp(-u_rippleAge * 1.65);
        float ripplePush = (u_rippleAge >= 0.0 && u_rippleAge < 2.2) ? ring : 0.0;

        // Calm, subtle ambient drift (minimal movement so UI stays serene & readable)
        float t = u_time * 0.025 + u_scroll * 0.00012;
        vec2 p = st * 1.25 + warp * 0.45 + normalize(st - rPos + 0.0001) * ripplePush * 0.05;

        float q = fbm(p + vec2(t * 0.4, -t * 0.3));
        float r = fbm(p + 1.15 * q + vec2(1.7, 9.2) - vec2(t * 0.25, t * 0.35));
        float ribbon = smoothstep(0.24, 0.86, fbm(p + r * 0.8));

        vec3 col = mix(u_c0, u_c1, ribbon * 0.72);
        col = mix(col, u_c3, smoothstep(0.35, 0.92, q) * 0.45);
        col += u_c2 * smoothstep(0.55, 0.96, r) * 0.28;

        if (u_mode > 0.5 && u_mode < 1.5) {
          float silk = 0.5 + 0.5 * sin(st.x * 1.8 + st.y * 1.4 + q * 2.2);
          col = mix(u_c0, u_c1, silk * 0.78);
          col = mix(col, u_c2, smoothstep(0.55, 0.95, silk) * 0.36);
        } else if (u_mode >= 1.5 && u_mode < 2.5) {
          float horizon = exp(-pow((uv.y - 0.38) * 3.1, 2.0));
          col = mix(u_c0, u_c1, horizon * 0.85);
          col += u_c2 * exp(-length(uv - vec2(0.5, 0.36)) * 2.6) * 0.32;
        } else if (u_mode >= 2.5 && u_mode < 3.5) {
          float mist = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(st.x * 2.8 + r * 2.2)) * smoothstep(0.1, 0.75, uv.y);
          col = mix(u_c0, u_c1, mist * 0.72 + ribbon * 0.25);
          col += u_c2 * mist * 0.28;
        } else if (u_mode >= 3.5 && u_mode < 4.5) {
          float ridge = pow(abs(sin((st.x * 1.2 - st.y * 0.9) + r * 1.9)), 2.4);
          col = mix(u_c0, u_c1, ridge * 0.7 + 0.15);
          col += u_c2 * smoothstep(0.5, 0.98, ridge) * 0.26;
        } else if (u_mode >= 4.5) {
          // Calm Night Sky + Scenic Moon + Soft Halo + Subtle Stars
          vec2 moonCenter = (u_mode > 5.5)
            ? vec2(0.24 * aspect, 0.70)
            : vec2(0.74 * aspect, 0.72);
          float moonDist = length(st - moonCenter);
          float moonHalo = exp(-moonDist * 3.4);
          float moonSoftGlow = exp(-moonDist * 11.5);
          float moonDisc = smoothstep(0.115, 0.106, moonDist);
          float craterNoise = fbm(st * 14.0) * 0.14;
          vec3 moonSurface = u_c2 * (0.90 - craterNoise);

          // Subtle calm desert/night horizon gradient
          float skyGrad = smoothstep(0.0, 0.9, uv.y);
          col = mix(u_c1, u_c0, skyGrad * 0.88);
          col += u_c3 * exp(-pow((uv.y - 0.18) * 4.5, 2.0)) * 0.45;
          col += u_glow * moonHalo * 0.28;
          col += u_glow * moonSoftGlow * 0.42;
          col = mix(col, moonSurface, moonDisc);

          // Subtle crisp static stars in upper sky
          vec2 starGrid = floor(st * 42.0);
          float starSeed = hash(starGrid);
          if (starSeed > 0.982 && moonDist > 0.16 && uv.y > 0.25) {
            vec2 starOffset = fract(st * 42.0) - 0.5;
            float starDot = smoothstep(0.16, 0.02, length(starOffset));
            col += vec3(0.85, 0.9, 1.0) * starDot * 0.45 * skyGrad;
          }
        }

        col += u_glow * mField * 0.18;
        col += u_glow * ripplePush * 0.26;

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uRipPos = gl.getUniformLocation(prog, 'u_ripplePos');
    const uRipAge = gl.getUniformLocation(prog, 'u_rippleAge');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');
    const uMode = gl.getUniformLocation(prog, 'u_mode');
    const uC0 = gl.getUniformLocation(prog, 'u_c0');
    const uC1 = gl.getUniformLocation(prog, 'u_c1');
    const uC2 = gl.getUniformLocation(prog, 'u_c2');
    const uC3 = gl.getUniformLocation(prog, 'u_c3');
    const uGlow = gl.getUniformLocation(prog, 'u_glow');

    function resize() {
      const dpr = 1;
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    let scrollY = window.scrollY || 0;
    let targetScrollY = scrollY;
    window.addEventListener('scroll', () => { targetScrollY = window.scrollY || 0; }, { passive: true });

    const start = performance.now();
    let lastFrame = 0;
    let visible = !document.hidden;
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

    function frame(now) {
      const targetWp = WALLPAPERS[activeWallpaperId] || WALLPAPERS.sequoia;
      const staticActive = activeWallpaperId === 'custom' || Boolean(targetWp && targetWp.isStatic);
      if (visible && !staticActive && (now - lastFrame >= 15)) {
        lastFrame = now;
        clockTime = ((now - start) * 0.001) * (prefersReducedMotion ? 0.3 : 1.0);
        pointer.x += (pointer.tx - pointer.x) * 0.1;
        pointer.y += (pointer.ty - pointer.y) * 0.1;
        scrollY += (targetScrollY - scrollY) * 0.1;

        lerpVec3(currentColors.c0, targetWp.c0, 0.065);
        lerpVec3(currentColors.c1, targetWp.c1, 0.065);
        lerpVec3(currentColors.c2, targetWp.c2, 0.065);
        lerpVec3(currentColors.c3, targetWp.c3, 0.065);
        lerpVec3(currentColors.glow, targetWp.glow, 0.065);

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uMouse, pointer.x, pointer.y);
        gl.uniform2f(uRipPos, pointer.rippleX, pointer.rippleY);
        gl.uniform1f(uRipAge, clockTime - pointer.rippleTime);
        gl.uniform1f(uTime, clockTime);
        gl.uniform1f(uScroll, scrollY);
        gl.uniform1f(uMode, targetWp.mode || 0.0);
        gl.uniform3fv(uC0, currentColors.c0);
        gl.uniform3fv(uC1, currentColors.c1);
        gl.uniform3fv(uC2, currentColors.c2);
        gl.uniform3fv(uC3, currentColors.c3);
        gl.uniform3fv(uGlow, currentColors.glow);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ── LAYER 2: MAGNETIC INTERACTIVE PARTICLE FIELD ───────────────────────────
  function initInteractiveParticles() {
    let pCanvas = document.getElementById('mac-particles-canvas');
    if (!pCanvas) {
      pCanvas = document.createElement('canvas');
      pCanvas.id = 'mac-particles-canvas';
      pCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;transition:opacity 0.28s ease;';
      document.body.prepend(pCanvas);
    }
    pCanvas.style.opacity = particlesEnabled ? '1' : '0';
    const bgCanvas = document.getElementById('bg-canvas');
    if (bgCanvas) {
      bgCanvas.style.transition = 'filter 0.2s ease';
      bgCanvas.style.filter = `brightness(${wallpaperIntensity.toFixed(2)}) saturate(${(0.85 + wallpaperIntensity * 0.25).toFixed(2)})`;
    }

    const ctx = pCanvas.getContext('2d');
    if (!ctx) return;

    let width = 0, height = 0, dpr = 1;
    const isMobile = window.innerWidth < 768;
    const COUNT = prefersReducedMotion ? 16 : (isMobile ? 18 : 34);
    const particles = [];

    function resetSize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      pCanvas.width = Math.floor(width * dpr);
      pCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resetSize, { passive: true });
    resetSize();

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: 1.1 + Math.random() * 1.6,
        alpha: 0.22 + Math.random() * 0.42
      });
    }

    window.addEventListener('pointerdown', (e) => {
      const cx = e.clientX;
      const cy = e.clientY;
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const dx = pt.x - cx;
        const dy = pt.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 220) {
          const force = (1 - dist / 220) * 5.0;
          pt.vx += (dx / dist) * force;
          pt.vy += (dy / dist) * force;
        }
      }
    }, { passive: true });

    let visible = !document.hidden;
    let lastDraw = 0;
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

    function draw(now) {
      if (visible && particlesEnabled && (now - lastDraw >= 28)) {
        lastDraw = now;
        ctx.clearRect(0, 0, width, height);
        const wp = WALLPAPERS[activeWallpaperId] || WALLPAPERS.sequoia;
        const rgb = wp.particle;

        const mx = pointer.px;
        const my = pointer.py;
        const linkDist = isMobile ? 90 : 125;
        const linkDistSq = linkDist * linkDist;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (pointer.active) {
            const dx = mx - p.x;
            const dy = my - p.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 195) {
              const pull = 1 - dist / 195;
              if (dist < 56) {
                p.vx -= (dx / dist) * pull * 0.34;
                p.vy -= (dy / dist) * pull * 0.34;
              } else {
                p.vx += (dx / dist) * pull * 0.08 - (dy / dist) * pull * 0.055;
                p.vy += (dy / dist) * pull * 0.08 + (dx / dist) * pull * 0.055;
              }
            }
          }

          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy *= 0.985;

          if (Math.hypot(p.vx, p.vy) < 0.2) {
            p.vx += (Math.random() - 0.5) * 0.04;
            p.vy += (Math.random() - 0.5) * 0.04;
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          const mDist = pointer.active ? Math.hypot(mx - p.x, my - p.y) : 999;
          const boost = mDist < 165 ? (1 - mDist / 165) * 0.5 : 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r + boost * 1.0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${Math.min(p.alpha + boost, 0.92)})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const ldx = p.x - p2.x;
            const ldy = p.y - p2.y;
            const dSq = ldx * ldx + ldy * ldy;
            if (dSq < linkDistSq) {
              const lineAlpha = (1 - Math.sqrt(dSq) / linkDist) * 0.16;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }

          if (pointer.active && mDist < 150) {
            const cursorAlpha = (1 - mDist / 150) * 0.32;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(${rgb}, ${cursorAlpha})`;
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }
      } else if (!particlesEnabled && !pCanvas.dataset.cleared) {
        ctx.clearRect(0, 0, width, height);
        pCanvas.dataset.cleared = '1';
      }
      if (particlesEnabled && pCanvas.dataset.cleared) {
        delete pCanvas.dataset.cleared;
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function startBackground() {
    initInteractiveAurora();
    syncStaticWallpaperLayer();
    initInteractiveParticles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startBackground);
  } else {
    startBackground();
  }
})();
