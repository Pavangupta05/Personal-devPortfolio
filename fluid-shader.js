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
      name: 'Sequoia Aurora',
      preview: 'linear-gradient(135deg, #080c16 0%, #0e3262 48%, #0a7094 82%, #3d3085 100%)',
      c0: [0.031, 0.047, 0.086],
      c1: [0.055, 0.195, 0.385],
      c2: [0.040, 0.440, 0.580],
      c3: [0.240, 0.190, 0.520],
      glow: [0.16, 0.74, 0.98],
      particle: '56, 189, 248'
    },
    sonoma: {
      id: 'sonoma',
      name: 'Sonoma Sunset',
      preview: 'linear-gradient(135deg, #0f0814 0%, #581c4f 45%, #9d3c65 78%, #2a1b4e 100%)',
      c0: [0.058, 0.031, 0.078],
      c1: [0.345, 0.110, 0.310],
      c2: [0.615, 0.235, 0.395],
      c3: [0.165, 0.106, 0.306],
      glow: [0.98, 0.44, 0.55],
      particle: '251, 113, 133'
    },
    ventura: {
      id: 'ventura',
      name: 'Ventura Dusk',
      preview: 'linear-gradient(135deg, #070a18 0%, #163a78 45%, #3a2d88 78%, #0f5c80 100%)',
      c0: [0.027, 0.039, 0.094],
      c1: [0.086, 0.227, 0.470],
      c2: [0.227, 0.176, 0.533],
      c3: [0.058, 0.360, 0.502],
      glow: [0.50, 0.55, 0.98],
      particle: '129, 140, 248'
    },
    monterey: {
      id: 'monterey',
      name: 'Monterey Deep',
      preview: 'linear-gradient(135deg, #061012 0%, #0a4745 45%, #11695e 78%, #18365c 100%)',
      c0: [0.024, 0.063, 0.071],
      c1: [0.039, 0.278, 0.271],
      c2: [0.067, 0.412, 0.369],
      c3: [0.094, 0.212, 0.361],
      glow: [0.20, 0.84, 0.62],
      particle: '52, 211, 153'
    },
    obsidian: {
      id: 'obsidian',
      name: 'Obsidian Pro',
      preview: 'linear-gradient(135deg, #06070a 0%, #121621 50%, #1e2433 82%, #0c0e14 100%)',
      c0: [0.024, 0.027, 0.039],
      c1: [0.071, 0.086, 0.129],
      c2: [0.122, 0.149, 0.212],
      c3: [0.047, 0.055, 0.082],
      glow: [0.78, 0.84, 0.95],
      particle: '203, 213, 225'
    },
    tahoe: {
      id: 'tahoe',
      name: 'Tahoe Ice',
      preview: 'linear-gradient(135deg, #051324 0%, #0d4a7a 48%, #22b8cf 82%, #1d2d6b 100%)',
      c0: [0.020, 0.075, 0.141],
      c1: [0.051, 0.290, 0.478],
      c2: [0.133, 0.722, 0.812],
      c3: [0.114, 0.176, 0.420],
      glow: [0.22, 0.86, 0.98],
      particle: '103, 232, 249'
    },
    bigsur: {
      id: 'bigsur',
      name: 'Big Sur',
      preview: 'linear-gradient(135deg, #1b0926 0%, #7e2262 45%, #d9534f 78%, #2d1b54 100%)',
      c0: [0.106, 0.035, 0.149],
      c1: [0.494, 0.133, 0.384],
      c2: [0.851, 0.325, 0.310],
      c3: [0.176, 0.106, 0.329],
      glow: [0.98, 0.52, 0.68],
      particle: '244, 114, 182'
    },
    catalina: {
      id: 'catalina',
      name: 'Catalina',
      preview: 'linear-gradient(135deg, #04111c 0%, #0b3c5d 45%, #1d7088 78%, #0f2547 100%)',
      c0: [0.016, 0.067, 0.110],
      c1: [0.043, 0.235, 0.365],
      c2: [0.114, 0.439, 0.533],
      c3: [0.059, 0.145, 0.278],
      glow: [0.24, 0.76, 0.88],
      particle: '56, 189, 248'
    },
    mojave: {
      id: 'mojave',
      name: 'Mojave Dusk',
      preview: 'linear-gradient(135deg, #120b1a 0%, #3d214f 45%, #7c3aed 78%, #1e293b 100%)',
      c0: [0.071, 0.043, 0.102],
      c1: [0.239, 0.129, 0.310],
      c2: [0.486, 0.227, 0.929],
      c3: [0.118, 0.161, 0.231],
      glow: [0.68, 0.45, 0.98],
      particle: '192, 132, 252'
    },
    aurora: {
      id: 'aurora',
      name: 'Northern Aurora',
      preview: 'linear-gradient(135deg, #031214 0%, #064e3b 45%, #10b981 78%, #0f172a 100%)',
      c0: [0.012, 0.071, 0.078],
      c1: [0.024, 0.306, 0.231],
      c2: [0.063, 0.725, 0.506],
      c3: [0.059, 0.090, 0.165],
      glow: [0.20, 0.92, 0.68],
      particle: '110, 231, 183'
    }
  };

  let activeWallpaperId = localStorage.getItem('mac_wallpaper') || 'sequoia';
  if (!WALLPAPERS[activeWallpaperId]) activeWallpaperId = 'sequoia';
  let particlesEnabled = localStorage.getItem('mac_particles') !== '0';
  let wallpaperIntensity = parseFloat(localStorage.getItem('mac_wp_intensity') || '1');
  if (!Number.isFinite(wallpaperIntensity)) wallpaperIntensity = 1;

  const currentColors = {
    c0: [...WALLPAPERS[activeWallpaperId].c0],
    c1: [...WALLPAPERS[activeWallpaperId].c1],
    c2: [...WALLPAPERS[activeWallpaperId].c2],
    c3: [...WALLPAPERS[activeWallpaperId].c3],
    glow: [...WALLPAPERS[activeWallpaperId].glow]
  };

  window.MAC_WALLPAPERS = Object.values(WALLPAPERS);
  window.getActiveMacWallpaper = () => activeWallpaperId;
  window.setMacWallpaper = function (id) {
    if (!WALLPAPERS[id]) return;
    activeWallpaperId = id;
    localStorage.setItem('mac_wallpaper', id);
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

        float t = u_time * 0.16 + u_scroll * 0.00018;
        vec2 p = st * 1.45 + warp + normalize(st - rPos + 0.0001) * ripplePush * 0.08;

        float q = fbm(p + vec2(t * 0.6, -t * 0.4));
        float r = fbm(p + 1.35 * q + vec2(1.7, 9.2) - vec2(t * 0.35, t * 0.5));
        float ribbon = smoothstep(0.20, 0.88, fbm(p + r));

        vec3 col = mix(u_c0, u_c1, ribbon * 0.88);
        col = mix(col, u_c3, smoothstep(0.35, 0.9, q) * 0.68);
        col += u_c2 * smoothstep(0.55, 0.95, r) * 0.50;
        col += u_glow * mField * 0.34;
        col += u_glow * ripplePush * 0.44;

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
      if (visible && (now - lastFrame >= 30)) {
        lastFrame = now;
        clockTime = ((now - start) * 0.001) * (prefersReducedMotion ? 0.3 : 1.0);
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;
        scrollY += (targetScrollY - scrollY) * 0.08;

        const targetWp = WALLPAPERS[activeWallpaperId] || WALLPAPERS.sequoia;
        lerpVec3(currentColors.c0, targetWp.c0, 0.05);
        lerpVec3(currentColors.c1, targetWp.c1, 0.05);
        lerpVec3(currentColors.c2, targetWp.c2, 0.05);
        lerpVec3(currentColors.c3, targetWp.c3, 0.05);
        lerpVec3(currentColors.glow, targetWp.glow, 0.05);

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uMouse, pointer.x, pointer.y);
        gl.uniform2f(uRipPos, pointer.rippleX, pointer.rippleY);
        gl.uniform1f(uRipAge, clockTime - pointer.rippleTime);
        gl.uniform1f(uTime, clockTime);
        gl.uniform1f(uScroll, scrollY);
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
      } else if (!particlesEnabled) {
        ctx.clearRect(0, 0, width, height);
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  function startBackground() {
    initInteractiveAurora();
    initInteractiveParticles();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startBackground);
  } else {
    startBackground();
  }
})();
