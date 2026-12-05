import {useEffect, useState} from 'react';
import {Building2, Monitor, Smartphone, Tablet, X} from 'lucide-react';
import type {MobileMenuStyle, PreviewTheme, SandboxConfig} from '../data/navTemplates';

interface ViewportSandboxProps {
  config: SandboxConfig;
  onConfigChange: (next: SandboxConfig) => void;
}

type PreviewRoute = 'projects' | 'practice' | 'journal' | 'contact';

const PREVIEW_LINKS: {id: PreviewRoute; label: string}[] = [
  {id: 'projects', label: 'Projects'},
  {id: 'practice', label: 'Practice'},
  {id: 'journal', label: 'Journal'},
  {id: 'contact', label: 'Contact'},
];

const ROUTE_CONTENT: Record<
  PreviewRoute,
  {kicker: string; title: string; summary: string; metrics: {label: string; value: string}[]}
> = {
  projects: {
    kicker: 'Copenhagen · Timber & Limestone',
    title: 'Civic Spaces Shaped Around Natural Daylight',
    summary:
      'Northline designs low-carbon cultural buildings, public libraries, and studio workspaces across Northern Europe.',
    metrics: [
      {label: 'Completed Commissions', value: '38'},
      {label: 'Timber Frame Ratio', value: '84%'},
      {label: 'Active Studios', value: '3'},
    ],
  },
  practice: {
    kicker: 'Established 2016 · 24 Architects',
    title: 'Precision Craft Meets Quiet Material Honesty',
    summary:
      'Our interdisciplinary team pairs structural timber engineering with daylight modeling from concept through site completion.',
    metrics: [
      {label: 'Embodied Carbon Cut', value: '42%'},
      {label: 'Design Awards', value: '14'},
      {label: 'Public Competitions', value: '9'},
    ],
  },
  journal: {
    kicker: 'Field Notes · Issue 12',
    title: 'Acoustic Performance in Cross-Laminated Timber',
    summary:
      'Measured reverberation findings from three recently completed municipal reading rooms in Aarhus and Oslo.',
    metrics: [
      {label: 'Monographs Published', value: '12'},
      {label: 'Research Partners', value: '6'},
      {label: 'Open Datasets', value: '4'},
    ],
  },
  contact: {
    kicker: 'New Commissions · 2026–2027',
    title: 'Schedule an Initial Feasibility Review',
    summary:
      'Share site parameters, zoning brief, and target timeline with our senior partners for a structured consultation.',
    metrics: [
      {label: 'Response Time', value: '48 hrs'},
      {label: 'Copenhagen Office', value: 'HQ'},
      {label: 'Oslo Studio', value: 'Branch'},
    ],
  },
};

export default function ViewportSandbox({config, onConfigChange}: ViewportSandboxProps) {
  const [viewportWidth, setViewportWidth] = useState<number>(1120);
  const [previewMenuOpen, setPreviewMenuOpen] = useState<boolean>(false);
  const [activeRoute, setActiveRoute] = useState<PreviewRoute>('projects');
  const [imageError, setImageError] = useState<boolean>(false);

  const isMobileLayout = viewportWidth < 768;
  const isDark = config.theme === 'dark';
  const currentContent = ROUTE_CONTENT[activeRoute];

  useEffect(() => {
    if (!isMobileLayout && previewMenuOpen) {
      setPreviewMenuOpen(false);
    }
  }, [isMobileLayout, previewMenuOpen]);

  const setPresetWidth = (width: number) => {
    setViewportWidth(width);
    if (width < 768) {
      setPreviewMenuOpen(false);
    }
  };

  const handlePreviewLinkClick = (route: PreviewRoute) => {
    setActiveRoute(route);
    setPreviewMenuOpen(false);
  };

  const updateMenuStyle = (menuStyle: MobileMenuStyle) => {
    onConfigChange({...config, menuStyle});
  };

  const updateTheme = (theme: PreviewTheme) => {
    onConfigChange({...config, theme});
  };

  const updateSticky = (sticky: boolean) => {
    onConfigChange({...config, sticky});
  };

  return (
    <section id="sandbox" className="py-16 sm:py-20 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-blue-700">
              Interactive Breakpoint Lab
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              Test Adaptation Across Screen Widths
            </h2>
          </div>
          <p className="max-w-md text-sm text-neutral-600">
            Switch presets or drag the width slider below <span className="font-mono tabular-nums text-neutral-900">768px</span> to see the navigation bar adapt into a touch-ready mobile menu.
          </p>
        </div>

        {/* Control Toolbar */}
        <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:p-5">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Presets + Slider */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div
                role="group"
                aria-label="Viewport presets"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1 self-start"
              >
                <button
                  type="button"
                  onClick={() => setPresetWidth(1120)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    viewportWidth >= 1024
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPresetWidth(768)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    viewportWidth >= 768 && viewportWidth < 1024
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tablet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPresetWidth(390)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    viewportWidth < 768
                      ? 'bg-blue-700 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="viewport-width-slider" className="sr-only">
                  Simulated viewport width in pixels
                </label>
                <input
                  id="viewport-width-slider"
                  type="range"
                  min={340}
                  max={1120}
                  step={2}
                  value={viewportWidth}
                  onChange={(e) => setViewportWidth(Number(e.target.value))}
                  className="h-1.5 w-40 sm:w-48 cursor-pointer appearance-none rounded-lg bg-neutral-300 accent-blue-700"
                />
                <span className="font-mono text-xs font-medium tabular-nums text-neutral-700 whitespace-nowrap">
                  {viewportWidth}px · {isMobileLayout ? 'Mobile Menu' : 'Desktop Bar'}
                </span>
              </div>
            </div>

            {/* Behavior & Theme Options */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Mobile menu pattern"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1"
              >
                <button
                  type="button"
                  onClick={() => updateMenuStyle('drawer')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    config.menuStyle === 'drawer'
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Slide-Over Drawer
                </button>
                <button
                  type="button"
                  onClick={() => updateMenuStyle('dropdown')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    config.menuStyle === 'dropdown'
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Full-Width Dropdown
                </button>
              </div>

              <div
                role="group"
                aria-label="Preview color theme"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1"
              >
                <button
                  type="button"
                  onClick={() => updateTheme('light')}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    config.theme === 'light'
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Light
                </button>
                <button
                  type="button"
                  onClick={() => updateTheme('dark')}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    config.theme === 'dark'
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Dark
                </button>
              </div>

              <div
                role="group"
                aria-label="Header scroll position"
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1"
              >
                <button
                  type="button"
                  onClick={() => updateSticky(true)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    config.sticky
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Sticky
                </button>
                <button
                  type="button"
                  onClick={() => updateSticky(false)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    !config.sticky
                      ? 'bg-neutral-900 text-white'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  Static
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Simulated Device Frame Stage */}
        <div className="mt-6 flex justify-center rounded-xl border border-neutral-200 bg-neutral-100/80 p-3 sm:p-6 lg:p-8">
          <div
            style={{width: `min(100%, ${viewportWidth}px)`}}
            className={`relative flex h-[540px] flex-col overflow-hidden rounded-xl border shadow-sm transition-[width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isDark
                ? 'border-neutral-800 bg-neutral-950 text-neutral-100'
                : 'border-neutral-200 bg-white text-neutral-900'
            }`}
          >
            {/* Browser Chrome Bar */}
            <div
              className={`flex h-9 shrink-0 items-center justify-between border-b px-4 text-xs ${
                isDark
                  ? 'border-neutral-800 bg-neutral-900 text-neutral-400'
                  : 'border-neutral-200 bg-neutral-50 text-neutral-500'
              }`}
            >
              <span className="font-mono truncate">northline-studio.example/{activeRoute}</span>
              <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                {viewportWidth} &times; 540
              </span>
            </div>

            {/* Scrollable Preview Viewport */}
            <div className="relative flex-1 overflow-y-auto overflow-x-hidden">
              {/* Simulated Responsive Header */}
              <header
                className={`${config.sticky ? 'sticky top-0' : 'relative'} z-20 border-b ${
                  isDark
                    ? 'border-neutral-800 bg-neutral-950/95 backdrop-blur-md'
                    : 'border-neutral-200 bg-white/95 backdrop-blur-md'
                }`}
              >
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-5">
                  <button
                    type="button"
                    onClick={() => handlePreviewLinkClick('projects')}
                    className={`font-display text-base font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer ${
                      isDark ? 'text-white' : 'text-neutral-900'
                    }`}
                  >
                    Northline
                  </button>

                  {!isMobileLayout && (
                    <nav aria-label="Preview desktop navigation" className="flex items-center gap-6">
                      {PREVIEW_LINKS.map((link) => {
                        const isActive = activeRoute === link.id;
                        return (
                          <button
                            key={link.id}
                            type="button"
                            onClick={() => handlePreviewLinkClick(link.id)}
                            className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                              isActive
                                ? isDark
                                  ? 'text-white'
                                  : 'text-neutral-900'
                                : isDark
                                  ? 'text-neutral-400 hover:text-white'
                                  : 'text-neutral-600 hover:text-neutral-900'
                            }`}
                          >
                            {link.label}
                            <span
                              aria-hidden="true"
                              className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-blue-600 origin-left transition-transform duration-150 ${
                                isActive ? 'scale-x-100' : 'scale-x-0'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </nav>
                  )}

                  <div className="flex items-center shrink-0">
                    {!isMobileLayout ? (
                      <button
                        type="button"
                        onClick={() => handlePreviewLinkClick('contact')}
                        className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-90 ${
                          isDark ? 'bg-white text-neutral-950' : 'bg-neutral-900 text-white'
                        }`}
                      >
                        Book Consultation
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPreviewMenuOpen((prev) => !prev)}
                        aria-expanded={previewMenuOpen}
                        aria-label={
                          previewMenuOpen
                            ? 'Close simulated mobile menu'
                            : 'Open simulated mobile menu'
                        }
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border cursor-pointer transition-colors duration-150 ${
                          isDark
                            ? 'border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800'
                            : 'border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-100'
                        }`}
                      >
                        <span className="relative block h-3.5 w-4.5" aria-hidden="true">
                          <span
                            className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              previewMenuOpen ? 'top-[6px] rotate-45' : 'top-0'
                            }`}
                          />
                          <span
                            className={`absolute left-0 top-[6px] h-0.5 w-full bg-current transition-opacity duration-150 ${
                              previewMenuOpen ? 'opacity-0' : 'opacity-100'
                            }`}
                          />
                          <span
                            className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              previewMenuOpen ? 'top-[6px] -rotate-45' : 'top-[12px]'
                            }`}
                          />
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Full-Width Dropdown Mobile Menu inside Preview */}
                {isMobileLayout && config.menuStyle === 'dropdown' && (
                  <div
                    className={`border-t px-5 overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isDark ? 'border-neutral-800 bg-neutral-950' : 'border-neutral-200 bg-white'
                    } ${
                      previewMenuOpen
                        ? 'max-h-96 py-4 opacity-100'
                        : 'max-h-0 py-0 opacity-0 pointer-events-none border-t-transparent'
                    }`}
                  >
                    <nav aria-label="Preview dropdown navigation" className="flex flex-col gap-1">
                      {PREVIEW_LINKS.map((link) => {
                        const isActive = activeRoute === link.id;
                        return (
                          <button
                            key={link.id}
                            type="button"
                            onClick={() => handlePreviewLinkClick(link.id)}
                            className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium cursor-pointer transition-colors ${
                              isActive
                                ? isDark
                                  ? 'bg-neutral-900 text-white'
                                  : 'bg-neutral-100 text-neutral-900'
                                : isDark
                                  ? 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                            }`}
                          >
                            <span>{link.label}</span>
                            {isActive && (
                              <span className="text-xs text-blue-600">Current</span>
                            )}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => handlePreviewLinkClick('contact')}
                        className={`mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 text-sm font-medium cursor-pointer ${
                          isDark ? 'bg-white text-neutral-950' : 'bg-neutral-900 text-white'
                        }`}
                      >
                        Book Consultation
                      </button>
                    </nav>
                  </div>
                )}
              </header>

              {/* Simulated Page Body */}
              <div className="mx-auto max-w-5xl px-5 py-8">
                <div
                  className={`grid gap-8 ${
                    isMobileLayout ? 'grid-cols-1' : 'grid-cols-12 items-stretch'
                  }`}
                >
                  <div className={isMobileLayout ? '' : 'col-span-6 flex flex-col justify-center'}>
                    <p
                      className={`text-xs font-medium ${
                        isDark ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      {currentContent.kicker}
                    </p>
                    <h3
                      className={`mt-2 font-display text-2xl font-bold tracking-tight text-balance ${
                        isDark ? 'text-white' : 'text-neutral-900'
                      }`}
                    >
                      {currentContent.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isDark ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {currentContent.summary}
                    </p>

                    <div
                      className={`mt-6 grid grid-cols-3 gap-4 border-t pt-5 ${
                        isDark ? 'border-neutral-800' : 'border-neutral-200'
                      }`}
                    >
                      {currentContent.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div
                            className={`font-display text-lg font-bold tabular-nums ${
                              isDark ? 'text-white' : 'text-neutral-900'
                            }`}
                          >
                            {metric.value}
                          </div>
                          <div
                            className={`text-xs ${
                              isDark ? 'text-neutral-400' : 'text-neutral-500'
                            }`}
                          >
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={isMobileLayout ? '' : 'col-span-6'}>
                    <div
                      className={`aspect-video w-full overflow-hidden rounded-lg border ${
                        isDark ? 'border-neutral-800 bg-neutral-900' : 'border-neutral-200 bg-neutral-100'
                      }`}
                    >
                      {!imageError ? (
                        <img
                          src="/src/assets/images/architectural_studio_hero_1796446601881.jpg"
                          alt="Northline architectural studio workspace bathed in natural daylight"
                          referrerPolicy="no-referrer"
                          onError={() => setImageError(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                          <Building2 className="h-7 w-7 text-neutral-400" aria-hidden="true" />
                          <span className="text-xs font-medium text-neutral-500">
                            Northline Copenhagen Studio
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Secondary content block to allow scrolling & testing Sticky Header */}
                <div
                  className={`mt-10 border-t pt-8 grid gap-6 ${
                    isMobileLayout ? 'grid-cols-1' : 'grid-cols-3'
                  } ${isDark ? 'border-neutral-800' : 'border-neutral-200'}`}
                >
                  <div>
                    <h4
                      className={`text-sm font-semibold ${
                        isDark ? 'text-white' : 'text-neutral-900'
                      }`}
                    >
                      01. Urban Timber Pavilion
                    </h4>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isDark ? 'text-neutral-400' : 'text-neutral-600'
                      }`}
                    >
                      Modular glulam structure spanning 24 meters with zero concrete perimeter footings.
                    </p>
                  </div>
                  <div>
                    <h4
                      className={`text-sm font-semibold ${
                        isDark ? 'text-white' : 'text-neutral-900'
                      }`}
                    >
                      02. Harbor Reading Room
                    </h4>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isDark ? 'text-neutral-400' : 'text-neutral-600'
                      }`}
                    >
                      North-facing sawtooth clerestory glazing engineered for glare-free study tables.
                    </p>
                  </div>
                  <div>
                    <h4
                      className={`text-sm font-semibold ${
                        isDark ? 'text-white' : 'text-neutral-900'
                      }`}
                    >
                      03. Courtyard Studio Annex
                    </h4>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isDark ? 'text-neutral-400' : 'text-neutral-600'
                      }`}
                    >
                      Adaptive reuse of a 1920s brick warehouse with acoustic oak wall paneling.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide-Over Drawer Mobile Menu inside Preview */}
            {isMobileLayout && config.menuStyle === 'drawer' && (
              <div
                className={`absolute inset-0 z-30 transition-opacity duration-200 ${
                  previewMenuOpen
                    ? 'pointer-events-auto opacity-100'
                    : 'pointer-events-none opacity-0'
                }`}
                aria-hidden={!previewMenuOpen}
              >
                <div
                  onClick={() => setPreviewMenuOpen(false)}
                  className="absolute inset-0 bg-black/40"
                />
                <nav
                  aria-label="Preview drawer navigation"
                  className={`relative ml-auto flex h-full w-64 flex-col justify-between border-l p-5 shadow-xl transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isDark
                      ? 'border-neutral-800 bg-neutral-950 text-white'
                      : 'border-neutral-200 bg-white text-neutral-900'
                  } ${previewMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between pb-4 border-b ${
                        isDark ? 'border-neutral-800' : 'border-neutral-200'
                      }`}
                    >
                      <span className="font-display text-base font-bold">Northline</span>
                      <button
                        type="button"
                        onClick={() => setPreviewMenuOpen(false)}
                        aria-label="Close simulated drawer"
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border cursor-pointer ${
                          isDark
                            ? 'border-neutral-800 text-neutral-300 hover:bg-neutral-900'
                            : 'border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                        }`}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="mt-4 flex flex-col gap-1">
                      {PREVIEW_LINKS.map((link) => {
                        const isActive = activeRoute === link.id;
                        return (
                          <button
                            key={link.id}
                            type="button"
                            onClick={() => handlePreviewLinkClick(link.id)}
                            className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium cursor-pointer transition-colors ${
                              isActive
                                ? isDark
                                  ? 'bg-neutral-900 text-white'
                                  : 'bg-neutral-100 text-blue-700'
                                : isDark
                                  ? 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                            }`}
                          >
                            <span>{link.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePreviewLinkClick('contact')}
                    className={`flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 text-sm font-medium cursor-pointer ${
                      isDark ? 'bg-white text-neutral-950' : 'bg-neutral-900 text-white'
                    }`}
                  >
                    Book Consultation
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
