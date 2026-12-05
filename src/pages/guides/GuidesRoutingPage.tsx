import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProjects } from '../../context/ProjectsContext';

export function GuidesRoutingPage() {
  const { projects } = useProjects();
  const navigate = useNavigate();
  const location = useLocation();

  const [targetSlug, setTargetSlug] = useState(projects[0]?.slug ?? 'design-system-tokens');

  const handleNavigateToSlug = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = targetSlug.trim().replace(/^\/+|\/+$/g, '');
    if (!cleaned) return;
    navigate(`/projects/${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Routing &amp; Nested Layouts
        </h2>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-zinc-600">
          React Router composes layouts through nested{' '}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-slate-800">
            &lt;Route&gt;
          </code>{' '}
          elements and{' '}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-slate-800">
            &lt;Outlet /&gt;
          </code>{' '}
          slots. Test programmatic navigation and dynamic slug matching directly below.
        </p>
      </div>

      {/* Interactive Route Lab */}
      <section className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-6">
        <h3 className="text-base font-semibold text-slate-900">Interactive Route Lab</h3>
        <p className="mt-1 text-sm text-zinc-600">
          Enter any project slug to navigate programmatically via{' '}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs text-slate-800 border border-zinc-200">
            useNavigate()
          </code>
          . Try an unknown slug to observe the invalid-slug recovery screen.
        </p>

        <form onSubmit={handleNavigateToSlug} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 items-center rounded-lg border border-zinc-300 bg-white focus-within:border-[#1E40AF]">
            <span className="select-none border-r border-zinc-200 px-3 py-2.5 font-mono text-xs text-zinc-500">
              /projects/
            </span>
            <input
              type="text"
              value={targetSlug}
              onChange={(event) => setTargetSlug(event.target.value)}
              aria-label="Target project slug"
              placeholder="design-system-tokens"
              className="w-full bg-transparent px-3 py-2.5 font-mono text-xs text-slate-900 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            Navigate
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-500">Quick test targets:</span>
          {projects.slice(0, 3).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTargetSlug(item.slug)}
              className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors hover:border-zinc-300 hover:text-[#1E40AF]"
            >
              {item.slug}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setTargetSlug('missing-demo-slug')}
            className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors hover:border-zinc-300 hover:text-[#1E40AF]"
          >
            missing-demo-slug
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-zinc-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="font-mono text-xs text-zinc-600">
            useLocation().pathname: <span className="text-slate-900">{location.pathname}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/this-route-does-not-exist')}
            className="self-start text-xs font-medium text-[#1E40AF] transition-colors hover:text-[#1D4ED8] sm:self-auto whitespace-nowrap shrink-0"
          >
            Test catch-all 404 route →
          </button>
        </div>
      </section>

      {/* Route Patterns Table */}
      <section>
        <h3 className="text-base font-semibold text-slate-900">Active route table</h3>
        <div className="mt-4 overflow-x-auto border-y border-zinc-200">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-xs text-zinc-500">
                <th className="py-3 pr-4 font-medium">Pattern</th>
                <th className="py-3 pr-4 font-medium">Layout Shell</th>
                <th className="py-3 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-slate-700">
              <tr>
                <td className="py-3 pr-4 font-mono text-xs text-slate-900">/</td>
                <td className="py-3 pr-4">AppLayout</td>
                <td className="py-3">Editorial landing overview and entry navigation</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-xs text-slate-900">/projects/:slug</td>
                <td className="py-3 pr-4">AppLayout</td>
                <td className="py-3">Dynamic parameter lookup with adjacent item traversal</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-xs text-slate-900">/guides/*</td>
                <td className="py-3 pr-4">AppLayout → GuidesLayout</td>
                <td className="py-3">Multi-level nested sidebar preserving section state</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-mono text-xs text-slate-900">*</td>
                <td className="py-3 pr-4">AppLayout</td>
                <td className="py-3">Unmatched URL recovery with direct return links</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
