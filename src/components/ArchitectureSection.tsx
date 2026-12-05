const ARCHITECTURE_PILLARS = [
  {
    index: '01.',
    title: 'Semantic HTML Landmark & Controls',
    detail:
      'Wraps the top bar in <header> and <nav aria-label="Primary navigation"> with a native <button type="button"> for the mobile menu trigger—preserving screen-reader landmarks and keyboard activation without extra ARIA roles.',
  },
  {
    index: '02.',
    title: 'Single-Breakpoint Flexbox Adaptation',
    detail:
      'Desktop layouts align brand, links, and primary CTA across one horizontal flex row with gap spacing. Below 768px, desktop links hide cleanly and reveal the 44px touch-ready toggle button without layout shift.',
  },
  {
    index: '03.',
    title: 'JavaScript State, Escape & Scroll Lock',
    detail:
      'A lightweight vanilla JS controller synchronizes aria-expanded, aria-label, and hidden attributes, closes the menu on Escape or outside backdrop clicks, restores focus to the toggle button, and locks background scrolling while open.',
  },
  {
    index: '04.',
    title: 'Compositor-Only Transitions',
    detail:
      'Menu drawers and animated hamburger bars transition strictly on transform and opacity using cubic-bezier(0.16, 1, 0.3, 1) within 180–200ms, automatically honoring prefers-reduced-motion.',
  },
];

const SPEC_ROWS = [
  {property: 'Breakpoint Threshold', value: '768px', notes: 'Switches from 3-zone bar to toggle menu'},
  {property: 'Header Height', value: '64px', notes: 'Under 15% cap on mobile viewports'},
  {property: 'Mobile Toggle Hit Area', value: '44px × 44px', notes: 'Meets WCAG & mobile touch guidelines'},
  {property: 'Drawer Transition', value: '180–200ms', notes: 'Compositor-only transform & opacity'},
  {property: 'Keyboard Dismissal', value: 'Escape', notes: 'Closes menu and returns focus to button'},
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-16 sm:py-20 border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-blue-700">
            Structural Breakdown
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 text-balance">
            How HTML, CSS, and JavaScript Work Together
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Every responsive header relies on clear separation of responsibilities: semantic markup for structure, media queries for layout adaptation, and minimal JavaScript for accessible state transitions.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Numbered Pillars */}
          <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            {ARCHITECTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-blue-700">
                  {pillar.index}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Technical Specification Table */}
          <div className="lg:col-span-5 rounded-xl border border-neutral-200 bg-white overflow-hidden">
            <div className="border-b border-neutral-200 px-6 py-4">
              <h3 className="font-display text-base font-semibold text-neutral-900">
                Responsive Navigation Specifications
              </h3>
            </div>
            <div className="divide-y divide-neutral-200">
              {SPEC_ROWS.map((row) => (
                <div
                  key={row.property}
                  className="flex items-start justify-between gap-4 px-6 py-4"
                >
                  <div>
                    <div className="text-sm font-medium text-neutral-900">{row.property}</div>
                    <div className="mt-0.5 text-xs text-neutral-500">{row.notes}</div>
                  </div>
                  <div className="font-mono text-xs font-medium tabular-nums text-neutral-900 whitespace-nowrap shrink-0">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
