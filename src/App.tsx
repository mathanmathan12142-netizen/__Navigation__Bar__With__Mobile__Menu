/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {ArrowDown} from 'lucide-react';
import ArchitectureSection from './components/ArchitectureSection';
import CodeExportSection from './components/CodeExportSection';
import Navbar from './components/Navbar';
import ViewportSandbox from './components/ViewportSandbox';
import type {SandboxConfig} from './data/navTemplates';

export default function App() {
  const [config, setConfig] = useState<SandboxConfig>({
    menuStyle: 'drawer',
    theme: 'light',
    sticky: true,
  });

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900">
      {/* Real Live Responsive Navigation Bar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Proposition */}
        <section id="overview" className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                <span>HTML5 Landmarks</span>
                <span aria-hidden="true">&middot;</span>
                <span>CSS Flexbox &amp; Media Queries</span>
                <span aria-hidden="true">&middot;</span>
                <span>Vanilla JavaScript</span>
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-neutral-900 text-balance"
                style={{fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08}}
              >
                Responsive Navigation Bar With Mobile Menu
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-600">
                A clean top bar built with semantic HTML, CSS breakpoints, and lightweight JavaScript. It adapts smoothly from a single-row desktop header to a touch-ready mobile toggle menu with keyboard dismissal and ARIA state management.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#sandbox"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>Inspect Live Preview</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#source"
                  className="text-sm font-medium text-neutral-700 underline decoration-neutral-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-neutral-900 hover:decoration-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                >
                  View HTML, CSS &amp; JS
                </a>
              </div>
            </div>

            {/* Key Benchmarks */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-t border-neutral-200 pt-8 sm:grid-cols-3">
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-neutral-900">
                  768px
                </div>
                <div className="mt-1 text-sm text-neutral-600">
                  Single responsive breakpoint switching desktop links into a mobile toggle menu.
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-neutral-900">
                  44px &times; 44px
                </div>
                <div className="mt-1 text-sm text-neutral-600">
                  Minimum interactive hit target on the hamburger button and every mobile menu link.
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-neutral-900">
                  180ms
                </div>
                <div className="mt-1 text-sm text-neutral-600">
                  Compositor-only transform and opacity transitions with reduced-motion fallback.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Breakpoint Sandbox */}
        <ViewportSandbox config={config} onConfigChange={setConfig} />

        {/* Structural Anatomy & Specifications */}
        <ArchitectureSection />

        {/* Live-Synced Vanilla HTML / CSS / JS Source */}
        <CodeExportSection config={config} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-neutral-200 bg-neutral-50 py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <span className="font-display text-base font-bold tracking-tight text-neutral-900">
              Navcraft
            </span>
            <p className="mt-1 text-xs text-neutral-500">
              Responsive navigation architecture for desktop and mobile viewports.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-600">
            <a href="#overview" className="hover:text-neutral-900 whitespace-nowrap">
              Overview
            </a>
            <a href="#sandbox" className="hover:text-neutral-900 whitespace-nowrap">
              Live Preview
            </a>
            <a href="#architecture" className="hover:text-neutral-900 whitespace-nowrap">
              Architecture
            </a>
            <a href="#source" className="hover:text-neutral-900 whitespace-nowrap">
              Source Code
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

