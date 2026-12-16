/**
 * macOS Icon & UI Style Controller (Normal / Dark / Liquid Glass)
 * Replaces legacy light mode with authentic macOS icon & surface appearances.
 */
const VALID_ICON_STYLES = ['normal', 'dark', 'liquid'];

function updateAboutPhotos() {
  // Portrait removed per user request; kept as safe no-op for compatibility
}

function getMacIconStyle() {
  const saved = localStorage.getItem('mac_icon_style');
  return VALID_ICON_STYLES.includes(saved) ? saved : 'normal';
}

function setMacIconStyle(style) {
  const next = VALID_ICON_STYLES.includes(style) ? style : 'normal';
  document.documentElement.setAttribute('data-icon-style', next);
  document.documentElement.classList.remove('light-mode');
  if (document.body) {
    document.body.setAttribute('data-icon-style', next);
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
  }
  localStorage.setItem('mac_icon_style', next);
  window.dispatchEvent(new CustomEvent('mac:iconstylechange', { detail: { style: next } }));
}

function toggleTheme() {
  const current = getMacIconStyle();
  const nextIdx = (VALID_ICON_STYLES.indexOf(current) + 1) % VALID_ICON_STYLES.length;
  setMacIconStyle(VALID_ICON_STYLES[nextIdx]);
}

function updateThemeIcons() {
  // Kept for compatibility
}

// Apply saved icon style immediately before first paint
(function applyEarlyIconStyle() {
  const style = getMacIconStyle();
  document.documentElement.setAttribute('data-icon-style', style);
  document.documentElement.classList.remove('light-mode');
})();

window.setMacIconStyle = setMacIconStyle;
window.getMacIconStyle = getMacIconStyle;
window.toggleTheme = toggleTheme;
window.updateThemeIcons = updateThemeIcons;
window.updateAboutPhotos = updateAboutPhotos;

function initTheme() {
  setMacIconStyle(getMacIconStyle());
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initTheme);
} else {
  initTheme();
}

// Page Transition Logic
function initPageTransitions() {
  const overlay = document.querySelector('.page-transition-overlay');
  if (overlay) {
    requestAnimationFrame(() => {
      overlay.classList.add('fade-out');
    });
  }

  document.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (
        href &&
        href.endsWith('.html') &&
        !link.hasAttribute('download') &&
        link.target !== '_blank'
      ) {
        e.preventDefault();
        if (overlay) {
          overlay.classList.remove('fade-out');
          setTimeout(() => {
            window.location.href = href;
          }, 300);
        } else {
          window.location.href = href;
        }
      }
    });
  });
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initPageTransitions);
} else {
  initPageTransitions();
}
