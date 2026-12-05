import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-24 lg:px-8">
      <div className="max-w-xl rounded-xl border border-zinc-200 bg-white p-8 sm:p-10">
        <p className="font-mono text-sm font-medium text-[#1E40AF] tabular-nums">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600">
          No route is registered for{' '}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-slate-900 break-all">
            {pathname}
          </code>
          . Use the links below to return to an active page.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
