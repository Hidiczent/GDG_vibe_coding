import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const COLOR_TOKENS = [
  { name: 'Canvas', token: '--color-canvas', hex: '#FAFAFA', bgClass: 'bg-[#FAFAFA]', role: '60% page background' },
  { name: 'Surface', token: '--color-surface', hex: '#FFFFFF', bgClass: 'bg-white', role: 'Primary card & bar surface' },
  { name: 'Muted Surface', token: '--color-surface-muted', hex: '#F4F4F5', bgClass: 'bg-[#F4F4F5]', role: 'Segmented tracks & rests' },
  { name: 'Hairline', token: '--color-hairline', hex: '#E4E4E7', bgClass: 'bg-[#E4E4E7]', role: '1px structural borders' },
  { name: 'Primary Ink', token: '--color-ink', hex: '#0F172A', bgClass: 'bg-[#0F172A]', role: 'Headings & primary text' },
  { name: 'Cobalt Accent', token: '--color-accent', hex: '#1E40AF', bgClass: 'bg-[#1E40AF]', role: '10% actions & active states' },
];

export function GuidesStylingPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Tailwind CSS &amp; Design Tokens
        </h2>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-zinc-600">
          Styling follows a disciplined 60-30-10 neutral palette anchored by pure white surfaces, crisp hairline borders, and a focused cobalt accent. Click any swatch below to copy its hex value.
        </p>
      </div>

      {/* Interactive Palette Specimen */}
      <section>
        <h3 className="text-base font-semibold text-slate-900">Color tokens</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLOR_TOKENS.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.token}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-4 text-left transition-colors hover:border-zinc-300"
              >
                <div
                  className={`h-14 w-full rounded-lg border border-zinc-200 ${swatch.bgClass}`}
                />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">{swatch.name}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500">
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1E40AF]" />
                        Copied
                      </>
                    ) : (
                      <>
                        {swatch.hex}
                        <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{swatch.role}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Typography Specimen */}
      <section className="border-t border-zinc-200 pt-8">
        <h3 className="text-base font-semibold text-slate-900">Typography hierarchy</h3>
        <div className="mt-5 divide-y divide-zinc-200 border-y border-zinc-200">
          <div className="py-5">
            <p className="text-xs text-zinc-500">Display · Plus Jakarta Sans · Tight tracking</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900">
              Architectural clarity for web interfaces
            </p>
          </div>
          <div className="py-5">
            <p className="text-xs text-zinc-500">Body Prose · DM Sans · 16px / 1.6 leading</p>
            <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-zinc-600">
              Readable line lengths between 65 and 75 characters keep documentation and interface explanations comfortable to scan across desktop viewports.
            </p>
          </div>
          <div className="py-5">
            <p className="text-xs text-zinc-500">Monospace &amp; Tabular Figures · JetBrains Mono</p>
            <p className="mt-2 font-mono text-sm text-slate-800 tabular-nums">
              /projects/design-system-tokens · 01 · 02 · 03 · 1440px
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
