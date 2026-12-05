import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PRINCIPLES = [
  {
    index: '01.',
    title: 'Clarity over boilerplate',
    body: 'Start with readable React components, standard hooks, and straightforward React Router declarations instead of layers of opaque abstractions.',
  },
  {
    index: '02.',
    title: 'Composable nested layouts',
    body: 'Share global headers, footers, and section sidebars through outlet hierarchies so navigation stays steady and state remains intact.',
  },
  {
    index: '03.',
    title: 'Restrained visual hierarchy',
    body: 'Rely on typography, spacing rhythm, and single-pixel hairline dividers rather than heavy shadows, decorative badges, or visual clutter.',
  },
];

const STACK_ROWS = [
  { layer: 'UI Library', choice: 'React 19', notes: 'Functional components, hooks, and Context state.' },
  { layer: 'Language', choice: 'TypeScript', notes: 'Typed domain records, route params, and form schemas.' },
  { layer: 'Styling', choice: 'Tailwind CSS v4', notes: 'CSS-native @theme tokens and utility composition.' },
  { layer: 'Routing', choice: 'React Router', notes: 'BrowserRouter, nested Outlets, dynamic :slug routes, 404 fallback.' },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#1E40AF]">About ReactWeb</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Designed as a clean starting point you can grow without rewriting
        </h1>
        <p className="mt-5 text-base leading-relaxed text-zinc-600">
          ReactWeb brings together the essential pieces of a modern client-side web application: strict TypeScript interfaces, Tailwind CSS design tokens, and multi-level React Router navigation. Every page is intentionally clean so you can replace sample modules with your own product features right away.
        </p>
      </div>

      {/* Principles */}
      <section className="mt-16 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-12 md:grid-cols-3">
        {PRINCIPLES.map((item) => (
          <div key={item.index}>
            <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">{item.index}</p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-slate-900">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.body}</p>
          </div>
        ))}
      </section>

      {/* Stack Summary */}
      <section className="mt-16 rounded-xl border border-zinc-200 bg-white p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Core stack</h2>
            <p className="mt-1 text-sm text-zinc-600">
              Minimal, well-supported libraries configured to work smoothly together.
            </p>
          </div>
          <Link
            to="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            Explore Architecture Guides
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 divide-y divide-zinc-200 border-t border-zinc-200">
          {STACK_ROWS.map((row) => (
            <div
              key={row.layer}
              className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center"
            >
              <div className="text-xs font-medium text-zinc-500 sm:col-span-3">{row.layer}</div>
              <div className="font-display text-sm font-semibold text-slate-900 sm:col-span-3">
                {row.choice}
              </div>
              <div className="text-sm text-zinc-600 sm:col-span-6">{row.notes}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
