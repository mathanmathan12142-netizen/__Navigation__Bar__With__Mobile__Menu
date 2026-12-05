import {useState} from 'react';
import {Check, Copy, Download} from 'lucide-react';
import {
  generateCombinedHtml,
  generateCssCode,
  generateHtmlCode,
  generateJsCode,
  type SandboxConfig,
} from '../data/navTemplates';

interface CodeExportSectionProps {
  config: SandboxConfig;
}

type CodeTab = 'html' | 'css' | 'js' | 'single';

const CODE_TABS: {id: CodeTab; label: string}[] = [
  {id: 'html', label: 'index.html'},
  {id: 'css', label: 'styles.css'},
  {id: 'js', label: 'script.js'},
  {id: 'single', label: 'Single-File HTML'},
];

export default function CodeExportSection({config}: CodeExportSectionProps) {
  const [activeTab, setActiveTab] = useState<CodeTab>('html');
  const [copied, setCopied] = useState(false);

  const codeMap: Record<CodeTab, string> = {
    html: generateHtmlCode(config),
    css: generateCssCode(config),
    js: generateJsCode(config),
    single: generateCombinedHtml(config),
  };

  const currentCode = codeMap[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = currentCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    const combined = generateCombinedHtml(config);
    const blob = new Blob([combined], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `responsive-navbar-${config.menuStyle}-${config.theme}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="source" className="py-16 sm:py-20 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-blue-700">
              Vanilla Source Output
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              Clean HTML, CSS &amp; JavaScript
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-600">
              Synced live with your sandbox choices:{' '}
              <span className="font-medium text-neutral-900">
                {config.menuStyle === 'drawer' ? 'Slide-Over Drawer' : 'Full-Width Dropdown'}
              </span>{' '}
              ·{' '}
              <span className="font-medium text-neutral-900">
                {config.theme === 'dark' ? 'Dark Surface' : 'Light Surface'}
              </span>{' '}
              ·{' '}
              <span className="font-medium text-neutral-900">
                {config.sticky ? 'Sticky Header' : 'Static Header'}
              </span>
              .
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Code</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download HTML</span>
            </button>
          </div>
        </div>

        {/* Code Viewer */}
        <div className="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 text-neutral-100">
          <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-4 py-2.5 overflow-x-auto">
            <div role="tablist" aria-label="Source files" className="flex items-center gap-1">
              {CODE_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? 'bg-neutral-800 text-white'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <span className="hidden sm:inline font-mono text-xs tabular-nums text-neutral-400 whitespace-nowrap shrink-0">
              {currentCode.split('\n').length} lines
            </span>
          </div>

          <pre className="max-h-[460px] overflow-auto p-5 font-mono text-xs leading-relaxed text-neutral-200">
            <code>{currentCode}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
