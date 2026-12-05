import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { GUIDE_NAV_ITEMS } from '../../data/guides';

export function GuidesLayout() {
  const { pathname } = useLocation();

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8 lg:py-16">
      <div className="border-b border-zinc-200 pb-8">
        <p className="text-sm font-medium text-[#1E40AF]">Nested Section Layout</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Architecture Guides
        </h1>
        <p className="mt-3 max-w-2xl text-base text-zinc-600">
          This section mounts its own secondary navigation around an inner{' '}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-slate-800">
            &lt;Outlet /&gt;
          </code>{' '}
          so switching between guides preserves both the global header and sidebar state.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Guides navigation" className="space-y-1">
            {GUIDE_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-zinc-200/75 text-[#1E40AF]'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-slate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-4">
            <p className="text-xs text-zinc-500">Active nested path</p>
            <p className="mt-1 font-mono text-xs text-slate-900 break-all">{pathname}</p>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
