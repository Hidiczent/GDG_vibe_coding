import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { HERO_IMAGE_SRC } from '../data/projects';
import { ResilientImage } from '../components/ResilientImage';

const ARCHITECTURE_PILLARS = [
  {
    number: '01.',
    title: 'Shared Layout Architecture',
    description:
      'Keep your primary navigation bar and footer mounted across every transition while React Router swaps active page views inside a single outlet.',
    span: 'lg:col-span-7',
    linkTo: '/guides/routing',
    linkLabel: 'Inspect layout hierarchy',
  },
  {
    number: '02.',
    title: 'Dynamic Detail Routes',
    description:
      'Map URL-safe slugs directly to typed detail screens with breadcrumb trails, adjacent item traversal, and missing-slug recovery.',
    span: 'lg:col-span-5',
    linkTo: '/projects/dynamic-detail-routing',
    linkLabel: 'Open live detail route',
  },
  {
    number: '03.',
    title: 'Tailwind CSS v4 Design Tokens',
    description:
      'Centralize neutral canvas tones, hairline borders, typography pairings, and a focused cobalt accent directly in CSS without bloated config layers.',
    span: 'lg:col-span-5',
    linkTo: '/guides/styling',
    linkLabel: 'View token specimen',
  },
  {
    number: '04.',
    title: 'Strict TypeScript Boundaries',
    description:
      'Share strongly typed interfaces across route parameters, client context persistence, and form validation so refactors stay safe as your app grows.',
    span: 'lg:col-span-7',
    linkTo: '/guides/typescript',
    linkLabel: 'Review TypeScript guide',
  },
];

export function HomePage() {
  const { projects } = useProjects();
  const featuredProjects = projects.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#1E40AF]">
                React · TypeScript · Tailwind CSS · React Router
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-900">
                A structured multi-page foundation for modern React apps
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600">
                ReactWeb pairs shared navigation layouts, nested section routes, and parameter-driven detail pages with a calm light minimal design system ready for production customization.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/guides"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:text-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  Read Architecture Guides
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 lg:aspect-auto lg:h-full">
                <ResilientImage
                  src={HERO_IMAGE_SRC}
                  alt="Sunlit minimalist design studio workspace with oak desk and architectural daylight"
                  fallbackTitle="ReactWeb Architecture Workspace"
                  pattern="columns"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Structured 4-column specification strip below hero split */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 md:grid-cols-4">
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {String(projects.length).padStart(2, '0')}
              </p>
              <p className="mt-1 text-sm text-zinc-600">Interactive starter modules</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">04</p>
              <p className="mt-1 text-sm text-zinc-600">Nested guide sub-routes</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">100%</p>
              <p className="mt-1 text-sm text-zinc-600">Typed TypeScript views</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">v4</p>
              <p className="mt-1 text-sm text-zinc-600">Tailwind CSS token theme</p>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Capabilities Bento Section */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Built around clear routing and visual restraint
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600">
            Every layer of the starter demonstrates a working pattern you can inspect, extend, or replace cleanly without unwinding nested boilerplate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {ARCHITECTURE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className={`flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-8 transition-colors duration-150 hover:border-zinc-300 ${pillar.span}`}
            >
              <div>
                <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100">
                <Link
                  to={pillar.linkTo}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] transition-colors duration-150 hover:text-[#1D4ED8]"
                >
                  {pillar.linkLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Projects Strip */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Featured starter modules
              </h2>
              <p className="mt-2 text-base text-zinc-600">
                Select any module to open its dynamic detail route and inspect live URL parameters.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              View all projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] transition-colors duration-150 hover:border-zinc-300 hover:bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    fallbackTitle={project.title}
                    pattern={project.visualPattern}
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.updatedAt}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#1E40AF]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>
                  <p className="mt-5 font-mono text-xs text-zinc-500 truncate">
                    {project.routePreview}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Bottom Action Band */}
      <section className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-zinc-200 bg-white p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Try nested layouts and interactive route testing
            </h2>
            <p className="mt-2 text-base text-zinc-600">
              Open the Guides workspace to test live programmatic navigation or jump straight into the validated contact workflow.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/guides/routing"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Open Route Lab
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-zinc-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
