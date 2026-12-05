import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/guides', label: 'Guides', end: false },
  { to: '/about', label: 'About', end: true },
];

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 transition-colors duration-150 hover:text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            ReactWeb
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-slate-900 after:absolute after:inset-x-0 after:-bottom-[1.1875rem] after:h-[2px] after:bg-[#1E40AF]'
                      : 'text-zinc-600 hover:text-slate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action (+ compact mobile drawer trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Contact
            </Link>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-slate-700 transition-colors duration-150 hover:bg-zinc-50 hover:text-slate-900 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-zinc-200 bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-zinc-100 text-[#1E40AF]'
                        : 'text-zinc-700 hover:bg-zinc-50 hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-zinc-200 pt-3">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8]"
                >
                  Contact
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="space-y-1">
            <Link
              to="/"
              className="font-display text-base font-bold tracking-tight text-slate-900"
            >
              ReactWeb
            </Link>
            <p className="text-xs text-zinc-500">
              React · TypeScript · Tailwind CSS · React Router
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
            <Link to="/" className="transition-colors hover:text-slate-900">
              Home
            </Link>
            <Link to="/projects" className="transition-colors hover:text-slate-900">
              Projects
            </Link>
            <Link to="/guides" className="transition-colors hover:text-slate-900">
              Guides
            </Link>
            <Link to="/about" className="transition-colors hover:text-slate-900">
              About
            </Link>
            <Link to="/contact" className="transition-colors hover:text-slate-900">
              Contact
            </Link>
          </nav>

          <p className="text-xs text-zinc-500 tabular-nums">
            © {new Date().getFullYear()} ReactWeb Starter
          </p>
        </div>
      </footer>
    </div>
  );
}
