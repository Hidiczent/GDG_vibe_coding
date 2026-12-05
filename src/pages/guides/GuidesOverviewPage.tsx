import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GUIDE_NAV_ITEMS } from '../../data/guides';

export function GuidesOverviewPage() {
  const childGuides = GUIDE_NAV_ITEMS.filter((item) => !item.end);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          How ReactWeb is structured
        </h2>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-zinc-600">
          ReactWeb separates global chrome, nested section shells, typed domain models, and page views into clear, predictable boundaries. Use the guides below to inspect each core capability interactively.
        </p>
      </div>

      <div className="divide-y divide-zinc-200 border-y border-zinc-200">
        {childGuides.map((guide, index) => (
          <div
            key={guide.path}
            className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-mono text-xs text-zinc-500 tabular-nums">
                {String(index + 1).padStart(2, '0')}.
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">{guide.label}</h3>
              <p className="mt-1 text-sm text-zinc-600">{guide.shortDescription}</p>
            </div>
            <Link
              to={guide.path}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Open guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ))}
      </div>

      <div className="rounded-lg bg-[#FAFAFA] p-6 border border-zinc-200">
        <h3 className="text-sm font-semibold text-slate-900">Route hierarchy summary</h3>
        <pre className="mt-3 overflow-x-auto text-xs leading-relaxed text-slate-700">
{`/                     -> AppLayout (Top Bar + Footer)
  ├─ index            -> HomePage
  ├─ projects         -> ProjectsPage
  ├─ projects/:slug   -> ProjectDetailPage
  ├─ guides           -> GuidesLayout (Sidebar + Nested Outlet)
  │    ├─ index       -> GuidesOverviewPage
  │    ├─ routing     -> GuidesRoutingPage
  │    ├─ styling     -> GuidesStylingPage
  │    └─ typescript  -> GuidesTypeScriptPage
  ├─ about            -> AboutPage
  ├─ contact          -> ContactPage
  └─ *                -> NotFoundPage`}
        </pre>
      </div>
    </div>
  );
}
