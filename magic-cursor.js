/**
 * Authentic MacBook (macOS Sequoia / Sonoma) Cursor
 * - Default: Crisp black arrow pointer with white outline & soft macOS shadow
 * - Interactive: Classic macOS white-glove pointing hand on links, buttons & dock icons
 * - Text Inputs: Crisp macOS I-beam cursor
 * - Zero-lag pointer tracking + subtle trackpad click compression
 */
function initMacCursor() {
  // Clean up any legacy circle/trail cursor elements
  document.querySelectorAll(
    '.cursor, .cursor-follower, #magic-cursor, .magic-trail-dot, .cuberto-cursor, .smooth-cursor-dot, .smooth-cursor-ring, .mc-ring, #macOsCursor'
  ).forEach(el => el.remove());

  const isCoarseOnly = window.matchMedia &&
    window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(any-pointer: fine)').matches;
  if (isCoarseOnly || window.innerWidth <= 768) return;

  // Hide native Windows/OS cursor on fine pointers so macOS cursor is consistent
  const styleId = 'macCursorHideStyle';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      @media (any-pointer: fine) {
        *, *::before, *::after {
          cursor: none !important;
        }
      }
      #macOsCursor {
        position: fixed;
        top: 0;
        left: 0;
        pointer-events: none;
        z-index: 2147483647;
        will-change: transform;
        opacity: 0;
        transition: opacity 0.12s ease;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.36));
      }
      #macOsCursor.visible {
        opacity: 1;
      }
      #macOsCursorInner {
        transform-origin: 3px 3px;
        transition: transform 0.08s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #macOsCursor.pressed #macOsCursorInner {
        transform: scale(0.9);
      }
      #macOsCursor svg {
        display: block;
      }
    `;
    document.head.appendChild(style);
  }

  // Exact compact MacBook-sized macOS SVG shapes + hotspot offsets
  const CURSORS = {
    arrow: {
      ox: 2,
      oy: 2,
      svg: `<svg width="17" height="19" viewBox="0 0 24 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.5 2.2V20.6L8.2 15.9L11.4 22.8L14.2 21.5L11.0 14.7L17.4 14.5L3.5 2.2Z" fill="#0B0B0D" stroke="#FFFFFF" stroke-width="2.0" stroke-linejoin="round"/>
      </svg>`
    },
    pointer: {
      ox: 7,
      oy: 2,
      svg: `<svg width="18" height="20" viewBox="0 0 24 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.2 2.4C8.2 2.4 7.5 3.1 7.5 4.1V12.0L5.6 10.3C4.8 9.6 3.6 9.7 3.0 10.5C2.5 11.2 2.6 12.2 3.3 12.9L8.2 18.6C9.1 19.7 10.3 20.5 11.8 20.5H15.8C18.1 20.5 19.6 18.8 19.6 16.4V10.8C19.6 9.9 18.9 9.2 18.0 9.2C17.6 9.2 17.2 9.4 16.9 9.7C16.7 8.9 16.0 8.4 15.2 8.4C14.7 8.4 14.3 8.6 14.0 8.9C13.8 8.2 13.1 7.7 12.3 7.7C11.8 7.7 11.3 7.9 11.0 8.3V4.1C11.0 3.1 10.2 2.4 9.2 2.4Z" fill="#FFFFFF" stroke="#0B0B0D" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
      </svg>`
    },
    ibeam: {
      ox: 6,
      oy: 9,
      svg: `<svg width="12" height="18" viewBox="0 0 16 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 3.5H11.5M4.5 20.5H11.5M8 3.5V20.5" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M4.5 3.5H11.5M4.5 20.5H11.5M8 3.5V20.5" stroke="#0B0B0D" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    }
  };

  const cursorEl = document.createElement('div');
  cursorEl.id = 'macOsCursor';
  const innerEl = document.createElement('div');
  innerEl.id = 'macOsCursorInner';
  innerEl.innerHTML = CURSORS.arrow.svg;
  cursorEl.appendChild(innerEl);
  document.body.appendChild(cursorEl);

  let currentMode = 'arrow';
  let mouseX = -100;
  let mouseY = -100;

  function setMode(mode) {
    if (mode === currentMode) return;
    currentMode = mode;
    innerEl.innerHTML = CURSORS[mode].svg;
    positionCursor();
  }

  function positionCursor() {
    const spec = CURSORS[currentMode];
    cursorEl.style.transform = `translate3d(${mouseX - spec.ox}px, ${mouseY - spec.oy}px, 0)`;
  }

  function detectMode(target) {
    if (!target || !target.closest) return 'arrow';
    if (target.closest('input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]')) {
      return 'ibeam';
    }
    if (target.closest('a, button, [role="button"], [onclick], .btn, .nav-icon-link, .nav-theme-circle-btn, .nav-cmd-pill, .project-filter-pill, .skill-pill-item, .browser-mockup, .cert-img-wrapper, .mac-dot, .traffic-dot, .spatial-cmd-item, .year-pill, .arch-node-card, select, label[for]')) {
      return 'pointer';
    }
    return 'arrow';
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      cursorEl.classList.remove('visible');
      return;
    }
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!cursorEl.classList.contains('visible')) {
      cursorEl.classList.add('visible');
    }
    setMode(detectMode(e.target));
    positionCursor();
  }, { passive: true });

  window.addEventListener('pointerdown', () => {
    cursorEl.classList.add('pressed');
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    cursorEl.classList.remove('pressed');
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursorEl.classList.remove('visible');
  });

  document.addEventListener('mouseenter', () => {
    cursorEl.classList.add('visible');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMacCursor);
} else {
  initMacCursor();
}
