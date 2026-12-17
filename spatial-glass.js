/**
 * Proper macOS Spatial System (Sonoma / Sequoia / Tahoe Style)
 * - macOS Top Menu Bar + Control Center (Icon Styles: Normal / Dark / Liquid + 5 Wallpapers)
 * - macOS Window Chrome traffic-light titlebars for Project & Section windows
 * - Cmd+K / Ctrl+K Spotlight Command Palette
 * - Live Jaipur IST status clock & specular sheen tracking
 */
(function () {
  'use strict';

  const WALLPAPER_SWATCHES = [
    { id: 'sequoia', name: 'Sequoia', preview: 'linear-gradient(135deg, #070d18 0%, #0f2948 55%, #164863 100%)' },
    { id: 'moonlight', name: 'Moonlight', preview: 'radial-gradient(circle at 72% 28%, #f8fafc 0%, #cbd5e1 14%, #1e293b 42%, #050811 100%)' },
    { id: 'lunareclipse', name: 'Lunar Dusk', preview: 'radial-gradient(circle at 72% 28%, #fde68a 0%, #f59e0b 15%, #3b1938 44%, #09060e 100%)' },
    { id: 'sonoma', name: 'Sonoma', preview: 'linear-gradient(135deg, #100816 0%, #3d1838 52%, #6d314d 100%)' },
    { id: 'ventura', name: 'Ventura', preview: 'linear-gradient(135deg, #070917 0%, #1b2254 55%, #37306b 100%)' },
    { id: 'monterey', name: 'Monterey', preview: 'linear-gradient(135deg, #041014 0%, #0b363a 55%, #145359 100%)' },
    { id: 'obsidian', name: 'Obsidian', preview: 'linear-gradient(135deg, #050608 0%, #11151e 55%, #1e2432 100%)' },
    { id: 'tahoe', name: 'Tahoe', preview: 'linear-gradient(135deg, #061221 0%, #0d3254 55%, #1b587a 100%)' },
    { id: 'mojave', name: 'Mojave', preview: 'radial-gradient(circle at 26% 30%, #e2e8f0 0%, #475569 16%, #1e1b36 46%, #090812 100%)' },
    { id: 'aurora', name: 'Mist', preview: 'linear-gradient(135deg, #03100f 0%, #09332b 55%, #115247 100%)' },
    { id: 'monterey_art', name: 'Waves', preview: 'linear-gradient(135deg, #19082b 0%, #7c3aed 55%, #db2777 100%)' },
    { id: 'bigsur_art', name: 'Big Sur', preview: 'linear-gradient(135deg, #4c1d95 0%, #f43f5e 55%, #fb923c 100%)' },
    { id: 'nightpeaks', name: 'Peaks', preview: 'linear-gradient(180deg, #040814 0%, #0f2342 58%, #060d1c 100%)' },
    { id: 'desertmoon', name: 'Dunes', preview: 'linear-gradient(180deg, #090714 0%, #28183b 55%, #170b1a 100%)' }
  ];

  // ── 1. LIVE JAIPUR IST & MACOS MENU BAR CLOCK ───────────────────────────────
  function updateClocks() {
    const heroClock = document.getElementById('jaipurLiveTime');
    const menuClock = document.getElementById('macMenuBarClockText') || document.getElementById('macMenuBarClock');
    const lockTime = document.getElementById('macLockTime');
    const lockDate = document.getElementById('macLockDate');
    const now = new Date();

    if (heroClock) {
      try {
        const timeStr = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);
        heroClock.textContent = `Jaipur, IN · ${timeStr}`;
      } catch (_) {
        heroClock.textContent = 'Jaipur, IN';
      }
    }

    if (menuClock) {
      try {
        const datePart = new Intl.DateTimeFormat('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric'
        }).format(now).replace(',', '');
        const timePart = new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);
        menuClock.textContent = window.innerWidth <= 520 ? timePart : `${datePart}  ${timePart}`;
      } catch (_) {
        menuClock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    }

    if (lockTime) {
      try {
        lockTime.textContent = new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: false
        }).format(now);
      } catch (_) {
        lockTime.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      }
    }

    if (lockDate) {
      try {
        lockDate.textContent = new Intl.DateTimeFormat('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric'
        }).format(now);
      } catch (_) {
        lockDate.textContent = now.toDateString();
      }
    }
  }
  updateClocks();
  setInterval(updateClocks, 15000);

  // ── 2. MACOS TOP MENU BAR ───────────────────────────────────────────────────
  function injectMacMenuBar() {
    if (document.getElementById('macMenuBar')) return;
    const bar = document.createElement('header');
    bar.id = 'macMenuBar';
    bar.className = 'mac-menubar';
    bar.innerHTML = `
      <div class="mac-menubar-left">
        <button type="button" class="mac-menubar-brand" id="macAppleMenuBtn" aria-haspopup="true" aria-expanded="false" title="Apple Menu">
          <i class="fa-brands fa-apple" aria-hidden="true"></i>
          <span>Pavan.dev</span>
        </button>
        <nav class="mac-menubar-links" aria-label="macOS Menu Bar">
          <a href="#home" data-mac-jump="#home" data-fallback="index.html">Home</a>
          <a href="#about" data-mac-jump="#about" data-fallback="about.html">About</a>
          <a href="#projects" data-mac-jump="#projects" data-fallback="projects.html">Projects</a>
          <a href="#skills" data-mac-jump="#skills" data-fallback="skills.html">Skills</a>
          <a href="#experience" data-mac-jump="#experience" data-fallback="experience.html">Experience</a>
          <a href="#contact" data-mac-jump="#contact" data-fallback="contact.html">Contact</a>
        </nav>
      </div>
      <div class="mac-menubar-right">
        <button type="button" class="mac-menubar-focus-pill" id="macMenuFocusBtn" title="Focus & Availability" aria-label="Focus Mode">
          <i class="fa-solid fa-circle-dot" aria-hidden="true"></i>
          <span id="macFocusLabel">Open to SDE</span>
        </button>
        <button type="button" class="mac-menubar-icon" id="macMenuMusicBtn" title="Now Playing" aria-label="Now Playing">
          <span class="mac-music-bars playing" id="macMenuMusicBars" aria-hidden="true"><span></span><span></span><span></span></span>
        </button>
        <button type="button" class="mac-menubar-icon" id="macMenuStatusBtn" title="Wi‑Fi & Battery Status" aria-label="System Status">
          <i class="fa-solid fa-wifi"></i>
        </button>
        <button type="button" class="mac-menubar-icon mac-menubar-siri" id="macMenuSiriBtn" title="Ask Siri (Pavan AI)" aria-label="Open Siri Assistant">
          <span class="siri-orb siri-orb-sm" aria-hidden="true">
            <span class="siri-orb-layer siri-l1"></span>
            <span class="siri-orb-layer siri-l2"></span>
            <span class="siri-orb-core"></span>
          </span>
        </button>
        <button type="button" class="mac-menubar-icon" id="macMenuLaunchpadBtn" title="Launchpad — All Apps" aria-label="Open Launchpad">
          <i class="fa-solid fa-grip"></i>
        </button>
        <button type="button" class="mac-menubar-icon" id="macMenuSpotlightBtn" title="Spotlight Search (⌘K)" aria-label="Spotlight Search">
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>
        <button type="button" class="mac-menubar-icon" id="macMenuTermBtn" title="Terminal (⌘J)" aria-label="Open Terminal">
          <i class="fa-solid fa-terminal"></i>
        </button>
        <button type="button" class="mac-menubar-icon" id="macMenuControlBtn" title="Control Center — Icons & Wallpapers" aria-label="Open Control Center">
          <i class="fa-solid fa-sliders"></i>
        </button>
        <button type="button" class="mac-menubar-clock" id="macMenuBarClock" title="Notification Center" aria-label="Open Notification Center">
          <span id="macMenuBarClockText"></span>
          <span class="mac-notif-dot" aria-hidden="true"></span>
        </button>
      </div>
    `;
    document.body.prepend(bar);
    updateClocks();

    bar.querySelectorAll('[data-mac-jump]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const hash = link.getAttribute('data-mac-jump');
        const fallback = link.getAttribute('data-fallback');
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          scrollToSection(hash, fallback);
        } else if (fallback) {
          e.preventDefault();
          window.location.href = fallback;
        }
      });
    });

    const siriBtn = document.getElementById('macMenuSiriBtn');
    if (siriBtn) {
      siriBtn.addEventListener('click', (e) => {
        if (typeof window.toggleAIChatWindow === 'function') {
          window.toggleAIChatWindow(e);
        }
      });
    }

    const lpBtn = document.getElementById('macMenuLaunchpadBtn');
    if (lpBtn) lpBtn.addEventListener('click', () => { if (typeof window.openMacLaunchpad === 'function') window.openMacLaunchpad(); });

    const spotBtn = document.getElementById('macMenuSpotlightBtn');
    if (spotBtn) spotBtn.addEventListener('click', () => { if (window.openSpatialPalette) window.openSpatialPalette(); });

    const termBtn = document.getElementById('macMenuTermBtn');
    if (termBtn) termBtn.addEventListener('click', () => { if (typeof window.openTerminal === 'function') window.openTerminal(termBtn); });

    const ccBtn = document.getElementById('macMenuControlBtn');
    if (ccBtn) {
      ccBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleControlCenter();
      });
    }

    // Active Menu Bar indicator (both subpages & index scroll sections)
    const menuLinks = Array.from(bar.querySelectorAll('.mac-menubar-links a'));
    const path = (window.location.pathname || '').split('/').pop() || 'index.html';
    const setMenuActive = (key) => {
      menuLinks.forEach((lnk) => {
        const href = lnk.getAttribute('href') || '';
        const fb = lnk.getAttribute('data-fallback') || '';
        lnk.classList.toggle('mac-nav-active', href === `#${key}` || fb === key);
      });
    };

    if (path !== 'index.html' && path !== '') {
      setMenuActive(path);
    } else {
      const sections = ['home', 'about', 'projects', 'skills', 'experience', 'contact']
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      if (sections.length && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setMenuActive(entry.target.id);
          });
        }, { rootMargin: '-32% 0px -55% 0px', threshold: 0 });
        sections.forEach((sec) => obs.observe(sec));
      } else {
        setMenuActive('home');
      }
    }
  }

  // ── 3. CENTERED MACOS COMMAND CENTER & WALLPAPER STUDIO ─────────────────────
  function injectControlCenter() {
    if (document.getElementById('macControlCenter')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'macControlBackdrop';
    backdrop.className = 'mac-control-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const panel = document.createElement('aside');
    panel.id = 'macControlCenter';
    panel.className = 'mac-control-center';
    panel.setAttribute('aria-hidden', 'true');
    panel.setAttribute('data-lenis-prevent', '');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'macOS Command Center & Wallpaper Studio');
    panel.innerHTML = `
      <div class="cc-iphone-bar">
        <span class="cc-iphone-pill"><i class="fa-brands fa-apple"></i> Control Center</span>
        <button type="button" class="cc-iphone-power" id="ccMobileCloseBtn" aria-label="Close Control Center">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="cc-ios-top-row">
        <div class="cc-tile cc-conn-tile" aria-label="Quick Apps">
          <button type="button" class="cc-circle-app cc-app-siri" data-cc-cmd="siri" title="Ask Siri">
            <span class="siri-orb siri-orb-md" aria-hidden="true">
              <span class="siri-orb-layer siri-l1"></span>
              <span class="siri-orb-layer siri-l2"></span>
              <span class="siri-orb-core"></span>
            </span>
            <span>Siri</span>
          </button>
          <button type="button" class="cc-circle-app cc-app-term" data-cc-cmd="terminal" title="Terminal (⌘J)">
            <span class="cc-circle-ic"><i class="fa-solid fa-terminal"></i></span>
            <span>Terminal</span>
          </button>
          <button type="button" class="cc-circle-app cc-app-spot" data-cc-cmd="spotlight" title="Spotlight (⌘K)">
            <span class="cc-circle-ic"><i class="fa-solid fa-magnifying-glass"></i></span>
            <span>Search</span>
          </button>
          <button type="button" class="cc-circle-app cc-app-about" data-cc-cmd="about" title="About Portfolio">
            <span class="cc-circle-ic"><i class="fa-brands fa-apple"></i></span>
            <span>Specs</span>
          </button>
        </div>

        <div class="cc-right-col">
          <div class="cc-tile cc-appearance-tile">
            <div class="cc-mini-label">Icon Style</div>
            <div class="cc-style-grid">
              <button type="button" class="cc-style-card" data-cc-style="normal" title="Default Icons">
                <span class="cc-preview-tile preview-normal"><i class="fa-solid fa-compass"></i></span>
                <span class="cc-style-name">Default</span>
              </button>
              <button type="button" class="cc-style-card" data-cc-style="dark" title="Dark Icons">
                <span class="cc-preview-tile preview-dark"><i class="fa-solid fa-compass"></i></span>
                <span class="cc-style-name">Dark</span>
              </button>
              <button type="button" class="cc-style-card" data-cc-style="liquid" title="Liquid Glass">
                <span class="cc-preview-tile preview-liquid"><i class="fa-solid fa-compass"></i></span>
                <span class="cc-style-name">Liquid</span>
              </button>
            </div>
          </div>

          <button type="button" class="cc-tile cc-particles-tile" id="ccParticlesToggle" aria-pressed="true">
            <span class="cc-bento-icon ic-purple"><i class="fa-solid fa-sparkles"></i></span>
            <span class="cc-bento-copy">
              <strong>Particles</strong>
              <small id="ccParticlesLabel">Interactive · On</small>
            </span>
          </button>
        </div>
      </div>

      <div class="cc-tile cc-brightness-tile" id="ccBrightnessTile" style="--cc-fill: 74%;">
        <div class="cc-brightness-fill" aria-hidden="true"></div>
        <div class="cc-brightness-content">
          <i class="fa-solid fa-sun"></i>
          <span>Aurora Glow</span>
          <strong id="ccIntensityVal">100%</strong>
        </div>
        <input type="range" id="ccIntensityRange" class="cc-brightness-input" min="45" max="140" value="100" aria-label="Aurora Brightness">
      </div>

      <div class="cc-tile cc-wallpaper-tile">
        <div class="cc-wp-head">
          <div class="cc-mini-label">Wallpaper</div>
          <div class="cc-wp-head-actions">
            <span class="cc-wp-active-label" id="ccActiveWallpaperName">Sequoia</span>
            <button type="button" class="cc-wp-nav-btn" id="ccWpPrevBtn" title="Slide Left" aria-label="Slide wallpapers left">
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button type="button" class="cc-wp-nav-btn" id="ccWpNextBtn" title="Slide Right" aria-label="Slide wallpapers right">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
            <button type="button" class="cc-wp-upload-btn" id="ccWpUploadBtn" title="Upload your own wallpaper image">
              <i class="fa-solid fa-plus"></i> Upload
            </button>
            <input type="file" id="ccWpFileInput" accept="image/*" hidden>
          </div>
        </div>
        <div class="cc-wallpaper-grid" id="ccWallpaperGrid" data-lenis-prevent>
          ${WALLPAPER_SWATCHES.map((w) => `
            <button type="button" class="cc-wp-btn" data-cc-wp="${w.id}" title="${w.name} Wallpaper">
              <span class="cc-wp-swatch" style="background: ${w.preview};">
                <span class="cc-wp-mini-bar"></span>
                <span class="cc-wp-mini-dock"></span>
              </span>
              <span class="cc-wp-name">${w.name}</span>
            </button>
          `).join('')}
          <button type="button" class="cc-wp-btn cc-wp-custom-btn" id="ccWpCustomBtn" data-cc-wp="custom" title="Your Uploaded Wallpaper" style="display:none;">
            <span class="cc-wp-swatch" id="ccWpCustomSwatch">
              <span class="cc-wp-mini-bar"></span>
              <span class="cc-wp-mini-dock"></span>
            </span>
            <span class="cc-wp-name">Custom</span>
          </button>
        </div>
      </div>

      <button type="button" class="cc-float-close" id="ccCloseDot" aria-label="Close Control Center">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <button type="button" class="cc-iphone-homebar" id="ccIphoneHomeBar" aria-label="Swipe up to close">
        <span></span>
      </button>
    `;

    backdrop.appendChild(panel);
    document.body.appendChild(backdrop);

    function syncActiveStates() {
      const activeStyle = (typeof window.getMacIconStyle === 'function')
        ? window.getMacIconStyle()
        : (localStorage.getItem('mac_icon_style') || 'normal');
      const activeWp = (typeof window.getActiveMacWallpaper === 'function')
        ? window.getActiveMacWallpaper()
        : (localStorage.getItem('mac_wallpaper') || 'sequoia');
      const particlesOn = (typeof window.getMacParticlesEnabled === 'function')
        ? window.getMacParticlesEnabled()
        : (localStorage.getItem('mac_particles') !== '0');
      const intensity = (typeof window.getMacWallpaperIntensity === 'function')
        ? window.getMacWallpaperIntensity()
        : parseFloat(localStorage.getItem('mac_wp_intensity') || '1');

      panel.querySelectorAll('[data-cc-style]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-cc-style') === activeStyle);
      });
      panel.querySelectorAll('[data-cc-wp]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-cc-wp') === activeWp);
      });

      const customBtn = document.getElementById('ccWpCustomBtn');
      const customSwatch = document.getElementById('ccWpCustomSwatch');
      const customUrl = (typeof window.getCustomMacWallpaper === 'function') ? window.getCustomMacWallpaper() : '';
      if (customBtn && customSwatch) {
        if (customUrl) {
          customBtn.style.display = 'flex';
          customSwatch.style.background = `url("${customUrl}") center/cover no-repeat`;
        } else {
          customBtn.style.display = 'none';
        }
      }

      const wpObj = WALLPAPER_SWATCHES.find((w) => w.id === activeWp);
      const wpLabel = document.getElementById('ccActiveWallpaperName');
      if (wpLabel) {
        wpLabel.textContent = activeWp === 'custom' ? 'Custom Photo' : (wpObj ? wpObj.name : 'Sequoia');
      }

      const rangeEl = document.getElementById('ccIntensityRange');
      const valEl = document.getElementById('ccIntensityVal');
      const brightTile = document.getElementById('ccBrightnessTile');
      const pct = Math.round((Number.isFinite(intensity) ? intensity : 1) * 100);
      if (rangeEl) rangeEl.value = String(pct);
      if (valEl) valEl.textContent = `${pct}%`;
      if (brightTile) {
        const fillPct = Math.max(8, Math.min(100, ((pct - 45) / (140 - 45)) * 100));
        brightTile.style.setProperty('--cc-fill', `${fillPct.toFixed(1)}%`);
      }

      const ptBtn = document.getElementById('ccParticlesToggle');
      const ptLabel = document.getElementById('ccParticlesLabel');
      if (ptBtn) {
        ptBtn.classList.toggle('active', particlesOn);
        ptBtn.setAttribute('aria-pressed', particlesOn ? 'true' : 'false');
      }
      if (ptLabel) ptLabel.textContent = particlesOn ? 'Interactive · On' : 'Paused · Off';
    }

    panel.querySelectorAll('[data-cc-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const style = btn.getAttribute('data-cc-style');
        if (typeof window.setMacIconStyle === 'function') window.setMacIconStyle(style);
        syncActiveStates();
      });
    });

    panel.querySelectorAll('[data-cc-wp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wp = btn.getAttribute('data-cc-wp');
        if (typeof window.setMacWallpaper === 'function') window.setMacWallpaper(wp);
        syncActiveStates();
      });
    });

    const uploadBtn = document.getElementById('ccWpUploadBtn');
    const fileInput = document.getElementById('ccWpFileInput');
    if (uploadBtn && fileInput) {
      uploadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
      });
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxDim = 1920;
            const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.width * scale));
            canvas.height = Math.max(1, Math.round(img.height * scale));
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              const compressed = canvas.toDataURL('image/jpeg', 0.86);
              if (typeof window.setCustomMacWallpaper === 'function') {
                window.setCustomMacWallpaper(compressed);
              }
              syncActiveStates();
            }
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
        fileInput.value = '';
      });
    }

    const intensitySlider = document.getElementById('ccIntensityRange');
    if (intensitySlider) {
      intensitySlider.addEventListener('input', () => {
        const val = parseFloat(intensitySlider.value) / 100;
        if (typeof window.setMacWallpaperIntensity === 'function') window.setMacWallpaperIntensity(val);
        syncActiveStates();
      });
    }

    const particlesToggle = document.getElementById('ccParticlesToggle');
    if (particlesToggle) {
      particlesToggle.addEventListener('click', () => {
        const next = !(typeof window.getMacParticlesEnabled === 'function' ? window.getMacParticlesEnabled() : true);
        if (typeof window.setMacParticlesEnabled === 'function') window.setMacParticlesEnabled(next);
        syncActiveStates();
      });
    }

    panel.querySelectorAll('[data-cc-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-cc-cmd');
        closeControlCenter();
        if (cmd === 'siri' && typeof window.toggleAIChatWindow === 'function') window.toggleAIChatWindow();
        if (cmd === 'terminal' && typeof window.openTerminal === 'function') window.openTerminal();
        if (cmd === 'spotlight' && typeof window.openSpatialPalette === 'function') window.openSpatialPalette();
        if (cmd === 'about' && typeof window.openMacAboutDialog === 'function') window.openMacAboutDialog();
      });
    });

    const closeDot = document.getElementById('ccCloseDot');
    if (closeDot) closeDot.addEventListener('click', () => closeControlCenter());

    const mobileCloseBtn = document.getElementById('ccMobileCloseBtn');
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', () => closeControlCenter());

    const homeBarBtn = document.getElementById('ccIphoneHomeBar');
    if (homeBarBtn) homeBarBtn.addEventListener('click', () => closeControlCenter());

    const wpGrid = document.getElementById('ccWallpaperGrid');
    const wpPrevBtn = document.getElementById('ccWpPrevBtn');
    const wpNextBtn = document.getElementById('ccWpNextBtn');
    if (wpGrid) {
      wpGrid.addEventListener('wheel', (e) => {
        if (wpGrid.scrollWidth <= wpGrid.clientWidth) return;
        e.preventDefault();
        e.stopPropagation();
        const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        wpGrid.scrollLeft += delta;
      }, { passive: false });

      let isDraggingWp = false;
      let wpDragMoved = false;
      let wpStartX = 0;
      let wpStartScroll = 0;

      wpGrid.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        isDraggingWp = true;
        wpDragMoved = false;
        wpStartX = e.clientX;
        wpStartScroll = wpGrid.scrollLeft;
        wpGrid.classList.add('is-dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDraggingWp) return;
        const dx = e.clientX - wpStartX;
        if (Math.abs(dx) > 5) wpDragMoved = true;
        wpGrid.scrollLeft = wpStartScroll - dx;
      });

      const endWpDrag = () => {
        if (!isDraggingWp) return;
        isDraggingWp = false;
        wpGrid.classList.remove('is-dragging');
        if (wpDragMoved) {
          setTimeout(() => { wpDragMoved = false; }, 60);
        }
      };
      window.addEventListener('pointerup', endWpDrag);
      window.addEventListener('pointercancel', endWpDrag);

      wpGrid.addEventListener('click', (e) => {
        if (wpDragMoved) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      if (wpPrevBtn) {
        wpPrevBtn.addEventListener('click', () => {
          wpGrid.scrollBy({ left: -Math.max(180, wpGrid.clientWidth * 0.78), behavior: 'smooth' });
        });
      }
      if (wpNextBtn) {
        wpNextBtn.addEventListener('click', () => {
          wpGrid.scrollBy({ left: Math.max(180, wpGrid.clientWidth * 0.78), behavior: 'smooth' });
        });
      }
    }

    let touchStartY = 0;
    panel.addEventListener('touchstart', (e) => {
      if (e.target && e.target.closest && e.target.closest('.cc-wallpaper-grid')) {
        touchStartY = 0;
        return;
      }
      if (e.touches && e.touches[0]) touchStartY = e.touches[0].clientY;
    }, { passive: true });
    panel.addEventListener('touchend', (e) => {
      if (!touchStartY || !e.changedTouches || !e.changedTouches[0]) return;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartY = 0;
      if (dy < -55) closeControlCenter();
    }, { passive: true });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeControlCenter();
    });

    let dockBtn = document.getElementById('controlCenterDockBtn');
    if (!dockBtn) {
      const dockList = document.querySelector('.desktop-navbar .nav-links-pill');
      const legacyThemeBtn = document.getElementById('themeToggleDesktop');
      if (dockList) {
        dockBtn = document.createElement('button');
        dockBtn.type = 'button';
        dockBtn.id = 'controlCenterDockBtn';
        dockBtn.className = 'nav-theme-circle-btn';
        dockBtn.setAttribute('data-tooltip', 'System Settings');
        dockBtn.setAttribute('aria-label', 'Open Control Center');
        dockBtn.innerHTML = `
          <svg class="apple-app-svg" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
            <defs>
              <linearGradient id="icSetBgSub" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9CA3AF"/><stop offset="100%" stop-color="#4B5563"/></linearGradient>
            </defs>
            <rect class="ic-tile-base" x="0" y="0" width="48" height="48" rx="12" fill="url(#icSetBgSub)"/>
            <circle cx="24" cy="24" r="13.5" fill="#1F2937" stroke="#E5E7EB" stroke-width="2.2"/>
            <circle cx="24" cy="24" r="5.2" fill="#9CA3AF" stroke="#F9FAFB" stroke-width="1.8"/>
            <path d="M24 8.5V12.5M24 35.5V39.5M8.5 24H12.5M35.5 24H39.5M13.1 13.1L15.9 15.9M32.1 32.1L34.9 34.9M34.9 13.1L32.1 15.9M15.9 32.1L13.1 34.9" stroke="#F3F4F6" stroke-width="2.6" stroke-linecap="round"/>
          </svg>
        `;
        if (legacyThemeBtn && legacyThemeBtn.parentElement === dockList) {
          dockList.replaceChild(dockBtn, legacyThemeBtn);
        } else {
          dockList.appendChild(dockBtn);
        }
      }
    }
    if (dockBtn) {
      dockBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleControlCenter();
      });
    }

    // Dismiss Control Center cleanly when clicking outside on the live desktop
    document.addEventListener('click', (e) => {
      if (!panel.classList.contains('open')) return;
      if (
        e.target.closest('#macControlCenter') ||
        e.target.closest('#macMenuControlBtn') ||
        e.target.closest('#controlCenterDockBtn') ||
        e.target.closest('[data-apple-act]')
      ) return;
      closeControlCenter();
    });

    window.addEventListener('mac:iconstylechange', syncActiveStates);
    window.addEventListener('mac:wallpaperchange', syncActiveStates);
    window.addEventListener('mac:visualchange', syncActiveStates);
    syncActiveStates();
  }

  function toggleControlCenter(forceOpen) {
    const backdrop = document.getElementById('macControlBackdrop');
    const panel = document.getElementById('macControlCenter');
    if (!panel || !backdrop) return;
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('open');
    backdrop.classList.toggle('open', isOpen);
    panel.classList.toggle('open', isOpen);
    backdrop.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    panel.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    if (typeof window.closeMacMenus === 'function') window.closeMacMenus();
  }

  function closeControlCenter() {
    toggleControlCenter(false);
  }

  window.toggleControlCenter = toggleControlCenter;
  window.closeControlCenter = closeControlCenter;

  // ── 4. MACOS WINDOW TITLEBARS ON PROJECT & SECTION CARDS ───────────────────
  function enhanceMacWindows() {
    document.querySelectorAll('.stack-project-card').forEach((card, idx) => {
      if (card.querySelector('.mac-window-titlebar')) return;
      const titleText = card.querySelector('h3')?.textContent?.trim() || `Project ${idx + 1}`;
      const slug = titleText.replace(/\s+/g, '_');
      const bar = document.createElement('div');
      bar.className = 'mac-window-titlebar mac-card-titlebar';
      bar.innerHTML = `
        <div class="mac-window-dots">
          <span class="mac-dot dot-close"></span>
          <span class="mac-dot dot-min"></span>
          <span class="mac-dot dot-max"></span>
        </div>
        <div class="mac-window-title"><i class="fa-regular fa-window-maximize"></i> ${slug}.app</div>
        <div class="mac-window-meta">Case Study 0${idx + 1}</div>
      `;
      card.prepend(bar);
    });

    const windowCards = [
      { sel: '.category-card[data-category="frontend"]', title: 'Frontend_Stack.tsx', meta: 'UI Layer' },
      { sel: '.category-card[data-category="backend"]', title: 'Backend_Runtime.js', meta: 'API & DB' },
      { sel: '.category-card[data-category="tools"]', title: 'Dev_Toolchain.sh', meta: 'Workflow' },
      { sel: '.recruiter-card', title: 'Quick_Connect.app', meta: 'Calendly & vCard' },
      { sel: '#contactForm', title: 'New_Message.mail', meta: 'Direct Inbox' }
    ];

    windowCards.forEach(({ sel, title, meta }) => {
      const el = document.querySelector(sel);
      if (!el || el.querySelector('.mac-window-titlebar')) return;
      const bar = document.createElement('div');
      bar.className = 'mac-window-titlebar mac-card-titlebar';
      bar.innerHTML = `
        <div class="mac-window-dots">
          <span class="mac-dot dot-close"></span>
          <span class="mac-dot dot-min"></span>
          <span class="mac-dot dot-max"></span>
        </div>
        <div class="mac-window-title">${title}</div>
        <div class="mac-window-meta">${meta}</div>
      `;
      el.prepend(bar);
    });

    initMacTrafficLights();
  }

  function initMacTrafficLights() {
    let zoomScrim = document.getElementById('macWinZoomScrim');
    if (!zoomScrim) {
      zoomScrim = document.createElement('div');
      zoomScrim.id = 'macWinZoomScrim';
      zoomScrim.className = 'mac-zoom-scrim';
      document.body.appendChild(zoomScrim);
    }

    const clearZoomed = () => {
      document.querySelectorAll('.mac-win-zoomed').forEach((w) => w.classList.remove('mac-win-zoomed'));
      zoomScrim.classList.remove('open');
    };
    zoomScrim.addEventListener('click', clearZoomed);

    document.querySelectorAll('.mac-window-titlebar').forEach((bar) => {
      if (bar.dataset.dotsBound === '1') return;
      bar.dataset.dotsBound = '1';
      const win = bar.closest('.stack-project-card, .mac-window-card, .category-card, .recruiter-card, #contactForm, .exp-mac-window, .edu-mac-window, .mac-terminal-card');
      if (!win) return;

      const dotClose = bar.querySelector('.dot-close');
      const dotMin = bar.querySelector('.dot-min');
      const dotMax = bar.querySelector('.dot-max');

      if (dotMin) {
        dotMin.setAttribute('title', 'Minimize / Collapse');
        dotMin.addEventListener('click', (e) => {
          e.stopPropagation();
          if (win.classList.contains('mac-win-zoomed')) clearZoomed();
          win.classList.toggle('mac-win-minimized');
        });
      }

      if (dotMax) {
        dotMax.setAttribute('title', 'Zoom Focus');
        dotMax.addEventListener('click', (e) => {
          e.stopPropagation();
          const willZoom = !win.classList.contains('mac-win-zoomed');
          clearZoomed();
          win.classList.remove('mac-win-minimized');
          if (willZoom) {
            win.classList.add('mac-win-zoomed');
            zoomScrim.classList.add('open');
          }
        });
      }

      if (dotClose) {
        dotClose.setAttribute('title', 'Close Window');
        dotClose.addEventListener('click', (e) => {
          e.stopPropagation();
          if (win.classList.contains('mac-win-zoomed')) clearZoomed();
          if (win.dataset.closed === '1') return;
          win.dataset.closed = '1';
          win.classList.add('mac-win-closing');
          const title = bar.querySelector('.mac-window-title')?.textContent?.trim() || 'Window';
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'mac-reopen-pill';
          pill.innerHTML = `<i class="fa-regular fa-window-restore"></i> Reopen ${title}`;
          win.parentNode.insertBefore(pill, win.nextSibling);
          pill.addEventListener('click', () => {
            pill.remove();
            win.dataset.closed = '0';
            win.classList.remove('mac-win-closing');
          });
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && zoomScrim.classList.contains('open')) clearZoomed();
    });
  }

  // ── 9B. APPLE MENU (), ABOUT THIS PORTFOLIO & DESKTOP CONTEXT MENU ───────
  function initAppleAndDesktopMenus() {
    // 1. Apple Menu Dropdown
    let appleMenu = document.getElementById('macAppleMenu');
    if (!appleMenu) {
      appleMenu = document.createElement('div');
      appleMenu.id = 'macAppleMenu';
      appleMenu.className = 'mac-context-menu mac-apple-dropdown';
      appleMenu.setAttribute('aria-hidden', 'true');
      appleMenu.innerHTML = `
        <button type="button" class="mac-ctx-item" data-apple-act="about"><i class="fa-brands fa-apple"></i> About This Portfolio</button>
        <div class="mac-ctx-sep"></div>
        <button type="button" class="mac-ctx-item" data-apple-act="control"><i class="fa-solid fa-sliders"></i> Command Center…</button>
        <button type="button" class="mac-ctx-item" data-apple-act="wallpaper"><i class="fa-regular fa-image"></i> Change Wallpaper…</button>
        <div class="mac-ctx-sep"></div>
        <button type="button" class="mac-ctx-item" data-apple-act="spotlight"><i class="fa-solid fa-magnifying-glass"></i> Spotlight Search <span>⌘K</span></button>
        <button type="button" class="mac-ctx-item" data-apple-act="switcher"><i class="fa-solid fa-layer-group"></i> App Switcher <span>⌥Tab</span></button>
        <button type="button" class="mac-ctx-item" data-apple-act="terminal"><i class="fa-solid fa-terminal"></i> Terminal <span>⌘J</span></button>
        <button type="button" class="mac-ctx-item" data-apple-act="siri"><i class="fa-solid fa-wand-magic-sparkles"></i> Ask Siri</button>
        <div class="mac-ctx-sep"></div>
        <button type="button" class="mac-ctx-item" data-apple-act="resume"><i class="fa-solid fa-file-arrow-down"></i> Download Resume</button>
      `;
      document.body.appendChild(appleMenu);
    }

    // 2. Desktop Right-Click Context Menu
    let deskMenu = document.getElementById('macDesktopMenu');
    if (!deskMenu) {
      deskMenu = document.createElement('div');
      deskMenu.id = 'macDesktopMenu';
      deskMenu.className = 'mac-context-menu';
      deskMenu.setAttribute('aria-hidden', 'true');
      deskMenu.innerHTML = `
        <button type="button" class="mac-ctx-item" data-apple-act="control"><i class="fa-solid fa-sliders"></i> Open Command Center</button>
        <button type="button" class="mac-ctx-item" data-apple-act="wallpaper"><i class="fa-regular fa-image"></i> Wallpaper Studio</button>
        <button type="button" class="mac-ctx-item" data-apple-act="style"><i class="fa-solid fa-icons"></i> Cycle Icon Style</button>
        <div class="mac-ctx-sep"></div>
        <button type="button" class="mac-ctx-item" data-apple-act="siri"><i class="fa-solid fa-wand-magic-sparkles"></i> Ask Siri</button>
        <button type="button" class="mac-ctx-item" data-apple-act="terminal"><i class="fa-solid fa-terminal"></i> New Terminal Window</button>
        <button type="button" class="mac-ctx-item" data-apple-act="top"><i class="fa-solid fa-arrow-up"></i> Clean Up / Top</button>
      `;
      document.body.appendChild(deskMenu);
    }

    // 3. About This Portfolio ("About This Mac" Sequoia Specs Modal)
    let aboutOverlay = document.getElementById('macAboutOverlay');
    if (!aboutOverlay) {
      aboutOverlay = document.createElement('div');
      aboutOverlay.id = 'macAboutOverlay';
      aboutOverlay.className = 'mac-about-overlay';
      aboutOverlay.setAttribute('aria-hidden', 'true');
      aboutOverlay.innerHTML = `
        <div class="mac-about-dialog" role="dialog" aria-label="About Pavan Portfolio">
          <div class="mac-window-titlebar">
            <div class="mac-window-dots">
              <button type="button" class="mac-dot dot-close" id="macAboutCloseBtn" aria-label="Close About"></button>
              <span class="mac-dot dot-min"></span>
              <span class="mac-dot dot-max"></span>
            </div>
            <span class="mac-window-title">About This Portfolio</span>
            <span class="mac-window-meta">PavanOS</span>
          </div>
          <div class="mac-about-body">
            <div class="mac-about-crest"><i class="fa-brands fa-apple"></i></div>
            <h3>Pavan Kumar Gupta</h3>
            <p class="mac-about-os">macOS Sequoia · Spatial Edition 15.4</p>
            <div class="mac-about-specs">
              <div><span>Role</span><strong>Full-Stack &amp; AI Engineer</strong></div>
              <div><span>Stack</span><strong>MERN · Next.js · TypeScript</strong></div>
              <div><span>Location</span><strong>Jaipur, Rajasthan, IN</strong></div>
              <div><span>GitHub</span><strong>@Pavangupta05</strong></div>
            </div>
            <button type="button" class="mac-about-more-btn" id="macAboutMoreBtn">More Info…</button>
          </div>
        </div>
      `;
      document.body.appendChild(aboutOverlay);
      document.getElementById('macAboutCloseBtn').addEventListener('click', () => {
        aboutOverlay.classList.remove('open');
        aboutOverlay.setAttribute('aria-hidden', 'true');
      });
      aboutOverlay.addEventListener('click', (e) => {
        if (e.target === aboutOverlay) {
          aboutOverlay.classList.remove('open');
          aboutOverlay.setAttribute('aria-hidden', 'true');
        }
      });
      document.getElementById('macAboutMoreBtn').addEventListener('click', () => {
        aboutOverlay.classList.remove('open');
        aboutOverlay.setAttribute('aria-hidden', 'true');
        scrollToSection('#about', 'about.html');
      });
    }

    window.openMacAboutDialog = () => {
      closeMacMenus();
      aboutOverlay.classList.add('open');
      aboutOverlay.setAttribute('aria-hidden', 'false');
    };

    function closeMacMenus() {
      appleMenu.classList.remove('open');
      appleMenu.setAttribute('aria-hidden', 'true');
      deskMenu.classList.remove('open');
      deskMenu.setAttribute('aria-hidden', 'true');
      const brand = document.getElementById('macAppleMenuBtn');
      if (brand) brand.setAttribute('aria-expanded', 'false');
    }
    window.closeMacMenus = closeMacMenus;

    const brandBtn = document.getElementById('macAppleMenuBtn');
    if (brandBtn) {
      brandBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !appleMenu.classList.contains('open');
        closeMacMenus();
        if (willOpen) {
          appleMenu.classList.add('open');
          appleMenu.setAttribute('aria-hidden', 'false');
          brandBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }

    function runMenuAction(act) {
      closeMacMenus();
      if (act === 'about') window.openMacAboutDialog();
      if (act === 'control' || act === 'wallpaper') toggleControlCenter(true);
      if (act === 'style' && typeof window.toggleTheme === 'function') window.toggleTheme();
      if (act === 'spotlight' && typeof window.openSpatialPalette === 'function') window.openSpatialPalette();
      if (act === 'switcher' && typeof window.openMacAppSwitcher === 'function') window.openMacAppSwitcher();
      if (act === 'terminal' && typeof window.openTerminal === 'function') window.openTerminal();
      if (act === 'siri' && typeof window.toggleAIChatWindow === 'function') window.toggleAIChatWindow();
      if (act === 'resume') {
        if (typeof window.openMacResumePreview === 'function') window.openMacResumePreview();
        else window.open('https://drive.google.com/file/d/1lHUpTwmB_lh70vVUDstkVhUbc4LURoE6/view?usp=drive_link', '_blank', 'noopener');
      }
      if (act === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    [appleMenu, deskMenu].forEach((menu) => {
      menu.querySelectorAll('[data-apple-act]').forEach((btn) => {
        btn.addEventListener('click', () => runMenuAction(btn.getAttribute('data-apple-act')));
      });
    });

    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('input, textarea, a, button, .mac-window-card, .stack-project-card, .category-card, .recruiter-card, .exp-mac-window, .edu-mac-window, .desktop-navbar, .mac-menubar, .mac-control-center, .siri-sheet, .spatial-cmd-overlay, .terminal-overlay')) {
        return;
      }
      e.preventDefault();
      closeMacMenus();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mw = 230;
      const mh = 240;
      const left = Math.min(Math.max(10, e.clientX), Math.max(10, vw - mw - 10));
      const top = Math.min(Math.max(36, e.clientY), Math.max(36, vh - mh - 14));
      deskMenu.style.left = `${left}px`;
      deskMenu.style.top = `${top}px`;
      deskMenu.classList.add('open');
      deskMenu.setAttribute('aria-hidden', 'false');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#macAppleMenu') && !e.target.closest('#macAppleMenuBtn') && !e.target.closest('#macDesktopMenu')) {
        closeMacMenus();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMacMenus();
        aboutOverlay.classList.remove('open');
        aboutOverlay.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // ── 5. SPATIAL SPECULAR LIGHT TRACKING ─────────────────────────────────────
  const GLASS_SELECTORS = [
    '.stack-project-card',
    '.mac-terminal-card',
    '.mac-window-card',
    '.category-card',
    '.exp-role-card',
    '.stat-card',
    '.touch-item'
  ].join(', ');

  document.addEventListener('pointermove', (e) => {
    const target = e.target.closest(GLASS_SELECTORS);
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    target.style.setProperty('--sx', `${x.toFixed(1)}%`);
    target.style.setProperty('--sy', `${y.toFixed(1)}%`);
  }, { passive: true });

  // ── 6. MACOS SPOTLIGHT COMMAND PALETTE (⌘K / Ctrl+K) ───────────────────────
  const COMMANDS = [
    { group: 'Navigate', icon: 'fa-solid fa-house', title: 'Home', hint: '#home', action: () => scrollToSection('#home', 'index.html') },
    { group: 'Navigate', icon: 'fa-solid fa-user', title: 'About Me', hint: '#about', action: () => scrollToSection('#about', 'about.html') },
    { group: 'Navigate', icon: 'fa-regular fa-folder-open', title: 'Featured Projects', hint: '#projects', action: () => scrollToSection('#projects', 'projects.html') },
    { group: 'Navigate', icon: 'fa-solid fa-code', title: 'Tech Skills & Stack', hint: '#skills', action: () => scrollToSection('#skills', 'skills.html') },
    { group: 'Navigate', icon: 'fa-solid fa-briefcase', title: 'Work Experience', hint: '#experience', action: () => scrollToSection('#experience', 'experience.html') },
    { group: 'Navigate', icon: 'fa-solid fa-envelope', title: 'Contact & Schedule Call', hint: '#contact', action: () => scrollToSection('#contact', 'contact.html') },

    { group: 'Icon & UI Style', icon: 'fa-solid fa-icons', title: 'Icons: Default Colorful macOS', hint: 'Normal', action: () => { if (window.setMacIconStyle) window.setMacIconStyle('normal'); } },
    { group: 'Icon & UI Style', icon: 'fa-solid fa-moon', title: 'Icons: Dark Obsidian Tiles', hint: 'Dark', action: () => { if (window.setMacIconStyle) window.setMacIconStyle('dark'); } },
    { group: 'Icon & UI Style', icon: 'fa-solid fa-droplet', title: 'Icons: Apple Liquid Glass', hint: 'Liquid', action: () => { if (window.setMacIconStyle) window.setMacIconStyle('liquid'); } },

    { group: 'Wallpapers', icon: 'fa-solid fa-image', title: 'Wallpaper: Sequoia Aurora', hint: 'Blue / Teal', action: () => { if (window.setMacWallpaper) window.setMacWallpaper('sequoia'); } },
    { group: 'Wallpapers', icon: 'fa-solid fa-image', title: 'Wallpaper: Sonoma Sunset', hint: 'Rose / Violet', action: () => { if (window.setMacWallpaper) window.setMacWallpaper('sonoma'); } },
    { group: 'Wallpapers', icon: 'fa-solid fa-image', title: 'Wallpaper: Ventura Dusk', hint: 'Cobalt / Indigo', action: () => { if (window.setMacWallpaper) window.setMacWallpaper('ventura'); } },
    { group: 'Wallpapers', icon: 'fa-solid fa-image', title: 'Wallpaper: Monterey Deep', hint: 'Emerald / Ocean', action: () => { if (window.setMacWallpaper) window.setMacWallpaper('monterey'); } },
    { group: 'Wallpapers', icon: 'fa-solid fa-image', title: 'Wallpaper: Obsidian Pro', hint: 'Minimal Slate', action: () => { if (window.setMacWallpaper) window.setMacWallpaper('obsidian'); } },

    { group: 'Applications & Case Studies', icon: 'fa-solid fa-brain', title: 'StarNote AI — Smart Study Platform', hint: 'MERN · Gemini', action: () => openProjectOrScroll('starnote', 'https://starnote-ai.vercel.app') },
    { group: 'Applications & Case Studies', icon: 'fa-solid fa-bolt', title: 'TalkNow Chat — Real-Time Messaging', hint: 'Socket.io · MERN', action: () => openProjectOrScroll('talknow', 'https://chat-app-frontend-kappa-tan.vercel.app') },
    { group: 'Applications & Case Studies', icon: 'fa-solid fa-map-location-dot', title: 'Smart Civic Eye — AI Issue Routing', hint: 'MERN · AI', action: () => openProjectOrScroll('civiceye', '#projects') },
    { group: 'Applications & Case Studies', icon: 'fa-solid fa-paintbrush', title: 'ArtSpace — HTML5 Canvas Studio', hint: 'React · Canvas', action: () => window.open('https://art-space-drawing-app.vercel.app/', '_blank', 'noopener') },
    { group: 'Applications & Case Studies', icon: 'fa-solid fa-cloud-sun', title: 'Weather App — Live Meteorological UI', hint: 'React · API', action: () => window.open('https://weather-app-snowy-sigma-22.vercel.app/', '_blank', 'noopener') },

    { group: 'System Actions', icon: 'fa-solid fa-wand-magic-sparkles', title: 'Ask Siri (Pavan AI)', hint: 'Voice & Chat', action: () => { if (typeof window.toggleAIChatWindow === 'function') window.toggleAIChatWindow(); } },
    { group: 'System Actions', icon: 'fa-solid fa-layer-group', title: 'Open App Switcher HUD', hint: '⌥Tab', action: () => { if (typeof window.openMacAppSwitcher === 'function') window.openMacAppSwitcher(); } },
    { group: 'System Actions', icon: 'fa-solid fa-sliders', title: 'Open Control Center', hint: 'Icons & Wallpapers', action: () => toggleControlCenter() },
    { group: 'System Actions', icon: 'fa-solid fa-terminal', title: 'Open Interactive Terminal', hint: '⌘J', action: () => { if (typeof window.openTerminal === 'function') window.openTerminal(); } },
    { group: 'System Actions', icon: 'fa-regular fa-copy', title: 'Copy Email Address', hint: 'pavangupta150605@gmail.com', action: () => copyText('pavangupta150605@gmail.com', 'Email copied to clipboard!') },
    { group: 'System Actions', icon: 'fa-solid fa-file-arrow-down', title: 'Open Resume / CV', hint: 'Preview', action: () => { if (typeof window.openMacResumePreview === 'function') window.openMacResumePreview(); else window.open('https://drive.google.com/file/d/1lHUpTwmB_lh70vVUDstkVhUbc4LURoE6/view?usp=drive_link', '_blank', 'noopener'); } },
    { group: 'System Actions', icon: 'fa-solid fa-grip', title: 'Open Launchpad (All Apps)', hint: 'Apps', action: () => { if (typeof window.openMacLaunchpad === 'function') window.openMacLaunchpad(); } },
    { group: 'System Actions', icon: 'fa-solid fa-calendar-check', title: 'Book a Call / Schedule Meeting', hint: 'Calendar', action: () => { if (typeof window.openMacBooking === 'function') window.openMacBooking(); } },
    { group: 'System Actions', icon: 'fa-solid fa-note-sticky', title: 'Toggle Sticky Note Scratchpad', hint: 'Notes', action: () => { if (typeof window.toggleMacStickyNote === 'function') window.toggleMacStickyNote(); } },
    { group: 'System Actions', icon: 'fa-solid fa-clock', title: 'Open iOS StandBy Mode', hint: 'Clock', action: () => { if (typeof window.openIosStandBy === 'function') window.openIosStandBy(); } },
    { group: 'System Actions', icon: 'fa-brands fa-github', title: 'Visit GitHub Profile', hint: '@Pavangupta05', action: () => window.open('https://github.com/Pavangupta05', '_blank', 'noopener') }
  ];

  function scrollToSection(hash, fallbackUrl) {
    const target = document.querySelector(hash);
    if (target) {
      if (window.lenis) {
        window.lenis.scrollTo(target, { offset: -54, duration: 1.05 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (fallbackUrl) {
      window.location.href = fallbackUrl;
    }
  }

  function openProjectOrScroll(projectKey, liveUrl) {
    const archBtn = document.querySelector(`.arch-toggle-btn[data-target-project="${projectKey}"]`);
    if (archBtn) {
      scrollToSection('#projects');
      setTimeout(() => archBtn.click(), 450);
    } else if (liveUrl && liveUrl.startsWith('http')) {
      window.open(liveUrl, '_blank', 'noopener');
    } else {
      scrollToSection('#projects', 'projects.html');
    }
  }

  // macOS Sequoia Top-Right Notification Center Banner
  function showSpatialToast(message, subtitle = 'PavanOS · Just now') {
    let toast = document.getElementById('spatialToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'spatialToast';
      toast.className = 'spatial-toast mac-notification-banner';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <span class="mac-notif-icon"><i class="fa-brands fa-apple"></i></span>
      <span class="mac-notif-copy">
        <strong>${message}</strong>
        <small>${subtitle}</small>
      </span>
      <span class="mac-notif-check"><i class="fa-solid fa-circle-check"></i></span>
    `;
    toast.classList.remove('visible');
    void toast.offsetWidth;
    toast.classList.add('visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('visible'), 2800);
  }
  window.showSpatialToast = showSpatialToast;

  function copyText(text, toastMsg) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showSpatialToast(toastMsg)).catch(() => {});
    }
  }

  function createPaletteModal() {
    if (document.getElementById('spatialCmdPalette')) return;
    const modal = document.createElement('div');
    modal.id = 'spatialCmdPalette';
    modal.className = 'spatial-cmd-overlay';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="spatial-cmd-dialog" role="dialog" aria-modal="true" aria-label="Spotlight Search">
        <div class="spatial-cmd-search-row">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="spatialCmdInput" placeholder="Spotlight Search — sections, wallpapers, icon styles..." autocomplete="off" spellcheck="false" />
          <kbd class="spatial-cmd-esc">ESC</kbd>
        </div>
        <div class="spatial-cmd-list" id="spatialCmdList"></div>
        <div class="spatial-cmd-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open</span>
          <span><kbd>ESC</kbd> Close</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const input = document.getElementById('spatialCmdInput');
    const listEl = document.getElementById('spatialCmdList');
    let filtered = COMMANDS.slice();
    let activeIdx = 0;

    function renderList() {
      if (!filtered.length) {
        listEl.innerHTML = `<div class="spatial-cmd-empty">No Spotlight results found.</div>`;
        return;
      }

      let html = '';
      let lastGroup = '';
      filtered.forEach((cmd, idx) => {
        if (cmd.group !== lastGroup) {
          html += `<div class="spatial-cmd-group-label">${cmd.group}</div>`;
          lastGroup = cmd.group;
        }
        html += `
          <button type="button" class="spatial-cmd-item ${idx === activeIdx ? 'active' : ''}" data-cmd-idx="${idx}">
            <span class="spatial-cmd-item-left">
              <span class="spatial-cmd-icon"><i class="${cmd.icon}"></i></span>
              <span class="spatial-cmd-title">${cmd.title}</span>
            </span>
            <span class="spatial-cmd-hint">${cmd.hint}</span>
          </button>
        `;
      });
      listEl.innerHTML = html;

      listEl.querySelectorAll('.spatial-cmd-item').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          activeIdx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
          listEl.querySelectorAll('.spatial-cmd-item').forEach((b, i) => b.classList.toggle('active', i === activeIdx));
        });
        btn.addEventListener('click', () => {
          const i = parseInt(btn.getAttribute('data-cmd-idx'), 10);
          runCommand(i);
        });
      });
    }

    function runCommand(idx) {
      const cmd = filtered[idx];
      if (!cmd) return;
      closePalette();
      cmd.action();
    }

    function openPalette() {
      filtered = COMMANDS.slice();
      activeIdx = 0;
      input.value = '';
      renderList();
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      setTimeout(() => input.focus(), 40);
    }

    function closePalette() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    window.openSpatialPalette = openPalette;
    window.closeSpatialPalette = closePalette;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      filtered = COMMANDS.filter((c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
      );
      activeIdx = 0;
      renderList();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx + 1) % filtered.length;
          renderList();
          const activeEl = listEl.querySelector('.spatial-cmd-item.active');
          if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          renderList();
          const activeEl = listEl.querySelector('.spatial-cmd-item.active');
          if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runCommand(activeIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePalette();
    });

    const triggerBtn = document.getElementById('cmdPaletteTrigger');
    if (triggerBtn) {
      triggerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openPalette();
      });
    }

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('open')) closePalette();
        else openPalette();
      } else if (e.key === 'Escape') {
        if (modal.classList.contains('open')) closePalette();
        closeControlCenter();
      }
    });
  }

  // ── 7. ZERO-JITTER IOS / MACOS DOCK MAGNIFICATION, TOOLTIP & BOUNCE ────────
  function initMacDockMagnification() {
    const capsule = document.getElementById('navGlassCapsule');
    const pill = document.querySelector('.desktop-navbar .nav-links-pill');
    if (!pill || !capsule) return;
    const items = Array.from(pill.querySelectorAll('.nav-icon-link, .nav-theme-circle-btn'));
    if (!items.length) return;

    // Standalone Dock tooltip (never scales/jitters with icon transform)
    let dockTip = document.getElementById('macDockTooltip');
    if (!dockTip) {
      dockTip = document.createElement('div');
      dockTip.id = 'macDockTooltip';
      dockTip.className = 'mac-dock-tooltip';
      capsule.appendChild(dockTip);
    }

    // Tap compression + launch hop on inner icon
    items.forEach((item) => {
      item.addEventListener('pointerdown', () => item.classList.add('ios-pressed'), { passive: true });
      const release = () => item.classList.remove('ios-pressed');
      item.addEventListener('pointerup', release, { passive: true });
      item.addEventListener('pointerleave', release, { passive: true });
      item.addEventListener('pointercancel', release, { passive: true });

      item.addEventListener('click', () => {
        item.classList.remove('ios-bouncing');
        void item.offsetWidth;
        item.classList.add('ios-bouncing');
        setTimeout(() => item.classList.remove('ios-bouncing'), 740);
      });
    });

    // Sync macOS Dock active indicator dots for open apps (Terminal & Control Center)
    const termOverlayEl = document.getElementById('terminalOverlay');
    const termDockBtn = document.getElementById('terminalNavBtn');
    if (termOverlayEl && termDockBtn) {
      const syncTermDot = () => termDockBtn.classList.toggle('active', termOverlayEl.classList.contains('open'));
      new MutationObserver(syncTermDot).observe(termOverlayEl, { attributes: true, attributeFilter: ['class'] });
      syncTermDot();
    }

    const ccPanelEl = document.getElementById('macControlCenter');
    const ccDockBtn = document.getElementById('controlCenterDockBtn');
    if (ccPanelEl && ccDockBtn) {
      const syncCcDot = () => ccDockBtn.classList.toggle('active', ccPanelEl.classList.contains('open'));
      new MutationObserver(syncCcDot).observe(ccPanelEl, { attributes: true, attributeFilter: ['class'] });
      syncCcDot();
    }

    // Cache resting layout coordinates so transform changes NEVER cause measurement feedback jitter
    let restCenters = [];
    let pillLeft = 0;

    function measureRestCenters() {
      const prevTransforms = items.map((el) => [
        el.style.getPropertyValue('--dock-scale'),
        el.style.getPropertyValue('--dock-y')
      ]);
      items.forEach((el) => {
        el.style.setProperty('--dock-scale', '1');
        el.style.setProperty('--dock-y', '0px');
      });
      pillLeft = capsule.getBoundingClientRect().left;
      restCenters = items.map((el) => {
        const r = el.getBoundingClientRect();
        return (r.left - pillLeft) + r.width * 0.5;
      });
      items.forEach((el, i) => {
        if (prevTransforms[i][0]) el.style.setProperty('--dock-scale', prevTransforms[i][0]);
        if (prevTransforms[i][1]) el.style.setProperty('--dock-y', prevTransforms[i][1]);
      });
    }

    measureRestCenters();
    window.addEventListener('resize', measureRestCenters, { passive: true });

    const curScales = items.map(() => 1);
    const tgtScales = items.map(() => 1);
    const curYs = items.map(() => 0);
    const tgtYs = items.map(() => 0);
    let rafId = null;

    function tick() {
      let moving = false;
      for (let i = 0; i < items.length; i++) {
        curScales[i] += (tgtScales[i] - curScales[i]) * 0.24;
        curYs[i] += (tgtYs[i] - curYs[i]) * 0.24;
        if (Math.abs(tgtScales[i] - curScales[i]) > 0.002 || Math.abs(tgtYs[i] - curYs[i]) > 0.02) {
          moving = true;
        } else {
          curScales[i] = tgtScales[i];
          curYs[i] = tgtYs[i];
        }
        items[i].style.setProperty('--dock-scale', curScales[i].toFixed(3));
        items[i].style.setProperty('--dock-y', `${curYs[i].toFixed(2)}px`);
      }
      if (moving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function ensureTick() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function applyDockWave(clientX) {
      if (!restCenters.length) measureRestCenters();
      const capsuleRect = capsule.getBoundingClientRect();
      const localX = clientX - capsuleRect.left;
      const maxRange = window.innerWidth <= 640 ? 95 : 115;

      // Subtle Apple Dock rubber-band capsule drift toward hovered/touched edge
      const rel = capsuleRect.width > 0 ? ((localX / capsuleRect.width) - 0.5) : 0;
      const shiftPx = Math.max(-5, Math.min(5, rel * 9));
      capsule.style.setProperty('--dock-shift', `${shiftPx.toFixed(2)}px`);

      let closestIdx = -1;
      let closestDist = 9999;

      for (let i = 0; i < items.length; i++) {
        const dist = Math.abs(localX - restCenters[i]);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
        if (dist < maxRange) {
          const t = Math.cos((dist / maxRange) * (Math.PI * 0.5));
          tgtScales[i] = 1 + t * 0.30;
          tgtYs[i] = -(t * 9);
        } else {
          tgtScales[i] = 1;
          tgtYs[i] = 0;
        }
      }

      if (closestIdx >= 0 && closestDist < 36) {
        const label = items[closestIdx].getAttribute('data-tooltip');
        if (label) {
          dockTip.textContent = label;
          dockTip.style.left = `${restCenters[closestIdx]}px`;
          dockTip.classList.add('visible');
        }
      } else {
        dockTip.classList.remove('visible');
      }

      ensureTick();
    }

    function resetDockWave() {
      capsule.style.setProperty('--dock-shift', '0px');
      for (let i = 0; i < items.length; i++) {
        tgtScales[i] = 1;
        tgtYs[i] = 0;
      }
      dockTip.classList.remove('visible');
      ensureTick();
    }

    pill.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      applyDockWave(e.clientX);
    }, { passive: true });

    pill.addEventListener('pointerleave', resetDockWave, { passive: true });

    pill.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) applyDockWave(e.touches[0].clientX);
    }, { passive: true });

    pill.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) applyDockWave(e.touches[0].clientX);
    }, { passive: true });

    pill.addEventListener('touchend', resetDockWave, { passive: true });
    pill.addEventListener('touchcancel', resetDockWave, { passive: true });
  }

  // ── 8. INTERACTIVE CONTACT HUB & MAIL COMPOSE ENGINE ───────────────────────
  function initInteractiveContact() {
    const form = document.getElementById('contactForm');
    const localTimeEl = document.getElementById('contactLocalTime');
    const availTextEl = document.getElementById('contactAvailText');

    // Update live Jaipur IST time & smart availability status
    function refreshContactClock() {
      if (!localTimeEl) return;
      try {
        const now = new Date();
        const istTime = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);
        const hour24 = parseInt(new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          hour12: false
        }).format(now), 10);

        localTimeEl.textContent = `Jaipur, IN · ${istTime} IST`;
        if (availTextEl) {
          availTextEl.textContent = (hour24 >= 9 && hour24 <= 22)
            ? 'Online & Available · Usually replies in < 2h'
            : 'Open to SDE & Freelance · Replies within 12h';
        }
      } catch (_) {}
    }
    refreshContactClock();
    setInterval(refreshContactClock, 30000);

    // Copy phone button
    const copyPhoneBtn = document.getElementById('copy-phone-btn');
    if (copyPhoneBtn) {
      copyPhoneBtn.addEventListener('click', () => {
        const num = copyPhoneBtn.getAttribute('data-copy-phone') || '+918005872338';
        copyText(num, 'Phone number copied!');
        copyPhoneBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
        setTimeout(() => {
          copyPhoneBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
        }, 1800);
      });
    }

    // Topic chips -> live Subject header
    const topicWrap = document.getElementById('contactTopicChips');
    const subjectInput = document.getElementById('contactSubjectInput');
    const liveSubjectEl = document.getElementById('mailLiveSubject');
    if (topicWrap) {
      topicWrap.querySelectorAll('[data-topic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          topicWrap.querySelectorAll('[data-topic]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const topic = btn.getAttribute('data-topic');
          if (subjectInput) subjectInput.value = topic;
          if (liveSubjectEl) liveSubjectEl.textContent = topic;
        });
      });
    }

    // Quick call slot picker
    const slotWrap = document.getElementById('contactSlotPicker');
    const slotInput = document.getElementById('contactSlotInput');
    const msgInput = document.getElementById('messageInput');
    if (slotWrap) {
      slotWrap.querySelectorAll('[data-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          slotWrap.querySelectorAll('[data-slot]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const slot = btn.getAttribute('data-slot');
          if (slotInput) slotInput.value = slot;
          showSpatialToast(`Preferred slot selected: ${slot}`);
        });
      });
    }

    // 1-click interactive message templates
    const TEMPLATES = {
      hire: "Hi Pavan, I came across your portfolio and would love to discuss a Full-Stack / SDE opportunity with our team. Let's connect!",
      build: "Hi Pavan, we're looking to build a fast, modern web application using React & Node.js. Would love to discuss scope and timeline with you.",
      chat: "Hey Pavan! Really liked your StarNote & TalkNow projects. Would love to jump on a quick 15-minute intro call."
    };

    const tplWrap = document.getElementById('contactTemplateChips');
    if (tplWrap && msgInput) {
      tplWrap.querySelectorAll('[data-tpl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-tpl');
          if (TEMPLATES[key]) {
            msgInput.value = TEMPLATES[key];
            msgInput.focus();
            updateFormProgress();
          }
        });
      });
    }

    // Live completion progress meter & char counter
    const nameInput = document.getElementById('nameInput');
    const phoneInput = document.getElementById('phoneInput');
    const emailInput = document.getElementById('emailInput');
    const progressFill = document.getElementById('mailProgressFill');
    const readyBadge = document.getElementById('mailReadyBadge');
    const charCount = document.getElementById('mailCharCount');

    function updateFormProgress() {
      if (!form) return;
      let score = 0;
      if (nameInput && nameInput.value.trim().length >= 2) score += 25;
      if (phoneInput && phoneInput.value.trim().length >= 6) score += 25;
      if (emailInput && emailInput.value.includes('@') && emailInput.value.includes('.')) score += 25;
      if (msgInput && msgInput.value.trim().length >= 10) score += 25;

      if (progressFill) progressFill.style.width = `${score}%`;
      if (readyBadge) {
        readyBadge.textContent = score === 100 ? 'Ready ✓' : `${score}%`;
        readyBadge.classList.toggle('ready', score === 100);
      }
      if (charCount && msgInput) {
        charCount.textContent = `${msgInput.value.length} / 600`;
      }
    }

    [nameInput, phoneInput, emailInput, msgInput].forEach((el) => {
      if (el) el.addEventListener('input', updateFormProgress);
    });
    updateFormProgress();
  }

  // ── 9. APPLE SIRI / APPLE INTELLIGENCE ASSISTANT UPGRADE ──────────────────
  function createSiriOrbMarkup(sizeClass = 'siri-orb-md') {
    return `
      <span class="siri-orb ${sizeClass}" aria-hidden="true">
        <span class="siri-orb-layer siri-l1"></span>
        <span class="siri-orb-layer siri-l2"></span>
        <span class="siri-orb-layer siri-l3"></span>
        <span class="siri-orb-core"></span>
      </span>
    `;
  }

  function initSiriAssistant() {
    // 0. Ensure floating bottom-left trigger is completely removed
    const legacyToggle = document.getElementById('ai-chat-toggle');
    if (legacyToggle) legacyToggle.remove();

    const chatWin = document.getElementById('ai-chat-window');
    if (!chatWin) return;

    // 1. Ensure Siri icon is present inside the macOS Dock (on every page)
    const dockList = document.querySelector('.desktop-navbar .nav-links-pill');
    let dockSiriBtn = document.getElementById('siriDockBtn');
    if (dockList && !dockSiriBtn) {
      dockSiriBtn = document.createElement('button');
      dockSiriBtn.type = 'button';
      dockSiriBtn.id = 'siriDockBtn';
      dockSiriBtn.className = 'nav-icon-link nav-dock-utility siri-dock-btn';
      dockSiriBtn.setAttribute('data-tooltip', 'Siri · Ask AI');
      dockSiriBtn.setAttribute('aria-label', 'Activate Siri');
      dockSiriBtn.innerHTML = `
        <svg class="apple-app-svg" viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <defs>
            <linearGradient id="icSiriBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1E1B4B"/><stop offset="100%" stop-color="#090D16"/></linearGradient>
          </defs>
          <rect class="ic-tile-base siri-dock-tile" x="0" y="0" width="48" height="48" rx="12" fill="url(#icSiriBg)"/>
        </svg>
        ${createSiriOrbMarkup('siri-orb-dock')}
      `;
      const ccDockBtn = document.getElementById('controlCenterDockBtn');
      if (ccDockBtn && ccDockBtn.parentElement === dockList) {
        dockList.insertBefore(dockSiriBtn, ccDockBtn);
      } else {
        dockList.appendChild(dockSiriBtn);
      }
    }

    // 2. Apple Intelligence viewport edge halo & summon flash
    let edgeGlow = document.getElementById('siriEdgeGlow');
    if (!edgeGlow) {
      edgeGlow = document.createElement('div');
      edgeGlow.id = 'siriEdgeGlow';
      edgeGlow.className = 'siri-edge-glow';
      edgeGlow.setAttribute('aria-hidden', 'true');
      document.body.appendChild(edgeGlow);
    }

    // 3. Upgrade chat sheet inner structure into Apple Intelligence Siri UI
    chatWin.classList.add('siri-sheet');
    const headerInfo = chatWin.querySelector('.ai-header-info');
    if (headerInfo) {
      headerInfo.innerHTML = `
        ${createSiriOrbMarkup('siri-orb-hero')}
        <div class="siri-title-stack">
          <span class="siri-title-main">Siri</span>
          <span class="siri-title-sub" id="siriStatusText">How can I help?</span>
        </div>
      `;
    }

    const headerEl = chatWin.querySelector('.ai-chat-header');
    if (headerEl) {
      let wave = headerEl.querySelector('.siri-waveform');
      if (!wave) {
        wave = document.createElement('div');
        wave.className = 'siri-waveform';
        wave.setAttribute('aria-hidden', 'true');
        const closeBtn = headerEl.querySelector('#ai-chat-close');
        if (closeBtn) headerEl.insertBefore(wave, closeBtn);
      }
      wave.innerHTML = '<span></span><span></span><span></span><span></span><span></span><span></span><span></span>';
    }

    // Upgrade or inject 2x2 Apple Siri Action Cards across all pages
    const msgBox = document.getElementById('ai-chat-messages');
    let chipBox = chatWin.querySelector('.ai-chip-container');
    const cardMeta = [
      { prompt: "Show me Pavan's featured projects", icon: 'fa-solid fa-layer-group', title: 'Projects', sub: 'StarNote & builds' },
      { prompt: "What is Pavan's tech stack?", icon: 'fa-solid fa-microchip', title: 'Tech Stack', sub: 'React, Node & AI' },
      { prompt: "Tell me about Pavan's experience", icon: 'fa-solid fa-briefcase', title: 'Experience', sub: 'Internships & Ed' },
      { prompt: 'How can I contact Pavan?', icon: 'fa-solid fa-paper-plane', title: 'Contact', sub: 'Email & links' }
    ];
    if (!chipBox && msgBox) {
      chipBox = document.createElement('div');
      chipBox.className = 'ai-chip-container siri-action-grid';
      chipBox.innerHTML = cardMeta.map((meta) => `
        <button class="ai-chip-btn" data-prompt="${meta.prompt}">
          <span class="siri-chip-ic"><i class="${meta.icon}"></i></span>
          <span class="siri-chip-copy"><strong>${meta.title}</strong><small>${meta.sub}</small></span>
        </button>
      `).join('');
      chatWin.insertBefore(chipBox, msgBox);
    } else if (chipBox) {
      chipBox.classList.add('siri-action-grid');
      chipBox.querySelectorAll('.ai-chip-btn').forEach((btn, idx) => {
        if (!btn.querySelector('.siri-chip-ic')) {
          const meta = cardMeta[idx] || { icon: 'fa-solid fa-sparkles', title: btn.textContent.trim(), sub: 'Ask Siri' };
          btn.innerHTML = `
            <span class="siri-chip-ic"><i class="${meta.icon}"></i></span>
            <span class="siri-chip-copy"><strong>${meta.title}</strong><small>${meta.sub}</small></span>
          `;
        }
      });
    }

    if (msgBox && chipBox) {
      const syncChatVisibility = () => {
        const hasUserMsg = msgBox.querySelectorAll('.ai-message.user').length > 0;
        if (hasUserMsg) {
          chipBox.classList.add('compact-chips');
          chatWin.classList.add('siri-has-chat');
        }
      };
      const msgObserver = new MutationObserver(syncChatVisibility);
      msgObserver.observe(msgBox, { childList: true });
      syncChatVisibility();
    }

    const input = document.getElementById('ai-chat-input');
    if (input) input.placeholder = 'Ask Siri…';

    const sendBtn = document.getElementById('ai-send-btn');
    if (sendBtn) sendBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    const inputArea = chatWin.querySelector('.ai-chat-input-area');
    if (inputArea) {
      if (!inputArea.querySelector('.siri-pill-orb')) {
        const orbWrap = document.createElement('span');
        orbWrap.className = 'siri-pill-orb';
        orbWrap.setAttribute('role', 'button');
        orbWrap.setAttribute('tabindex', '0');
        orbWrap.setAttribute('title', 'Tap to speak to Siri');
        orbWrap.setAttribute('aria-label', 'Tap to speak to Siri');
        orbWrap.innerHTML = createSiriOrbMarkup('siri-orb-md');
        orbWrap.addEventListener('click', () => {
          const micTrigger = document.getElementById('ai-mic-btn');
          if (micTrigger) micTrigger.click();
        });
        inputArea.insertBefore(orbWrap, inputArea.firstChild);
      }
      if (!inputArea.querySelector('.siri-pill-close')) {
        const closePill = document.createElement('button');
        closePill.type = 'button';
        closePill.className = 'siri-pill-close';
        closePill.setAttribute('aria-label', 'Dismiss Siri');
        closePill.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        closePill.addEventListener('click', () => {
          if (typeof window.toggleAIChatWindow === 'function') {
            window.toggleAIChatWindow();
          }
        });
        inputArea.appendChild(closePill);
      }
    }

    // Upgrade any initial robot avatars in static subpage HTML
    chatWin.querySelectorAll('.ai-message.bot .msg-avatar').forEach((av) => {
      if (!av.querySelector('.siri-orb')) {
        av.innerHTML = createSiriOrbMarkup('siri-orb-xs');
      }
    });

    // 4. Sync Siri Activation Burst, Dock active state, and Menu Bar state
    const menuSiriBtn = document.getElementById('macMenuSiriBtn');
    let wasOpen = !chatWin.classList.contains('hidden');
    let initialized = false;
    let isSyncingClass = false;
    let burstTimer = null;

    const classObserver = new MutationObserver(() => {
      if (!isSyncingClass) syncSiriVisualState();
    });

    function syncSiriVisualState() {
      if (isSyncingClass) return;
      const isOpen = !chatWin.classList.contains('hidden');
      if (initialized && isOpen === wasOpen) return;
      initialized = true;
      isSyncingClass = true;
      try {
        document.body.classList.toggle('siri-open', isOpen);
        if (dockSiriBtn) {
          dockSiriBtn.classList.toggle('active', isOpen);
          dockSiriBtn.classList.toggle('siri-active', isOpen);
        }
        if (menuSiriBtn) menuSiriBtn.classList.toggle('siri-active', isOpen);
        edgeGlow.classList.toggle('active', isOpen);

        if (isOpen && !wasOpen) {
          clearTimeout(burstTimer);
          edgeGlow.classList.remove('siri-summon-burst');
          void edgeGlow.offsetWidth;
          edgeGlow.classList.add('siri-summon-burst');
          chatWin.classList.remove('siri-just-activated');
          void chatWin.offsetWidth;
          chatWin.classList.add('siri-just-activated');
          burstTimer = setTimeout(() => {
            edgeGlow.classList.remove('siri-summon-burst');
          }, 820);
          if (input && window.innerWidth > 640) {
            setTimeout(() => input.focus(), 140);
          }
        } else if (!isOpen) {
          document.body.classList.remove('siri-listening');
          if (chatWin.classList.contains('siri-listening')) {
            chatWin.classList.remove('siri-listening');
          }
          if (chatWin.classList.contains('siri-just-activated')) {
            chatWin.classList.remove('siri-just-activated');
          }
        }
        wasOpen = isOpen;
      } finally {
        classObserver.takeRecords();
        isSyncingClass = false;
      }
    }

    classObserver.observe(chatWin, { attributes: true, attributeFilter: ['class'] });
    syncSiriVisualState();

    // Pulse waveform when mic is recording
    const statusText = document.getElementById('siriStatusText');
    const micBtn = document.getElementById('ai-mic-btn');
    if (micBtn) {
      const micObs = new MutationObserver(() => {
        const recording = micBtn.classList.contains('recording');
        chatWin.classList.toggle('siri-listening', recording);
        document.body.classList.toggle('siri-listening', recording);
        if (statusText) statusText.textContent = recording ? 'Listening to you…' : 'How can I help?';
      });
      micObs.observe(micBtn, { attributes: true, attributeFilter: ['class'] });
    }

    // Escape key or tap outside dismisses Siri cleanly like iOS & macOS
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !chatWin.classList.contains('hidden')) {
        if (typeof window.toggleAIChatWindow === 'function') {
          window.toggleAIChatWindow();
        }
      }
    });

    document.addEventListener('click', (e) => {
      if (chatWin.classList.contains('hidden')) return;
      if (e.target.closest('#ai-chat-window, #siriDockBtn, #macMenuSiriBtn, .cc-app-siri, [data-apple-act="siri"], .spatial-cmd-overlay')) return;
      if (typeof window.toggleAIChatWindow === 'function') {
        window.toggleAIChatWindow();
      }
    });
  }

  function initModernExperienceTabs() {
    const tabBar = document.getElementById('expFilterTabs');
    const feed = document.getElementById('expTimelineFeed');
    if (!tabBar || !feed) return;
    const streamSurface = feed.querySelector('.exp-stream-surface');

    tabBar.querySelectorAll('[data-exp-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-exp-filter');
        tabBar.querySelectorAll('[data-exp-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        feed.querySelectorAll('.exp-entry[data-exp-kind]').forEach((entry) => {
          const match = filter === 'all' || entry.getAttribute('data-exp-kind') === filter;
          entry.classList.toggle('exp-hidden', !match);
        });

        if (streamSurface) {
          const visibleRows = streamSurface.querySelectorAll('.exp-stream-row:not(.exp-hidden)').length;
          streamSurface.style.display = visibleRows > 0 ? '' : 'none';
        }
      });
    });
  }

  // ── 10. LAUNCH-FROM-DOCK TERMINAL GENIE ORIGIN ─────────────────────────────
  function initTerminalLaunchOrigin() {
    const overlay = document.getElementById('terminalOverlay');
    const win = overlay ? overlay.querySelector('.terminal-window') : null;
    if (!overlay || !win) return;

    function updateTerminalOrigin(sourceEl) {
      const originEl = (sourceEl && typeof sourceEl.getBoundingClientRect === 'function')
        ? sourceEl
        : (document.getElementById('terminalNavBtn') || document.getElementById('macMenuTermBtn'));
      let dx = 0;
      let dy = 160;
      if (originEl) {
        const r = originEl.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          dx = Math.round((r.left + r.width * 0.5) - window.innerWidth * 0.5);
          dy = Math.round((r.top + r.height * 0.5) - window.innerHeight * 0.5);
        }
      }
      win.style.setProperty('--launch-dx', `${dx}px`);
      win.style.setProperty('--launch-dy', `${dy}px`);
    }

    const origOpen = window.openTerminal;
    if (typeof origOpen === 'function') {
      window.openTerminal = function (sourceEl) {
        updateTerminalOrigin(sourceEl);
        return origOpen.apply(this, arguments);
      };
    }

    const obs = new MutationObserver(() => {
      if (overlay.classList.contains('open') && !win.style.getPropertyValue('--launch-dx')) {
        updateTerminalOrigin();
      }
    });
    obs.observe(overlay, { attributes: true, attributeFilter: ['class'] });
  }

  // ── 11. MACOS APP SWITCHER HUD (ALT+TAB / CMD+SHIFT+A) ─────────────────────
  function initMacAppSwitcher() {
    if (document.getElementById('macAppSwitcher')) return;

    const APPS = [
      { id: 'home', label: 'Finder', icon: 'fa-solid fa-face-smile', bg: 'linear-gradient(145deg, #60B8FF, #0066FF)', action: () => scrollToSection('#home', 'index.html') },
      { id: 'about', label: 'About', icon: 'fa-solid fa-user', bg: 'linear-gradient(145deg, #8B7DFF, #4F46E5)', action: () => scrollToSection('#about', 'about.html') },
      { id: 'projects', label: 'Projects', icon: 'fa-solid fa-folder', bg: 'linear-gradient(145deg, #38BDF8, #0284C7)', action: () => scrollToSection('#projects', 'projects.html') },
      { id: 'skills', label: 'Skills', icon: 'fa-solid fa-code', bg: 'linear-gradient(145deg, #3B9CFF, #1D4ED8)', action: () => scrollToSection('#skills', 'skills.html') },
      { id: 'experience', label: 'Work', icon: 'fa-solid fa-briefcase', bg: 'linear-gradient(145deg, #FF5E57, #E11D48)', action: () => scrollToSection('#experience', 'experience.html') },
      { id: 'contact', label: 'Mail', icon: 'fa-solid fa-envelope', bg: 'linear-gradient(145deg, #45C4FF, #007AFF)', action: () => scrollToSection('#contact', 'contact.html') },
      { id: 'terminal', label: 'Terminal', icon: 'fa-solid fa-terminal', bg: 'linear-gradient(145deg, #34D399, #065F46)', action: () => { if (typeof window.openTerminal === 'function') window.openTerminal(); } },
      { id: 'siri', label: 'Siri', icon: 'fa-solid fa-wand-magic-sparkles', bg: 'linear-gradient(145deg, #A855F7, #EC4899)', action: () => { if (typeof window.toggleAIChatWindow === 'function') window.toggleAIChatWindow(); } }
    ];

    const overlay = document.createElement('div');
    overlay.id = 'macAppSwitcher';
    overlay.className = 'mac-appswitcher-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="mac-appswitcher-hud" role="dialog" aria-label="macOS App Switcher">
        <div class="mac-switcher-list" id="macSwitcherList"></div>
        <div class="mac-switcher-hint" id="macSwitcherHint">Tab / Arrows to switch · Enter to open · Esc to close</div>
      </div>
    `;
    document.body.appendChild(overlay);

    const listEl = document.getElementById('macSwitcherList');
    let selectedIdx = 0;

    function renderSwitcher() {
      listEl.innerHTML = APPS.map((app, i) => `
        <button type="button" class="mac-switcher-item ${i === selectedIdx ? 'active' : ''}" data-sw-idx="${i}">
          <span class="mac-switcher-tile" style="background: ${app.bg};"><i class="${app.icon}"></i></span>
          <span class="mac-switcher-name">${app.label}</span>
        </button>
      `).join('');

      listEl.querySelectorAll('[data-sw-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-sw-idx'), 10);
          activateApp(idx);
        });
      });
    }

    function openSwitcher(initialIdx = 1) {
      selectedIdx = ((initialIdx % APPS.length) + APPS.length) % APPS.length;
      renderSwitcher();
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
    }

    function closeSwitcher() {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    }

    function activateApp(idx = selectedIdx) {
      const target = APPS[idx];
      closeSwitcher();
      if (target && typeof target.action === 'function') target.action();
    }

    window.openMacAppSwitcher = openSwitcher;
    window.closeMacAppSwitcher = closeSwitcher;

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSwitcher();
    });

    document.addEventListener('keydown', (e) => {
      const isOpen = overlay.classList.contains('open');
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        if (!isOpen) openSwitcher(e.shiftKey ? APPS.length - 1 : 1);
        else {
          selectedIdx = (selectedIdx + (e.shiftKey ? -1 : 1) + APPS.length) % APPS.length;
          renderSwitcher();
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (isOpen) closeSwitcher();
        else openSwitcher(0);
        return;
      }

      if (!isOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'Tab') {
        e.preventDefault();
        selectedIdx = (selectedIdx + 1) % APPS.length;
        renderSwitcher();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectedIdx = (selectedIdx - 1 + APPS.length) % APPS.length;
        renderSwitcher();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        activateApp(selectedIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeSwitcher();
      }
    });

    document.addEventListener('keyup', (e) => {
      if (e.key === 'Alt' && overlay.classList.contains('open')) {
        activateApp(selectedIdx);
      }
    });
  }

  // ── 12. AUTOMATIC CROSS-PLATFORM & VIEWPORT RESPONSIVENESS ENGINE ──────────
  function initAdaptiveViewportEngine() {
    const root = document.documentElement;
    const ua = navigator.userAgent || '';
    let osName = 'windows';
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) osName = 'ios';
    else if (/Mac/i.test(ua)) osName = 'mac';
    else if (/Android/i.test(ua)) osName = 'android';
    root.setAttribute('data-os', osName);

    let timer = null;
    function syncMetrics() {
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      let tier = 'desktop';
      if (vw <= 385) tier = 'phone-compact';
      else if (vw <= 640) tier = 'phone';
      else if (vw <= 1024) tier = 'tablet';

      root.setAttribute('data-device', tier);
      root.setAttribute('data-orientation', vw >= vh ? 'landscape' : 'portrait');

      let dockSize = 44;
      let dockGap = 10;
      if (vw <= 640) {
        // Fit all 8 phone Dock icons (6 sections + Siri + Control Center) with zero horizontal scroll
        dockGap = vw <= 380 ? 5 : 6;
        dockSize = Math.max(33, Math.min(42, Math.floor((vw - 26 - (dockGap * 7) - 18) / 8)));
      } else if (vw <= 960) {
        dockGap = 7;
        dockSize = Math.max(36, Math.min(41, Math.floor((vw - 60) / 14)));
      }

      root.style.setProperty('--dock-size', `${dockSize}px`);
      root.style.setProperty('--dock-gap', `${dockGap}px`);
      root.style.setProperty('--vw-px', `${vw}px`);
      root.style.setProperty('--vh-px', `${vh}px`);
    }

    syncMetrics();
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(syncMetrics, 60);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });
  }

  // ── 13. MACOS SONOMA / SEQUOIA DESKTOP WIDGETS SUITE ───────────────────────
  function initMacDesktopWidgets() {
    if (document.getElementById('macDesktopWidgets')) return;
    const heroSection = document.getElementById('home') || document.querySelector('.hero');
    if (!heroSection) return;
    const anchorTarget = heroSection.querySelector('.hero-terminal-wrapper') || heroSection.querySelector('.hero-actions') || heroSection.querySelector('.hero-glass-links');
    if (!anchorTarget) return;

    const grid = document.createElement('section');
    grid.id = 'macDesktopWidgets';
    grid.className = 'mac-widgets-grid';
    grid.setAttribute('aria-label', 'macOS Desktop Widgets');
    grid.innerHTML = `
      <article class="mac-widget mac-widget-clock">
        <div class="mac-widget-head">
          <span class="mac-widget-tag"><i class="fa-regular fa-clock"></i> JAIPUR · IST</span>
          <span class="mac-widget-live-dot" title="Open to SDE"></span>
        </div>
        <div class="mac-widget-time" id="macWidgetTime">--:--</div>
        <div class="mac-widget-sub" id="macWidgetDate">Open to SDE &amp; Full-Stack</div>
      </article>

      <article class="mac-widget mac-widget-project">
        <div class="mac-widget-head">
          <span class="mac-widget-tag"><i class="fa-solid fa-sparkles"></i> FEATURED BUILD</span>
          <span class="mac-widget-badge">MERN + AI</span>
        </div>
        <div class="mac-widget-title">StarNote AI</div>
        <div class="mac-widget-sub">Smart notes &amp; Gemini summaries</div>
        <div class="mac-widget-actions">
          <a href="https://starnote-ai.vercel.app" target="_blank" rel="noopener noreferrer" class="mac-widget-btn">Live App <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          <button type="button" class="mac-widget-btn ghost" data-widget-siri="Tell me about StarNote AI">Ask Siri</button>
        </div>
      </article>

      <article class="mac-widget mac-widget-stack">
        <div class="mac-widget-head">
          <span class="mac-widget-tag"><i class="fa-solid fa-layer-group"></i> CORE STACK</span>
        </div>
        <div class="mac-widget-pills">
          <button type="button" class="mac-w-pill" data-widget-siri="What does Pavan build with React?">React</button>
          <button type="button" class="mac-w-pill" data-widget-siri="Tell me about Pavan's Node.js & Express backend work">Node.js</button>
          <button type="button" class="mac-w-pill" data-widget-siri="How does Pavan use MongoDB?">MongoDB</button>
          <button type="button" class="mac-w-pill" data-widget-siri="Tell me about Pavan's Express skills">Express</button>
          <button type="button" class="mac-w-pill" data-widget-siri="What has Pavan built with Python?">Python</button>
          <button type="button" class="mac-w-pill" data-widget-siri="Tell me about Pavan's C++ & DSA skills">C++</button>
        </div>
      </article>

      <article class="mac-widget mac-widget-system">
        <div class="mac-widget-head">
          <span class="mac-widget-tag"><i class="fa-brands fa-apple"></i> MACOS SYSTEM</span>
          <span class="mac-widget-badge" id="macWidgetWpName">Sequoia</span>
        </div>
        <div class="mac-widget-sub" id="macWidgetStyleMeta">Icons: Default · Liquid Glass</div>
        <div class="mac-widget-actions">
          <button type="button" class="mac-widget-btn" id="macWTermBtn"><i class="fa-solid fa-terminal"></i> Terminal</button>
          <button type="button" class="mac-widget-btn ghost" id="macWSpotBtn"><i class="fa-solid fa-magnifying-glass"></i> ⌘K</button>
          <button type="button" class="mac-widget-btn ghost" id="macWCcBtn"><i class="fa-solid fa-sliders"></i></button>
        </div>
      </article>
    `;

    anchorTarget.insertAdjacentElement('afterend', grid);

    function syncWidgetTelemetry() {
      const now = new Date();
      const tEl = document.getElementById('macWidgetTime');
      const dEl = document.getElementById('macWidgetDate');
      if (tEl) {
        try {
          tEl.textContent = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true
          }).format(now);
        } catch (_) {
          tEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
      }
      if (dEl) {
        try {
          const dayStr = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Kolkata', weekday: 'short', month: 'short', day: 'numeric'
          }).format(now);
          dEl.textContent = `${dayStr} · Open to SDE`;
        } catch (_) {}
      }
      const wpEl = document.getElementById('macWidgetWpName');
      if (wpEl && typeof window.getActiveMacWallpaper === 'function') {
        const id = window.getActiveMacWallpaper();
        wpEl.textContent = id.charAt(0).toUpperCase() + id.slice(1);
      }
      const stEl = document.getElementById('macWidgetStyleMeta');
      if (stEl && typeof window.getMacIconStyle === 'function') {
        const st = window.getMacIconStyle();
        const label = st === 'normal' ? 'Default' : st.charAt(0).toUpperCase() + st.slice(1);
        stEl.textContent = `Icons: ${label} · Interactive`;
      }
    }

    syncWidgetTelemetry();
    setInterval(syncWidgetTelemetry, 30000);
    window.addEventListener('mac:wallpaperchange', syncWidgetTelemetry);
    window.addEventListener('mac:iconstylechange', syncWidgetTelemetry);

    grid.querySelectorAll('[data-widget-siri]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prompt = btn.getAttribute('data-widget-siri');
        if (typeof window.askSiriQuery === 'function') {
          window.askSiriQuery(prompt);
        } else {
          if (typeof window.toggleAIChatWindow === 'function') {
            const win = document.getElementById('ai-chat-window');
            if (win && win.classList.contains('hidden')) window.toggleAIChatWindow();
          }
          const inp = document.getElementById('ai-chat-input');
          if (inp) {
            inp.value = prompt;
            inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
          }
        }
      });
    });

    const wTerm = document.getElementById('macWTermBtn');
    if (wTerm) wTerm.addEventListener('click', () => { if (typeof window.openTerminal === 'function') window.openTerminal(wTerm); });
    const wSpot = document.getElementById('macWSpotBtn');
    if (wSpot) wSpot.addEventListener('click', () => { if (typeof window.openSpatialPalette === 'function') window.openSpatialPalette(); });
    const wCc = document.getElementById('macWCcBtn');
    if (wCc) wCc.addEventListener('click', (e) => { e.stopPropagation(); toggleControlCenter(); });
  }

  // ── 13. NOTIFICATION CENTER + LIVE TOAST ALERTS ─────────────────────────
  function initMacNotifications() {
    if (document.getElementById('macToastStack')) return;

    const stack = document.createElement('div');
    stack.id = 'macToastStack';
    stack.className = 'mac-toast-stack';
    document.body.appendChild(stack);

    const drawer = document.createElement('aside');
    drawer.id = 'macNotifDrawer';
    drawer.className = 'mac-notif-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('data-lenis-prevent', '');
    drawer.innerHTML = `
      <div class="mac-notif-head">
        <strong>Notification Center</strong>
        <div class="mac-notif-actions">
          <button type="button" class="mac-notif-mini-btn" id="macNotifLockBtn" title="Lock Screen"><i class="fa-solid fa-lock"></i> Lock</button>
          <button type="button" class="mac-notif-mini-btn" id="macNotifClearBtn">Clear All</button>
        </div>
      </div>
      <div class="mac-notif-list" id="macNotifList"></div>
    `;
    document.body.appendChild(drawer);

    const notifications = [
      { app: 'Portfolio OS', icon: 'fa-brands fa-apple', title: 'macOS Tahoe Liquid Glass', body: 'Siri Voice, Control Center & 14+ Wallpapers ready.', time: 'Now' },
      { app: 'Career Status', icon: 'fa-solid fa-briefcase', title: 'Open to SDE / Full-Stack', body: 'Available for Internships & Full-Time roles.', time: 'Today' }
    ];

    const listEl = document.getElementById('macNotifList');
    const clockBtn = document.getElementById('macMenuBarClock');

    function renderNotifList() {
      if (!listEl) return;
      if (!notifications.length) {
        listEl.innerHTML = '<div class="mac-notif-empty">No New Notifications</div>';
        return;
      }
      listEl.innerHTML = notifications.map((n) => `
        <div class="mac-notif-item">
          <div class="mac-toast-head">
            <span><i class="${n.icon}" style="margin-right:5px;color:#38bdf8;"></i>${n.app}</span>
            <span>${n.time}</span>
          </div>
          <div class="mac-toast-title">${n.title}</div>
          <div class="mac-toast-body">${n.body}</div>
        </div>
      `).join('');
    }
    renderNotifList();

    window.showMacNotification = function ({ app = 'System', icon = 'fa-solid fa-sparkles', title = 'Notification', body = '' } = {}) {
      const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      notifications.unshift({ app, icon, title, body, time });
      if (notifications.length > 15) notifications.pop();
      renderNotifList();
      if (clockBtn && !drawer.classList.contains('open')) clockBtn.classList.add('has-unread');

      const toast = document.createElement('div');
      toast.className = 'mac-toast';
      toast.innerHTML = `
        <div class="mac-toast-icon"><i class="${icon}"></i></div>
        <div class="mac-toast-copy">
          <div class="mac-toast-head"><span>${app}</span><span>now</span></div>
          <div class="mac-toast-title">${title}</div>
          ${body ? `<div class="mac-toast-body">${body}</div>` : ''}
        </div>
      `;
      stack.prepend(toast);
      requestAnimationFrame(() => toast.classList.add('show'));
      const dismiss = () => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 280);
      };
      toast.addEventListener('click', dismiss);
      setTimeout(dismiss, 4000);
    };

    function toggleNotifDrawer(force) {
      const open = typeof force === 'boolean' ? force : !drawer.classList.contains('open');
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (clockBtn) {
        clockBtn.classList.toggle('active', open);
        if (open) clockBtn.classList.remove('has-unread');
      }
    }

    if (clockBtn) {
      clockBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.mac-menu-popover.open').forEach((p) => p.classList.remove('open'));
        toggleNotifDrawer();
      });
    }

    const clearBtn = document.getElementById('macNotifClearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        notifications.length = 0;
        renderNotifList();
      });
    }

    const lockBtn = document.getElementById('macNotifLockBtn');
    if (lockBtn) {
      lockBtn.addEventListener('click', () => {
        toggleNotifDrawer(false);
        if (typeof window.lockMacScreen === 'function') window.lockMacScreen();
      });
    }

    document.addEventListener('click', (e) => {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && e.target !== clockBtn && !clockBtn.contains(e.target)) {
        toggleNotifDrawer(false);
      }
    });

    window.addEventListener('mac:wallpaperchange', (e) => {
      const id = e.detail && e.detail.wallpaper ? e.detail.wallpaper : 'Updated';
      window.showMacNotification({ app: 'Wallpaper', icon: 'fa-solid fa-image', title: 'Wallpaper Updated', body: `Active theme: ${id}` });
    });
    window.addEventListener('mac:iconstylechange', (e) => {
      const st = e.detail && e.detail.style ? e.detail.style : 'normal';
      window.showMacNotification({ app: 'Dock Studio', icon: 'fa-solid fa-icons', title: 'Icon Style Changed', body: `Dock icons set to ${st}` });
    });
  }

  // ── 14. MENU BAR EXTRAS (FOCUS / NOW PLAYING / SYSTEM STATUS) ───────────
  function initMacMenuBarExtras() {
    if (document.getElementById('macFocusPopover')) return;

    const focusBtn = document.getElementById('macMenuFocusBtn');
    const focusLabel = document.getElementById('macFocusLabel');
    const musicBtn = document.getElementById('macMenuMusicBtn');
    const musicBars = document.getElementById('macMenuMusicBars');
    const statusBtn = document.getElementById('macMenuStatusBtn');

    const focusPop = document.createElement('div');
    focusPop.id = 'macFocusPopover';
    focusPop.className = 'mac-menu-popover';
    focusPop.innerHTML = `
      <div class="mac-pop-title">Focus & Availability</div>
      <button type="button" class="mac-pop-option active" data-focus="Open to SDE"><span><i class="fa-solid fa-circle-dot" style="color:#34d399;margin-right:6px;"></i>Open to SDE</span><i class="fa-solid fa-check"></i></button>
      <button type="button" class="mac-pop-option" data-focus="Deep Work"><span><i class="fa-solid fa-moon" style="color:#a78bfa;margin-right:6px;"></i>Deep Work</span><span></span></button>
      <button type="button" class="mac-pop-option" data-focus="Building AI"><span><i class="fa-solid fa-wand-magic-sparkles" style="color:#38bdf8;margin-right:6px;"></i>Building AI</span><span></span></button>
    `;

    const musicPop = document.createElement('div');
    musicPop.id = 'macMusicPopover';
    musicPop.className = 'mac-menu-popover';
    musicPop.innerHTML = `
      <div class="mac-pop-title">Now Playing · Studio</div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <div style="width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#6366f1,#ec4899);display:grid;place-items:center;color:#fff;"><i class="fa-solid fa-headphones"></i></div>
        <div style="min-width:0;flex:1;">
          <div id="macTrackTitle" style="font-size:0.8rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Midnight Lo‑Fi Code</div>
          <div style="font-size:0.68rem;color:#94a3b8;">Pavan.dev Focus Beats</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="mac-notif-mini-btn" id="macMusicToggleBtn" style="flex:1;"><i class="fa-solid fa-pause"></i> Pause</button>
        <button type="button" class="mac-notif-mini-btn" id="macMusicNextBtn" style="flex:1;"><i class="fa-solid fa-forward"></i> Next</button>
      </div>
    `;

    const statusPop = document.createElement('div');
    statusPop.id = 'macStatusPopover';
    statusPop.className = 'mac-menu-popover';
    statusPop.innerHTML = `
      <div class="mac-pop-title">System Status</div>
      <div style="display:flex;flex-direction:column;gap:7px;font-size:0.75rem;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;"><span><i class="fa-solid fa-wifi" style="color:#38bdf8;margin-right:6px;"></i>Wi‑Fi</span><strong>Pavan-5G</strong></div>
        <div style="display:flex;justify-content:space-between;"><span><i class="fa-solid fa-battery-full" style="color:#34d399;margin-right:6px;"></i>Battery</span><strong>100% · Charged</strong></div>
        <div style="display:flex;justify-content:space-between;"><span><i class="fa-solid fa-microchip" style="color:#a78bfa;margin-right:6px;"></i>Engine</span><strong>Liquid Glass OS</strong></div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="mac-notif-mini-btn" id="macStatusSpecsBtn" style="flex:1;">About Mac</button>
        <button type="button" class="mac-notif-mini-btn" id="macStatusStandByBtn" style="flex:1;"><i class="fa-solid fa-clock"></i> StandBy</button>
        <button type="button" class="mac-notif-mini-btn" id="macStatusLockBtn" style="flex:1;"><i class="fa-solid fa-lock"></i> Lock</button>
      </div>
    `;

    [focusPop, musicPop, statusPop].forEach((p) => document.body.appendChild(p));

    function openPopover(pop, anchor) {
      const wasOpen = pop.classList.contains('open');
      [focusPop, musicPop, statusPop].forEach((p) => p.classList.remove('open'));
      const notif = document.getElementById('macNotifDrawer');
      if (notif) notif.classList.remove('open');
      if (!wasOpen && anchor) {
        const r = anchor.getBoundingClientRect();
        pop.style.right = `${Math.max(10, Math.round(window.innerWidth - r.right))}px`;
        pop.classList.add('open');
      }
    }

    if (focusBtn) focusBtn.addEventListener('click', (e) => { e.stopPropagation(); openPopover(focusPop, focusBtn); });
    if (musicBtn) musicBtn.addEventListener('click', (e) => { e.stopPropagation(); openPopover(musicPop, musicBtn); });
    if (statusBtn) statusBtn.addEventListener('click', (e) => { e.stopPropagation(); openPopover(statusPop, statusBtn); });

    focusPop.querySelectorAll('[data-focus]').forEach((opt) => {
      opt.addEventListener('click', () => {
        const val = opt.getAttribute('data-focus');
        if (focusLabel) focusLabel.textContent = val;
        focusPop.querySelectorAll('[data-focus]').forEach((o) => {
          const active = o === opt;
          o.classList.toggle('active', active);
          o.lastElementChild.className = active ? 'fa-solid fa-check' : '';
        });
        focusPop.classList.remove('open');
        if (typeof window.showMacNotification === 'function') {
          window.showMacNotification({ app: 'Focus', icon: 'fa-solid fa-circle-dot', title: 'Focus Mode Updated', body: `Status set to ${val}` });
        }
      });
    });

    const tracks = ['Midnight Lo‑Fi Code', 'Sequoia Synthwave', 'Jaipur Rain & Keys'];
    let trackIdx = 0;
    let isPlaying = true;
    const toggleMusicBtn = document.getElementById('macMusicToggleBtn');
    const nextMusicBtn = document.getElementById('macMusicNextBtn');
    const trackTitleEl = document.getElementById('macTrackTitle');

    if (toggleMusicBtn) {
      toggleMusicBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (musicBars) musicBars.classList.toggle('playing', isPlaying);
        toggleMusicBtn.innerHTML = isPlaying
          ? '<i class="fa-solid fa-pause"></i> Pause'
          : '<i class="fa-solid fa-play"></i> Play';
        if (typeof window.triggerDynamicIsland === 'function') {
          window.triggerDynamicIsland({
            icon: 'fa-solid fa-headphones',
            title: tracks[trackIdx],
            subtitle: isPlaying ? 'Now Playing · Focus Beats' : 'Paused'
          });
        }
      });
    }
    if (nextMusicBtn) {
      nextMusicBtn.addEventListener('click', () => {
        trackIdx = (trackIdx + 1) % tracks.length;
        if (trackTitleEl) trackTitleEl.textContent = tracks[trackIdx];
        if (typeof window.triggerDynamicIsland === 'function') {
          window.triggerDynamicIsland({
            icon: 'fa-solid fa-forward',
            title: tracks[trackIdx],
            subtitle: 'Now Playing · Focus Beats'
          });
        }
      });
    }

    const specsBtn = document.getElementById('macStatusSpecsBtn');
    if (specsBtn) {
      specsBtn.addEventListener('click', () => {
        statusPop.classList.remove('open');
        if (typeof window.openMacAboutDialog === 'function') window.openMacAboutDialog();
      });
    }
    const standByFromStatus = document.getElementById('macStatusStandByBtn');
    if (standByFromStatus) {
      standByFromStatus.addEventListener('click', () => {
        statusPop.classList.remove('open');
        if (typeof window.openIosStandBy === 'function') window.openIosStandBy();
      });
    }
    const lockFromStatus = document.getElementById('macStatusLockBtn');
    if (lockFromStatus) {
      lockFromStatus.addEventListener('click', () => {
        statusPop.classList.remove('open');
        if (typeof window.lockMacScreen === 'function') window.lockMacScreen();
      });
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.mac-menu-popover') && !e.target.closest('#macMenuFocusBtn') && !e.target.closest('#macMenuMusicBtn') && !e.target.closest('#macMenuStatusBtn')) {
        [focusPop, musicPop, statusPop].forEach((p) => p.classList.remove('open'));
      }
    });
  }

  // ── 15. INTERACTIVE MACOS LOCK SCREEN (INSTANT UNLOCK) ──────────────────
  function initMacLockScreen() {
    if (document.getElementById('macLockScreen')) return;
    const lock = document.createElement('div');
    lock.id = 'macLockScreen';
    lock.className = 'mac-lockscreen';
    const alreadyUnlocked = sessionStorage.getItem('mac_unlocked') === '1';
    if (alreadyUnlocked) lock.classList.add('unlocked');

    lock.innerHTML = `
      <div class="mac-lock-top">
        <div class="mac-lock-date" id="macLockDate"></div>
        <div class="mac-lock-time" id="macLockTime"></div>
      </div>
      <div class="mac-lock-bottom">
        <div class="mac-lock-avatar">PG</div>
        <div class="mac-lock-user">
          <strong>Pavan Kumar Gupta</strong>
          <span>Full Stack Developer · Portfolio OS</span>
        </div>
        <button type="button" class="mac-unlock-btn" id="macUnlockBtn">
          <i class="fa-solid fa-unlock"></i> Click or Press Any Key to Unlock
        </button>
      </div>
    `;
    document.body.appendChild(lock);
    updateClocks();

    window.unlockMacScreen = function () {
      lock.classList.add('unlocked');
      sessionStorage.setItem('mac_unlocked', '1');
    };

    window.lockMacScreen = function () {
      sessionStorage.removeItem('mac_unlocked');
      updateClocks();
      lock.classList.remove('unlocked');
    };

    lock.addEventListener('click', () => window.unlockMacScreen());
    window.addEventListener('keydown', (e) => {
      if (!lock.classList.contains('unlocked') && e.key !== 'Tab') {
        window.unlockMacScreen();
      }
    });

    let lockTouchY = 0;
    lock.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) lockTouchY = e.touches[0].clientY;
    }, { passive: true });
    lock.addEventListener('touchend', (e) => {
      if (!lockTouchY || !e.changedTouches || !e.changedTouches[0]) return;
      if (lockTouchY - e.changedTouches[0].clientY > 40) window.unlockMacScreen();
      lockTouchY = 0;
    }, { passive: true });
  }

  // ── 16. MACOS / IOS DYNAMIC ISLAND LIVE ACTIVITY PILL ───────────────────
  function initMacDynamicIsland() {
    if (document.getElementById('macDynamicIsland')) return;

    const pill = document.createElement('button');
    pill.type = 'button';
    pill.id = 'macDynamicIsland';
    pill.className = 'mac-dynamic-island';
    pill.setAttribute('aria-live', 'polite');
    pill.innerHTML = `
      <span class="mac-di-icon" id="macDiIcon"><i class="fa-solid fa-sparkles"></i></span>
      <span class="mac-di-copy">
        <span class="mac-di-title" id="macDiTitle">Portfolio OS</span>
        <span class="mac-di-sub" id="macDiSub">Live Activity</span>
      </span>
      <span class="mac-di-wave" aria-hidden="true"><span></span><span></span><span></span></span>
    `;
    document.body.appendChild(pill);

    const iconEl = document.getElementById('macDiIcon');
    const titleEl = document.getElementById('macDiTitle');
    const subEl = document.getElementById('macDiSub');
    let hideTimer = null;
    let currentAction = null;

    window.triggerDynamicIsland = function ({ icon = 'fa-solid fa-sparkles', title = 'Live Activity', subtitle = '', duration = 3200, action = null } = {}) {
      if (iconEl) iconEl.innerHTML = `<i class="${icon}"></i>`;
      if (titleEl) titleEl.textContent = title;
      if (subEl) {
        subEl.textContent = subtitle;
        subEl.style.display = subtitle ? 'block' : 'none';
      }
      currentAction = typeof action === 'function' ? action : null;
      pill.classList.add('active');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        pill.classList.remove('active');
      }, duration);
    };

    pill.addEventListener('click', () => {
      clearTimeout(hideTimer);
      pill.classList.remove('active');
      if (currentAction) currentAction();
    });

    window.addEventListener('mac:wallpaperchange', (e) => {
      const id = e.detail && e.detail.wallpaper ? e.detail.wallpaper : 'Updated';
      window.triggerDynamicIsland({
        icon: 'fa-solid fa-image',
        title: `Wallpaper · ${id}`,
        subtitle: 'Desktop Studio Updated'
      });
    });

    window.addEventListener('mac:iconstylechange', (e) => {
      const st = e.detail && e.detail.style ? e.detail.style : 'normal';
      window.triggerDynamicIsland({
        icon: 'fa-solid fa-icons',
        title: `Dock Icons · ${st}`,
        subtitle: 'Control Center'
      });
    });
  }

  // ── 17. KEYNOTE SCROLL-REVEAL, DOCK BOUNCE & TERMINAL MINIMIZE ───────────
  function initMotionPolish() {
    // Dock Bounce on click + Active Section Dot
    const dockItems = Array.from(document.querySelectorAll('.desktop-navbar .nav-item'));
    dockItems.forEach((item) => {
      item.addEventListener('click', () => {
        item.classList.remove('mac-dock-bouncing');
        void item.offsetWidth;
        item.classList.add('mac-dock-bouncing');
        setTimeout(() => item.classList.remove('mac-dock-bouncing'), 660);
      });
    });

    // Yellow traffic light Genie minimize on Terminal
    const termOverlay = document.getElementById('terminalOverlay');
    const yellowDot = termOverlay ? termOverlay.querySelector('.dot-yellow') : null;
    if (yellowDot && termOverlay) {
      yellowDot.setAttribute('title', 'Minimize to Dock');
      yellowDot.addEventListener('click', () => {
        termOverlay.classList.add('minimizing');
        setTimeout(() => {
          if (typeof window.closeTerminal === 'function') window.closeTerminal();
          termOverlay.classList.remove('minimizing');
        }, 380);
      });
    }

    // Staggered Apple Keynote Scroll-Reveal Cascade
    const revealTargets = Array.from(document.querySelectorAll(
      '.section-header, .mac-window-card, .stack-project-card, .category-card, .mac-widget, .exp-mac-window, .recruiter-card'
    ));
    if (revealTargets.length && 'IntersectionObserver' in window) {
      revealTargets.forEach((el, idx) => {
        if (el.closest('#home')) return;
        el.classList.add('mac-reveal');
        el.style.transitionDelay = `${(idx % 4) * 55}ms`;
      });

      const revObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

      revealTargets.forEach((el) => {
        if (el.classList.contains('mac-reveal')) revObs.observe(el);
      });
    }

    // Sync active dock dot with visible section on index.html
    const secMap = ['home', 'about', 'projects', 'skills', 'experience', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (secMap.length && dockItems.length && 'IntersectionObserver' in window) {
      const dockObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          dockItems.forEach((d) => {
            const href = d.getAttribute('href') || '';
            d.classList.toggle('mac-dock-active', href === `#${id}`);
          });
        });
      }, { rootMargin: '-35% 0px -50% 0px', threshold: 0 });
      secMap.forEach((s) => dockObs.observe(s));
    }
  }

  // ── 18. MACOS PREVIEW-STYLE RESUME VIEWER MODAL ─────────────────────────
  function initMacResumePreview() {
    if (document.getElementById('macResumeOverlay')) return;

    const DRIVE_ID = '1lHUpTwmB_lh70vVUDstkVhUbc4LURoE6';
    const PREVIEW_URL = `https://drive.google.com/file/d/${DRIVE_ID}/preview`;
    const VIEW_URL = `https://drive.google.com/file/d/${DRIVE_ID}/view?usp=drive_link`;
    const DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${DRIVE_ID}`;

    const overlay = document.createElement('div');
    overlay.id = 'macResumeOverlay';
    overlay.className = 'mac-resume-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('data-lenis-prevent', '');
    overlay.innerHTML = `
      <div class="mac-resume-modal" id="macResumeModal" role="dialog" aria-label="Resume Preview">
        <div class="mac-resume-toolbar">
          <div class="mac-resume-left">
            <div class="mac-window-dots">
              <button type="button" class="mac-dot dot-red" id="macResumeCloseDot" title="Close"></button>
              <button type="button" class="mac-dot dot-yellow" id="macResumeMinDot" title="Minimize"></button>
              <button type="button" class="mac-dot dot-green" id="macResumeExpDot" title="Expand"></button>
            </div>
            <div class="mac-resume-title">
              <i class="fa-solid fa-file-pdf" style="color:#f43f5e;"></i>
              <span>Pavan_Kumar_Gupta_CV.pdf — Preview</span>
            </div>
          </div>
          <div class="mac-resume-controls">
            <button type="button" class="mac-preview-btn" id="macResumeZoomOut" title="Zoom Out"><i class="fa-solid fa-minus"></i></button>
            <span class="mac-resume-zoom-val" id="macResumeZoomVal">100%</span>
            <button type="button" class="mac-preview-btn" id="macResumeZoomIn" title="Zoom In"><i class="fa-solid fa-plus"></i></button>
            <button type="button" class="mac-preview-btn" id="macResumeCopyBtn" title="Copy Resume Link"><i class="fa-solid fa-link"></i> Copy</button>
            <a class="mac-preview-btn" href="${VIEW_URL}" target="_blank" rel="noopener noreferrer" title="Open in Google Drive"><i class="fa-solid fa-arrow-up-right-from-square"></i> Tab</a>
            <a class="mac-preview-btn primary" href="${DOWNLOAD_URL}" target="_blank" rel="noopener noreferrer" title="Download PDF"><i class="fa-solid fa-download"></i> Download</a>
          </div>
        </div>
        <div class="mac-resume-viewport" data-lenis-prevent>
          <div class="mac-resume-frame-wrap" id="macResumeFrameWrap">
            <iframe class="mac-resume-iframe" id="macResumeIframe" title="Pavan Kumar Gupta Resume" loading="lazy"></iframe>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const modal = document.getElementById('macResumeModal');
    const iframe = document.getElementById('macResumeIframe');
    const frameWrap = document.getElementById('macResumeFrameWrap');
    const zoomVal = document.getElementById('macResumeZoomVal');
    let zoom = 1;

    function applyZoom() {
      if (frameWrap) frameWrap.style.transform = `scale(${zoom.toFixed(2)})`;
      if (zoomVal) zoomVal.textContent = `${Math.round(zoom * 100)}%`;
    }

    window.openMacResumePreview = function () {
      if (iframe && !iframe.getAttribute('src')) {
        iframe.setAttribute('src', PREVIEW_URL);
      }
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      if (typeof window.triggerDynamicIsland === 'function') {
        window.triggerDynamicIsland({
          icon: 'fa-solid fa-file-pdf',
          title: 'Preview · Resume.pdf',
          subtitle: 'Pavan Kumar Gupta CV'
        });
      }
    };

    window.closeMacResumePreview = function () {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    };

    document.getElementById('macResumeCloseDot')?.addEventListener('click', () => window.closeMacResumePreview());
    document.getElementById('macResumeMinDot')?.addEventListener('click', () => window.closeMacResumePreview());
    document.getElementById('macResumeExpDot')?.addEventListener('click', () => modal?.classList.toggle('expanded'));

    document.getElementById('macResumeZoomOut')?.addEventListener('click', () => {
      zoom = Math.max(0.75, zoom - 0.1);
      applyZoom();
    });
    document.getElementById('macResumeZoomIn')?.addEventListener('click', () => {
      zoom = Math.min(1.5, zoom + 0.1);
      applyZoom();
    });

    document.getElementById('macResumeCopyBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(VIEW_URL);
      if (typeof window.showMacNotification === 'function') {
        window.showMacNotification({ app: 'Preview', icon: 'fa-solid fa-link', title: 'Resume Link Copied', body: 'Ready to share with recruiters.' });
      }
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) window.closeMacResumePreview();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) window.closeMacResumePreview();
    });

    // Wire in-page Resume links to open Preview modal (except links inside the modal itself)
    document.querySelectorAll('a[href*="1lHUpTwmB_lh70vVUDstkVhUbc4LURoE6/view"]').forEach((lnk) => {
      if (lnk.closest('#macResumeOverlay')) return;
      lnk.addEventListener('click', (e) => {
        e.preventDefault();
        window.openMacResumePreview();
      });
    });
  }

  // ── 19. MACOS CENTER BEZEL HUD (BRIGHTNESS / PARTICLES / WALLPAPER OSD) ─
  function initMacBezelHud() {
    if (document.getElementById('macBezelHud')) return;

    const hud = document.createElement('div');
    hud.id = 'macBezelHud';
    hud.className = 'mac-bezel-hud';
    hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML = `
      <div class="mac-bezel-icon" id="macBezelIcon"><i class="fa-solid fa-sun"></i></div>
      <div class="mac-bezel-label" id="macBezelLabel">Aurora Glow</div>
      <div class="mac-bezel-bars" id="macBezelBars">${'<span></span>'.repeat(12)}</div>
    `;
    document.body.appendChild(hud);

    const iconEl = document.getElementById('macBezelIcon');
    const labelEl = document.getElementById('macBezelLabel');
    const barsEl = document.getElementById('macBezelBars');
    let timer = null;

    window.showMacBezelHud = function ({ icon = 'fa-solid fa-sun', label = 'Display', progress = null } = {}) {
      if (iconEl) iconEl.innerHTML = `<i class="${icon}"></i>`;
      if (labelEl) labelEl.textContent = label;
      if (barsEl) {
        if (typeof progress === 'number') {
          barsEl.style.display = 'grid';
          const lit = Math.round(Math.max(0, Math.min(1, progress)) * 12);
          Array.from(barsEl.children).forEach((b, i) => b.classList.toggle('on', i < lit));
        } else {
          barsEl.style.display = 'none';
        }
      }
      hud.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => hud.classList.remove('show'), 1400);
    };

    const range = document.getElementById('ccIntensityRange');
    if (range) {
      range.addEventListener('input', () => {
        const min = parseFloat(range.min || '45');
        const max = parseFloat(range.max || '140');
        const val = parseFloat(range.value || '100');
        window.showMacBezelHud({
          icon: 'fa-solid fa-sun',
          label: `Aurora ${Math.round(val)}%`,
          progress: (val - min) / (max - min)
        });
      });
    }

    const pBtn = document.getElementById('ccParticlesToggle');
    if (pBtn) {
      pBtn.addEventListener('click', () => {
        setTimeout(() => {
          const on = typeof window.getMacParticlesEnabled === 'function' ? window.getMacParticlesEnabled() : true;
          window.showMacBezelHud({
            icon: 'fa-solid fa-sparkles',
            label: on ? 'Particles · On' : 'Particles · Off',
            progress: on ? 1 : 0
          });
        }, 20);
      });
    }
  }

  // ── 20. MACOS LAUNCHPAD / IOS APP LIBRARY ───────────────────────────────
  function initMacLaunchpad() {
    if (document.getElementById('macLaunchpadOverlay')) return;

    const APPS = [
      { name: 'Siri AI', icon: 'fa-solid fa-wand-magic-sparkles', bg: 'linear-gradient(145deg,#a855f7,#ec4899)', act: () => window.toggleAIChatWindow?.() },
      { name: 'Terminal', icon: 'fa-solid fa-terminal', bg: 'linear-gradient(145deg,#34d399,#065f46)', act: () => window.openTerminal?.() },
      { name: 'Resume PDF', icon: 'fa-solid fa-file-pdf', bg: 'linear-gradient(145deg,#fb7185,#e11d48)', act: () => window.openMacResumePreview?.() },
      { name: 'Book a Call', icon: 'fa-solid fa-calendar-check', bg: 'linear-gradient(145deg,#38bdf8,#0284c7)', act: () => window.openMacBooking?.() },
      { name: 'Sticky Note', icon: 'fa-solid fa-note-sticky', bg: 'linear-gradient(145deg,#facc15,#ca8a04)', act: () => window.toggleMacStickyNote?.() },
      { name: 'Control Ctr', icon: 'fa-solid fa-sliders', bg: 'linear-gradient(145deg,#64748b,#1e293b)', act: () => toggleControlCenter() },
      { name: 'Spotlight', icon: 'fa-solid fa-magnifying-glass', bg: 'linear-gradient(145deg,#60a5fa,#2563eb)', act: () => window.openSpatialPalette?.() },
      { name: 'Lock Screen', icon: 'fa-solid fa-lock', bg: 'linear-gradient(145deg,#475569,#0f172a)', act: () => window.lockMacScreen?.() },
      { name: 'StandBy', icon: 'fa-solid fa-clock', bg: 'linear-gradient(145deg,#0f172a,#1e293b)', act: () => window.openIosStandBy?.() },
      { name: 'StarNote AI', icon: 'fa-solid fa-star', bg: 'linear-gradient(145deg,#818cf8,#4f46e5)', url: 'https://starnote-ai.vercel.app' },
      { name: 'TalkNow Chat', icon: 'fa-solid fa-comments', bg: 'linear-gradient(145deg,#2dd4bf,#0d9488)', url: 'https://chat-app-frontend-kappa-tan.vercel.app' },
      { name: 'Civic Eye', icon: 'fa-solid fa-eye', bg: 'linear-gradient(145deg,#fb923c,#ea580c)', url: 'https://smart-civic-eye.vercel.app' },
      { name: 'ArtSpace', icon: 'fa-solid fa-palette', bg: 'linear-gradient(145deg,#f472b6,#db2777)', url: 'https://artspacedrawing.vercel.app' },
      { name: 'GitHub', icon: 'fa-brands fa-github', bg: 'linear-gradient(145deg,#334155,#090d16)', url: 'https://github.com/Pavangupta05' },
      { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', bg: 'linear-gradient(145deg,#0ea5e9,#0369a1)', url: 'https://www.linkedin.com/in/pavan-kumar-gupta-837089290/' }
    ];

    const overlay = document.createElement('div');
    overlay.id = 'macLaunchpadOverlay';
    overlay.className = 'mac-launchpad-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('data-lenis-prevent', '');
    overlay.innerHTML = `
      <div class="mac-lp-search-wrap">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="text" id="macLpSearch" class="mac-lp-search" placeholder="Search apps & projects..." autocomplete="off">
      </div>
      <div class="mac-lp-grid" id="macLpGrid"></div>
    `;
    document.body.appendChild(overlay);

    const grid = document.getElementById('macLpGrid');
    const search = document.getElementById('macLpSearch');

    function renderApps(q = '') {
      const term = q.trim().toLowerCase();
      const filtered = APPS.filter((a) => a.name.toLowerCase().includes(term));
      grid.innerHTML = filtered.map((a, idx) => `
        <button type="button" class="mac-lp-app" data-lp-idx="${APPS.indexOf(a)}">
          <span class="mac-lp-icon" style="background:${a.bg};"><i class="${a.icon}"></i></span>
          <span class="mac-lp-label">${a.name}</span>
        </button>
      `).join('');

      grid.querySelectorAll('.mac-lp-app').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const app = APPS[parseInt(btn.getAttribute('data-lp-idx'), 10)];
          window.closeMacLaunchpad();
          if (app.act) app.act();
          else if (app.url) window.open(app.url, '_blank', 'noopener');
        });
      });
    }

    window.openMacLaunchpad = function () {
      if (search) search.value = '';
      renderApps('');
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      setTimeout(() => search?.focus(), 140);
    };

    window.closeMacLaunchpad = function () {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    };

    search?.addEventListener('input', () => renderApps(search.value));
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target === grid) window.closeMacLaunchpad();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) window.closeMacLaunchpad();
    });
  }

  // ── 21. APPLE CALENDAR-STYLE BOOKING SHEET ──────────────────────────────
  function initMacCalendarBooking() {
    if (document.getElementById('macBookingOverlay')) return;

    const days = [];
    const cur = new Date();
    while (days.length < 5) {
      cur.setDate(cur.getDate() + 1);
      if (cur.getDay() !== 0) {
        days.push(cur.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
      }
    }
    const slots = ['10:30 AM IST', '2:00 PM IST', '5:00 PM IST', '8:00 PM IST'];
    let selDay = days[0];
    let selSlot = slots[1];

    const overlay = document.createElement('div');
    overlay.id = 'macBookingOverlay';
    overlay.className = 'mac-booking-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="mac-booking-card" role="dialog" aria-label="Schedule a Call">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#f43f5e,#e11d48);display:grid;place-items:center;font-size:0.78rem;"><i class="fa-solid fa-calendar-days"></i></span>
            <strong style="font-size:0.92rem;">Schedule Intro Call · Pavan</strong>
          </div>
          <button type="button" class="mac-notif-mini-btn" id="macBookCloseBtn"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="mac-pop-title" style="margin-bottom:4px;">Select Day</div>
        <div class="mac-book-days" id="macBookDays">
          ${days.map((d, i) => `<button type="button" class="mac-book-chip${i === 0 ? ' active' : ''}" data-day="${d}">${d.replace(', ', '<br>')}</button>`).join('')}
        </div>
        <div class="mac-pop-title" style="margin:12px 0 4px;">Select Time Slot</div>
        <div class="mac-book-slots" id="macBookSlots">
          ${slots.map((s, i) => `<button type="button" class="mac-book-chip${i === 1 ? ' active' : ''}" data-slot="${s}">${s}</button>`).join('')}
        </div>
        <input type="text" id="macBookNote" class="mac-book-note" placeholder="Your Name / Role / Topic (optional)...">
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button type="button" class="mac-preview-btn" id="macBookEmailBtn" style="flex:1;justify-content:center;padding:9px;"><i class="fa-solid fa-envelope"></i> Email Invite</button>
          <button type="button" class="mac-preview-btn primary" id="macBookWaBtn" style="flex:1;justify-content:center;padding:9px;"><i class="fa-brands fa-whatsapp"></i> WhatsApp</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    window.openMacBooking = () => {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
    };
    window.closeMacBooking = () => {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    };

    document.getElementById('macBookCloseBtn')?.addEventListener('click', window.closeMacBooking);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) window.closeMacBooking(); });

    overlay.querySelectorAll('[data-day]').forEach((b) => {
      b.addEventListener('click', () => {
        selDay = b.getAttribute('data-day');
        overlay.querySelectorAll('[data-day]').forEach((x) => x.classList.toggle('active', x === b));
      });
    });
    overlay.querySelectorAll('[data-slot]').forEach((b) => {
      b.addEventListener('click', () => {
        selSlot = b.getAttribute('data-slot');
        overlay.querySelectorAll('[data-slot]').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    function buildMsg() {
      const note = document.getElementById('macBookNote')?.value.trim();
      return `Hi Pavan! I'd like to schedule an intro call on ${selDay} at ${selSlot}.${note ? ` (${note})` : ''}`;
    }

    document.getElementById('macBookEmailBtn')?.addEventListener('click', () => {
      const sub = encodeURIComponent(`Intro Call Request — ${selDay} (${selSlot})`);
      const body = encodeURIComponent(buildMsg());
      window.open(`mailto:pavangupta150605@gmail.com?subject=${sub}&body=${body}`, '_blank');
      window.closeMacBooking();
    });
    document.getElementById('macBookWaBtn')?.addEventListener('click', () => {
      window.open(`https://wa.me/918005872338?text=${encodeURIComponent(buildMsg())}`, '_blank', 'noopener');
      window.closeMacBooking();
    });
  }

  // ── 22. FLOATING MACOS STICKY NOTE / SCRATCHPAD ─────────────────────────
  function initMacStickyNote() {
    if (document.getElementById('macStickyNote')) return;

    const note = document.createElement('aside');
    note.id = 'macStickyNote';
    note.className = 'mac-sticky-note';
    note.setAttribute('aria-hidden', 'true');
    note.innerHTML = `
      <div class="mac-sticky-head" id="macStickyHead">
        <span><i class="fa-solid fa-note-sticky" style="margin-right:6px;"></i>Quick Note</span>
        <button type="button" class="mac-notif-mini-btn" id="macStickyCloseBtn" style="padding:2px 7px;"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <textarea id="macStickyText" class="mac-sticky-textarea" placeholder="Jot down interview notes, links, or feedback (auto-saved)..."></textarea>
      <div class="mac-sticky-foot">
        <span>Auto-saved locally</span>
        <button type="button" class="mac-notif-mini-btn" id="macStickyPitchBtn">Copy Pitch</button>
      </div>
    `;
    document.body.appendChild(note);

    const ta = document.getElementById('macStickyText');
    const saved = localStorage.getItem('mac_sticky_note');
    if (ta) {
      ta.value = saved !== null ? saved : 'Pavan Kumar Gupta — MERN + AI Full Stack Developer (JECRC 2027).';
      ta.addEventListener('input', () => localStorage.setItem('mac_sticky_note', ta.value));
    }

    window.toggleMacStickyNote = (force) => {
      const open = typeof force === 'boolean' ? force : !note.classList.contains('open');
      note.classList.toggle('open', open);
      note.setAttribute('aria-hidden', String(!open));
    };

    document.getElementById('macStickyCloseBtn')?.addEventListener('click', () => window.toggleMacStickyNote(false));
    document.getElementById('macStickyPitchBtn')?.addEventListener('click', () => {
      const pitch = 'Pavan Kumar Gupta — Full Stack & AI Developer | MERN, React, Node.js | github.com/Pavangupta05 | pavangupta150605@gmail.com';
      navigator.clipboard?.writeText(pitch);
      window.showMacNotification?.({ app: 'Notes', icon: 'fa-solid fa-note-sticky', title: 'Pitch Copied', body: 'Pavan summary copied to clipboard.' });
    });

    const head = document.getElementById('macStickyHead');
    let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
    head?.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      drag = true;
      const r = note.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY;
      ox = r.left; oy = r.top;
      note.style.right = 'auto';
      note.style.bottom = 'auto';
      note.style.left = `${ox}px`;
      note.style.top = `${oy}px`;
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag) return;
      note.style.left = `${Math.max(8, Math.min(window.innerWidth - 120, ox + e.clientX - sx))}px`;
      note.style.top = `${Math.max(38, Math.min(window.innerHeight - 100, oy + e.clientY - sy))}px`;
    });
    window.addEventListener('pointerup', () => { drag = false; });
  }

  // ── 23. BOTTOM PRIVACY POLICY LINE & MODAL ──────────────────────────────
  function initMacPrivacyFooter() {
    if (document.getElementById('macPrivacyFooter')) return;

    const footer = document.createElement('footer');
    footer.id = 'macPrivacyFooter';
    footer.className = 'mac-privacy-footer';
    footer.innerHTML = `
      <span>© ${new Date().getFullYear()} Pavan Kumar Gupta</span>
      <span>·</span>
      <span>Privacy-first portfolio — no tracking cookies or ads.</span>
      <span>·</span>
      <button type="button" class="mac-privacy-link" id="macPrivacyOpenBtn">Privacy Policy</button>
    `;

    const lastSection = Array.from(document.querySelectorAll('section')).pop();
    if (lastSection && lastSection.parentNode) {
      lastSection.parentNode.insertBefore(footer, lastSection.nextSibling);
    } else {
      document.body.appendChild(footer);
    }

    const overlay = document.createElement('div');
    overlay.id = 'macPrivacyOverlay';
    overlay.className = 'mac-booking-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="mac-booking-card" role="dialog" aria-label="Privacy Policy" style="max-width:480px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#38bdf8,#2563eb);display:grid;place-items:center;font-size:0.78rem;"><i class="fa-solid fa-shield-halved"></i></span>
            <strong style="font-size:0.94rem;">Privacy Policy</strong>
          </div>
          <button type="button" class="mac-notif-mini-btn" id="macPrivacyCloseBtn"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;font-size:0.79rem;line-height:1.5;color:#cbd5e1;">
          <p style="margin:0;"><strong style="color:#fff;">Zero Ad Tracking:</strong> This portfolio does not use advertising trackers, third-party analytics cookies, or sell visitor data.</p>
          <p style="margin:0;"><strong style="color:#fff;">Local Preferences:</strong> Selected wallpapers, custom uploaded wallpaper images, Dock icon styles, and Sticky Note text stay strictly in your browser's <code>localStorage</code> and never leave your device.</p>
          <p style="margin:0;"><strong style="color:#fff;">Contact &amp; Voice:</strong> Messages or call requests you submit are used only to respond to you. Siri voice input only activates when you tap the mic button.</p>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const open = () => {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
    };
    const close = () => {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
    };

    document.getElementById('macPrivacyOpenBtn')?.addEventListener('click', open);
    document.getElementById('macPrivacyCloseBtn')?.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
  }

  // ── 24. MACOS DOCK STACK FAN-OUT (PROJECTS STACK) ───────────────────────
  function initMacDockStack() {
    if (document.getElementById('macDockStackBackdrop')) return;
    const projDockBtn = document.querySelector('.desktop-navbar .nav-icon-link[data-page="projects"]');
    if (!projDockBtn) return;

    const STACK_ITEMS = [
      { title: 'All Projects ↓', sub: 'Scroll to section', icon: 'fa-solid fa-layer-group', bg: 'linear-gradient(135deg,#38bdf8,#2563eb)', section: true },
      { title: 'StarNote AI', sub: 'Smart Study Platform', icon: 'fa-solid fa-star', bg: 'linear-gradient(135deg,#818cf8,#4f46e5)', url: 'https://starnote-ai.vercel.app' },
      { title: 'TalkNow Chat', sub: 'Socket.io Real-Time', icon: 'fa-solid fa-comments', bg: 'linear-gradient(135deg,#2dd4bf,#0d9488)', url: 'https://chat-app-frontend-kappa-tan.vercel.app' },
      { title: 'Smart Civic Eye', sub: 'AI Civic Reporting', icon: 'fa-solid fa-eye', bg: 'linear-gradient(135deg,#fb923c,#ea580c)', url: 'https://smart-civic-eye.vercel.app' },
      { title: 'ArtSpace', sub: 'Interactive Canvas', icon: 'fa-solid fa-palette', bg: 'linear-gradient(135deg,#f472b6,#db2777)', url: 'https://artspacedrawing.vercel.app' },
      { title: 'Weather App', sub: 'Live Forecast UI', icon: 'fa-solid fa-cloud-sun', bg: 'linear-gradient(135deg,#60a5fa,#0284c7)', url: 'https://weather-app-snowy-sigma-22.vercel.app' },
      { title: 'Pomodoro Timer', sub: 'Focus & Productivity', icon: 'fa-solid fa-clock', bg: 'linear-gradient(135deg,#f43f5e,#be123c)', url: 'https://pomodoro-timer-ten-ashen.vercel.app' },
      { title: 'Portfolio OS', sub: 'GitHub Source', icon: 'fa-brands fa-github', bg: 'linear-gradient(135deg,#475569,#0f172a)', url: 'https://github.com/Pavangupta05/portfolio' }
    ];

    const backdrop = document.createElement('div');
    backdrop.id = 'macDockStackBackdrop';
    backdrop.className = 'mac-dock-stack-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const stack = document.createElement('div');
    stack.id = 'macDockStack';
    stack.className = 'mac-dock-stack';

    const isMobile = () => window.innerWidth <= 640;

    stack.innerHTML = STACK_ITEMS.map((item, idx) => {
      return `
        <button type="button" class="mac-stack-item" data-stack-idx="${idx}" style="transition-delay:${idx * 26}ms;">
          <span class="mac-stack-ic" style="background:${item.bg};"><i class="${item.icon}"></i></span>
          <span class="mac-stack-copy">
            <strong>${item.title}</strong>
            <small>${item.sub}</small>
          </span>
        </button>
      `;
    }).join('');

    backdrop.appendChild(stack);
    document.body.appendChild(backdrop);

    function layoutArc() {
      const r = projDockBtn.getBoundingClientRect();
      if (!isMobile()) {
        const clampedX = Math.max(150, Math.min(window.innerWidth - 150, r.left + r.width * 0.5));
        stack.style.left = `${clampedX}px`;
      } else {
        stack.style.left = '50%';
      }

      const nodes = Array.from(stack.querySelectorAll('.mac-stack-item'));
      nodes.forEach((node, i) => {
        if (isMobile()) {
          const sx = (i % 2 === 0 ? -4 : 4);
          const sy = -(i * 44);
          const rot = (i % 2 === 0 ? -1.2 : 1.2);
          node.style.setProperty('--sx', `${sx}px`);
          node.style.setProperty('--sy', `${sy}px`);
          node.style.setProperty('--srot', `${rot}deg`);
        } else {
          // Authentic curved macOS Dock Stack fan-out arc
          const progress = i / (nodes.length - 1);
          const sx = Math.sin(progress * Math.PI * 0.85) * 34;
          const sy = -(i * 45);
          const rot = progress * 7 - 2;
          node.style.setProperty('--sx', `${sx.toFixed(1)}px`);
          node.style.setProperty('--sy', `${sy}px`);
          node.style.setProperty('--srot', `${rot.toFixed(1)}deg`);
        }
      });
    }

    function toggleStack(force) {
      const open = typeof force === 'boolean' ? force : !backdrop.classList.contains('open');
      if (open) layoutArc();
      backdrop.classList.toggle('open', open);
      backdrop.setAttribute('aria-hidden', String(!open));
    }

    projDockBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleStack();
    });

    stack.querySelectorAll('.mac-stack-item').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = STACK_ITEMS[parseInt(btn.getAttribute('data-stack-idx'), 10)];
        toggleStack(false);
        if (item.section) {
          scrollToSection('#projects', 'projects.html');
        } else if (item.url) {
          window.open(item.url, '_blank', 'noopener');
        }
      });
    });

    backdrop.addEventListener('click', () => toggleStack(false));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) toggleStack(false);
    });
  }

  // ── 25. MACOS DESKTOP ICONS & TRAFFIC-LIGHT WINDOW COLLAPSE ─────────────
  function initMacDesktopIconsAndLights() {
    // Green dot expand on Terminal
    const termOverlay = document.getElementById('terminalOverlay');
    const termWin = termOverlay?.querySelector('.terminal-window');
    const termGreen = termOverlay?.querySelector('.dot-green');
    if (termGreen && termWin) {
      termGreen.setAttribute('title', 'Toggle Full Size');
      termGreen.addEventListener('click', () => {
        termWin.classList.toggle('mac-term-maximized');
      });
    }

    // Double-click titlebar to collapse/shade macOS window cards
    document.querySelectorAll('.mac-window-titlebar').forEach((bar) => {
      bar.addEventListener('dblclick', (e) => {
        if (e.target.closest('button')) return;
        const card = bar.closest('.mac-window-card, .exp-mac-window, .edu-mac-window');
        if (card) card.classList.toggle('mac-win-minimized');
      });
    });

    // Top-right macOS Desktop Icons on #home (desktop-only, never on mobile/touch)
    const home = document.getElementById('home');
    const isTouchOnly = window.matchMedia && window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(any-pointer: fine)').matches;
    if (!home || document.getElementById('macDesktopIcons') || window.innerWidth <= 1024 || isTouchOnly) return;

    const ICONS = [
      { label: 'Macintosh HD', icon: 'fa-solid fa-hard-drive', bg: 'linear-gradient(145deg,#94a3b8,#475569)', act: () => window.openMacAboutDialog?.() },
      { label: 'Projects', icon: 'fa-solid fa-folder', bg: 'linear-gradient(145deg,#60b8ff,#0284c7)', act: () => scrollToSection('#projects', 'projects.html') },
      { label: 'Resume.pdf', icon: 'fa-solid fa-file-pdf', bg: 'linear-gradient(145deg,#fb7185,#e11d48)', act: () => window.openMacResumePreview?.() },
      { label: 'GitHub', icon: 'fa-brands fa-github', bg: 'linear-gradient(145deg,#334155,#090d16)', act: () => window.open('https://github.com/Pavangupta05', '_blank', 'noopener') }
    ];

    const wrap = document.createElement('div');
    wrap.id = 'macDesktopIcons';
    wrap.className = 'mac-desktop-icons';
    wrap.innerHTML = ICONS.map((ic, i) => `
      <button type="button" class="mac-desk-icon" data-desk-idx="${i}" title="Double-click to open ${ic.label}">
        <span class="mac-desk-glyph" style="background:${ic.bg};"><i class="${ic.icon}"></i></span>
        <span class="mac-desk-label">${ic.label}</span>
      </button>
    `).join('');
    home.appendChild(wrap);

    const btns = Array.from(wrap.querySelectorAll('.mac-desk-icon'));
    btns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btns.forEach((b) => b.classList.toggle('selected', b === btn));
      });
      btn.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        const item = ICONS[parseInt(btn.getAttribute('data-desk-idx'), 10)];
        item?.act?.();
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.mac-desk-icon')) {
        btns.forEach((b) => b.classList.remove('selected'));
      }
    });
  }

  // ── 26. IOS STANDBY MODE (RESPONSIVE FULL-SCREEN WIDGET CLOCK) ───────────
  function initIosStandByMode() {
    if (document.getElementById('iosStandByOverlay')) return;

    const WIDGETS = [
      {
        tag: 'CAREER · AVAILABILITY',
        title: 'Open to SDE / Full-Stack',
        sub: 'Jaipur, IN · Remote · Immediate',
        ctaLabel: 'Schedule Intro Call',
        ctaAct: () => { window.closeIosStandBy(); window.openMacBooking?.(); }
      },
      {
        tag: 'FEATURED PROJECT',
        title: 'StarNote AI',
        sub: 'AI-Powered Smart Study Platform (MERN + Gemini)',
        ctaLabel: 'Open Live App',
        ctaAct: () => window.open('https://starnote-ai.vercel.app', '_blank', 'noopener')
      },
      {
        tag: 'DEVELOPER TELEMETRY',
        title: 'MERN + AI Full-Stack',
        sub: '7+ Production Apps · JECRC B.Tech IT (2023–2027)',
        ctaLabel: 'Preview Resume PDF',
        ctaAct: () => { window.closeIosStandBy(); window.openMacResumePreview?.(); }
      }
    ];

    let wIdx = 0;
    let tickTimer = null;

    const overlay = document.createElement('div');
    overlay.id = 'iosStandByOverlay';
    overlay.className = 'ios-standby-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="ios-standby-bar">
        <div class="ios-sb-tones" aria-label="StandBy Color Tone">
          <button type="button" class="ios-sb-tone-dot active" data-sb-tone="default" style="background:linear-gradient(135deg,#38bdf8,#a855f7);" title="Spatial Blue"></button>
          <button type="button" class="ios-sb-tone-dot" data-sb-tone="night-red" style="background:#ff453a;" title="iOS Night Red"></button>
        </div>
        <button type="button" class="ios-sb-pill" id="iosSbCloseBtn"><i class="fa-solid fa-xmark"></i> Exit StandBy</button>
      </div>
      <div class="ios-sb-stage">
        <div class="ios-sb-clock-pane">
          <div class="ios-sb-date" id="iosSbDate"></div>
          <div class="ios-sb-time-row">
            <div class="ios-sb-time" id="iosSbTime"></div>
            <div class="ios-sb-ampm" id="iosSbAmPm"></div>
          </div>
        </div>
        <div class="ios-sb-widget-pane" id="iosSbSwipeArea">
          <div class="ios-sb-widget" id="iosSbWidgetCard"></div>
          <div class="ios-sb-dots" id="iosSbDots">
            ${WIDGETS.map((_, i) => `<button type="button" class="${i === 0 ? 'active' : ''}" data-sb-dot="${i}" aria-label="Widget ${i + 1}"></button>`).join('')}
          </div>
        </div>
      </div>
      <div style="text-align:center;font-size:0.7rem;opacity:0.55;">Swipe or tap dots to switch widget · Press Esc to exit</div>
    `;
    document.body.appendChild(overlay);

    const dateEl = document.getElementById('iosSbDate');
    const timeEl = document.getElementById('iosSbTime');
    const ampmEl = document.getElementById('iosSbAmPm');
    const cardEl = document.getElementById('iosSbWidgetCard');
    const dotsWrap = document.getElementById('iosSbDots');

    function updateStandByClock() {
      const now = new Date();
      if (dateEl) {
        dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      }
      if (timeEl) {
        const hrs24 = now.getHours();
        const hrs12 = hrs24 % 12 || 12;
        const mins = String(now.getMinutes()).padStart(2, '0');
        timeEl.textContent = `${hrs12}:${mins}`;
        if (ampmEl) ampmEl.textContent = hrs24 >= 12 ? 'PM' : 'AM';
      }
    }

    function renderWidget(idx) {
      wIdx = (idx + WIDGETS.length) % WIDGETS.length;
      const w = WIDGETS[wIdx];
      if (cardEl) {
        cardEl.innerHTML = `
          <div style="font-size:0.68rem;font-weight:750;letter-spacing:0.08em;opacity:0.75;">${w.tag}</div>
          <div>
            <div style="font-size:clamp(1.15rem,2.6vw,1.45rem);font-weight:760;line-height:1.18;">${w.title}</div>
            <div style="font-size:0.82rem;opacity:0.8;margin-top:5px;">${w.sub}</div>
          </div>
          <div>
            <button type="button" class="ios-sb-pill" id="iosSbCtaBtn">${w.ctaLabel} <i class="fa-solid fa-arrow-right"></i></button>
          </div>
        `;
        document.getElementById('iosSbCtaBtn')?.addEventListener('click', w.ctaAct);
      }
      dotsWrap?.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === wIdx));
    }

    window.openIosStandBy = function () {
      updateStandByClock();
      renderWidget(wIdx);
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      clearInterval(tickTimer);
      tickTimer = setInterval(updateStandByClock, 1000);
    };

    window.closeIosStandBy = function () {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      clearInterval(tickTimer);
    };

    document.getElementById('iosSbCloseBtn')?.addEventListener('click', window.closeIosStandBy);
    dotsWrap?.querySelectorAll('[data-sb-dot]').forEach((b) => {
      b.addEventListener('click', () => renderWidget(parseInt(b.getAttribute('data-sb-dot'), 10)));
    });

    overlay.querySelectorAll('[data-sb-tone]').forEach((t) => {
      t.addEventListener('click', () => {
        const tone = t.getAttribute('data-sb-tone');
        overlay.classList.toggle('night-red', tone === 'night-red');
        overlay.querySelectorAll('[data-sb-tone]').forEach((x) => x.classList.toggle('active', x === t));
      });
    });

    let sx = 0;
    const swipeArea = document.getElementById('iosSbSwipeArea');
    swipeArea?.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) sx = e.touches[0].clientX;
    }, { passive: true });
    swipeArea?.addEventListener('touchend', (e) => {
      if (!sx || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = 0;
      if (Math.abs(dx) > 40) renderWidget(dx < 0 ? wIdx + 1 : wIdx - 1);
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) window.closeIosStandBy();
    });
  }

  function initAll() {
    initAdaptiveViewportEngine();
    injectMacMenuBar();
    injectControlCenter();
    enhanceMacWindows();
    createPaletteModal();
    initSiriAssistant();
    initMacDockMagnification();
    initInteractiveContact();
    initModernExperienceTabs();
    initAppleAndDesktopMenus();
    initTerminalLaunchOrigin();
    initMacAppSwitcher();
    initMacDesktopWidgets();
    initMacNotifications();
    initMacMenuBarExtras();
    initMacLockScreen();
    initMacDynamicIsland();
    initMotionPolish();
    initMacResumePreview();
    initMacBezelHud();
    initMacLaunchpad();
    initMacCalendarBooking();
    initMacStickyNote();
    initMacPrivacyFooter();
    initMacDockStack();
    initMacDesktopIconsAndLights();
    initIosStandByMode();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
