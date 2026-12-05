export type MobileMenuStyle = 'drawer' | 'dropdown';
export type PreviewTheme = 'light' | 'dark';

export interface SandboxConfig {
  menuStyle: MobileMenuStyle;
  theme: PreviewTheme;
  sticky: boolean;
}

export function generateHtmlCode(config: SandboxConfig): string {
  const isDrawer = config.menuStyle === 'drawer';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Responsive Navigation Bar</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="${config.theme === 'dark' ? 'theme-dark' : 'theme-light'}">
  <header class="site-header${config.sticky ? ' is-sticky' : ''}">
    <div class="header-inner">
      <a href="#home" class="brand">Northline</a>

      <nav class="desktop-nav" aria-label="Primary navigation">
        <a href="#projects" class="nav-link is-active">Projects</a>
        <a href="#practice" class="nav-link">Practice</a>
        <a href="#journal" class="nav-link">Journal</a>
        <a href="#contact" class="nav-link">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="#contact" class="primary-cta">Book Consultation</a>
        <button
          type="button"
          class="menu-toggle"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Open navigation menu"
        >
          <span class="hamburger-box" aria-hidden="true">
            <span class="hamburger-line line-top"></span>
            <span class="hamburger-line line-mid"></span>
            <span class="hamburger-line line-bot"></span>
          </span>
        </button>
      </div>
    </div>
${
  isDrawer
    ? ''
    : `
    <nav id="mobile-menu" class="mobile-dropdown" aria-label="Mobile navigation" hidden>
      <a href="#projects" class="mobile-link is-active">Projects</a>
      <a href="#practice" class="mobile-link">Practice</a>
      <a href="#journal" class="mobile-link">Journal</a>
      <a href="#contact" class="mobile-link">Contact</a>
      <a href="#contact" class="mobile-cta">Book Consultation</a>
    </nav>`
}
  </header>
${
  isDrawer
    ? `
  <div class="drawer-backdrop" hidden></div>
  <nav id="mobile-menu" class="mobile-drawer" aria-label="Mobile navigation" hidden>
    <div class="drawer-header">
      <span class="brand">Northline</span>
      <button type="button" class="drawer-close" aria-label="Close navigation menu">
        &times;
      </button>
    </div>
    <div class="drawer-links">
      <a href="#projects" class="mobile-link is-active">Projects</a>
      <a href="#practice" class="mobile-link">Practice</a>
      <a href="#journal" class="mobile-link">Journal</a>
      <a href="#contact" class="mobile-link">Contact</a>
    </div>
    <a href="#contact" class="mobile-cta">Book Consultation</a>
  </nav>`
    : ''
}
  <main class="page-content">
    <h1>Architectural Clarity Across Every Screen</h1>
    <p>Resize the viewport below 768px to inspect the mobile menu transition.</p>
  </main>

  <script src="script.js"></script>
</body>
</html>`;
}

export function generateCssCode(config: SandboxConfig): string {
  const isDark = config.theme === 'dark';
  const isDrawer = config.menuStyle === 'drawer';

  return `:root {
  --bg: ${isDark ? '#0a0a0a' : '#fafafa'};
  --surface: ${isDark ? '#141414' : '#ffffff'};
  --border: ${isDark ? '#262626' : '#e4e4e7'};
  --text: ${isDark ? '#f5f5f5' : '#18181b'};
  --muted: ${isDark ? '#a1a1aa' : '#52525b'};
  --accent: #1d4ed8;
  --cta-bg: ${isDark ? '#ffffff' : '#18181b'};
  --cta-text: ${isDark ? '#0a0a0a' : '#ffffff'};
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
}

.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  z-index: 40;
}
${
  config.sticky
    ? `
.site-header.is-sticky {
  position: sticky;
  top: 0;
}`
    : ''
}

.header-inner {
  max-width: 1200px;
  height: 64px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.brand {
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
  text-decoration: none;
  white-space: nowrap;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-link {
  position: relative;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--muted);
  text-decoration: none;
  white-space: nowrap;
  padding: 4px 0;
  transition: color 150ms var(--ease);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--text);
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 180ms var(--ease);
}

.nav-link.is-active::after,
.nav-link:hover::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.primary-cta {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  background: var(--cta-bg);
  color: var(--cta-text);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 150ms var(--ease);
}

.primary-cta:hover {
  opacity: 0.88;
}

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
}

.hamburger-box {
  position: relative;
  width: 18px;
  height: 14px;
  display: block;
}

.hamburger-line {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  background: currentColor;
  border-radius: 1px;
  transition: transform 180ms var(--ease), opacity 150ms ease;
}

.line-top { top: 0; }
.line-mid { top: 6px; }
.line-bot { top: 12px; }

.menu-toggle[aria-expanded="true"] .line-top {
  transform: translateY(6px) rotate(45deg);
}

.menu-toggle[aria-expanded="true"] .line-mid {
  opacity: 0;
}

.menu-toggle[aria-expanded="true"] .line-bot {
  transform: translateY(-6px) rotate(-45deg);
}
${
  isDrawer
    ? `
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  opacity: 0;
  transition: opacity 180ms var(--ease);
  z-index: 45;
}

.drawer-backdrop.is-open {
  opacity: 1;
}

.mobile-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(320px, 85vw);
  background: var(--surface);
  border-left: 1px solid var(--border);
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform: translateX(100%);
  transition: transform 200ms var(--ease);
  z-index: 50;
}

.mobile-drawer.is-open {
  transform: translateX(0);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.drawer-close {
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: transparent;
  color: var(--text);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.drawer-links {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 16px;
  margin-bottom: auto;
}`
    : `
.mobile-dropdown {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 24px 20px;
  border-top: 1px solid var(--border);
  background: var(--surface);
  transform: translateY(-8px);
  opacity: 0;
  transition: transform 180ms var(--ease), opacity 180ms var(--ease);
}

.mobile-dropdown.is-open {
  transform: translateY(0);
  opacity: 1;
}`
}

.mobile-link {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 0 12px;
  border-radius: 8px;
  color: var(--muted);
  text-decoration: none;
  font-weight: 500;
}

.mobile-link.is-active {
  background: ${isDark ? '#1f1f23' : '#f4f4f5'};
  color: var(--text);
}

.mobile-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  margin-top: 12px;
  border-radius: 8px;
  background: var(--cta-bg);
  color: var(--cta-text);
  font-weight: 500;
  text-decoration: none;
}

.page-content {
  max-width: 1200px;
  margin: 64px auto;
  padding: 0 24px;
}

@media (max-width: 768px) {
  .desktop-nav,
  .primary-cta {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
  }
}`;
}

export function generateJsCode(config: SandboxConfig): string {
  const isDrawer = config.menuStyle === 'drawer';

  return `const toggleBtn = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
${
  isDrawer
    ? `const backdrop = document.querySelector('.drawer-backdrop');
const closeBtn = document.querySelector('.drawer-close');`
    : ''
}
const mobileLinks = mobileMenu.querySelectorAll('a');

function openMenu() {
  toggleBtn.setAttribute('aria-expanded', 'true');
  toggleBtn.setAttribute('aria-label', 'Close navigation menu');
  mobileMenu.hidden = false;
${isDrawer ? `  backdrop.hidden = false;\n  document.body.style.overflow = 'hidden';` : ''}
  requestAnimationFrame(() => {
    mobileMenu.classList.add('is-open');
${isDrawer ? `    backdrop.classList.add('is-open');` : ''}
  });
}

function closeMenu(restoreFocus = false) {
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.setAttribute('aria-label', 'Open navigation menu');
  mobileMenu.classList.remove('is-open');
${isDrawer ? `  backdrop.classList.remove('is-open');\n  document.body.style.overflow = '';` : ''}

  setTimeout(() => {
    if (toggleBtn.getAttribute('aria-expanded') === 'false') {
      mobileMenu.hidden = true;
${isDrawer ? `      backdrop.hidden = true;` : ''}
    }
  }, 200);

  if (restoreFocus) {
    toggleBtn.focus();
  }
}

toggleBtn.addEventListener('click', () => {
  const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
  isExpanded ? closeMenu() : openMenu();
});
${
  isDrawer
    ? `
closeBtn.addEventListener('click', () => closeMenu(true));
backdrop.addEventListener('click', () => closeMenu());`
    : ''
}

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
    closeMenu(true);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && toggleBtn.getAttribute('aria-expanded') === 'true') {
    closeMenu();
  }
});`;
}

export function generateCombinedHtml(config: SandboxConfig): string {
  const css = generateCssCode(config);
  const js = generateJsCode(config);
  const html = generateHtmlCode(config);

  return html
    .replace('  <link rel="stylesheet" href="styles.css" />', `  <style>\n${css}\n  </style>`)
    .replace('  <script src="script.js"></script>', `  <script>\n${js}\n  </script>`);
}
