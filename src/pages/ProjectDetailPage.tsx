import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import { ResilientImage } from '../components/ResilientImage';

export function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const { projects, getProjectBySlug } = useProjects();
  const [copied, setCopied] = useState(false);

  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
        <div className="max-w-xl rounded-xl border border-zinc-200 bg-white p-8 sm:p-10">
          <p className="font-mono text-xs text-zinc-500">Dynamic route lookup</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Project not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            No project matches the route parameter{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-slate-900">{slug}</code>.
            Select an existing module from the directory or test route parameters in the Routing Guide.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>
            <Link
              to="/guides/routing"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50"
            >
              Open Route Lab
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText(pathname);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8 lg:py-16">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-500">
        <Link to="/projects" className="transition-colors hover:text-slate-900">
          Projects
        </Link>
        <ChevronRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
        <span className="text-slate-900 truncate">{project.title}</span>
      </nav>

      {/* Header */}
      <header className="mt-6 flex flex-col gap-6 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Updated {project.updatedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{project.slug}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">{project.summary}</p>
        </div>

        <button
          type="button"
          onClick={handleCopyPath}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50 lg:self-end whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#1E40AF]" />
              Path copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy route path
            </>
          )}
        </button>
      </header>

      {/* Visual Banner */}
      <div className="mt-10 aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
        <ResilientImage
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fallbackTitle={project.title}
          pattern={project.visualPattern}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Main Content + Specification Sidebar */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Architectural overview
            </h2>
            <p className="mt-3 max-w-[70ch] text-base leading-relaxed text-zinc-600">
              {project.overview}
            </p>
          </section>

          <section className="border-t border-zinc-200 pt-8">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Implementation highlights
            </h2>
            <ol className="mt-5 divide-y divide-zinc-200 border-y border-zinc-200">
              {project.highlights.map((highlight, index) => (
                <li key={highlight} className="flex items-start gap-4 py-4">
                  <span className="font-mono text-xs font-medium text-zinc-500 pt-0.5 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span className="text-sm leading-relaxed text-slate-800">{highlight}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-zinc-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">Live route inspection</h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="border-b border-zinc-100 pb-3">
                <dt className="text-xs text-zinc-500">Matched pattern</dt>
                <dd className="mt-1 font-mono text-xs text-slate-900">/projects/:slug</dd>
              </div>
              <div className="border-b border-zinc-100 pb-3">
                <dt className="text-xs text-zinc-500">Active slug param</dt>
                <dd className="mt-1 font-mono text-xs text-[#1E40AF] break-all">{slug}</dd>
              </div>
              <div className="border-b border-zinc-100 pb-3">
                <dt className="text-xs text-zinc-500">Current pathname</dt>
                <dd className="mt-1 font-mono text-xs text-slate-900 break-all">{pathname}</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Technologies</dt>
                <dd className="mt-1.5 text-sm text-slate-800">{project.stack.join(' · ')}</dd>
              </div>
            </dl>

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <Link
                to="/guides/routing"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] transition-colors hover:text-[#1D4ED8]"
              >
                Test routes in Routing Guide
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Previous / Next Traversal */}
      <nav
        aria-label="Adjacent projects"
        className="mt-16 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-8 sm:grid-cols-2"
      >
        <div>
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.slug}`}
              className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous module
              </span>
              <span className="mt-1.5 font-display text-base font-semibold text-slate-900 group-hover:text-[#1E40AF]">
                {previousProject.title}
              </span>
            </Link>
          ) : (
            <Link
              to="/projects"
              className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-300"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <ArrowLeft className="h-3.5 w-3.5" />
                Directory
              </span>
              <span className="mt-1.5 font-display text-base font-semibold text-slate-900 group-hover:text-[#1E40AF]">
                All Projects
              </span>
            </Link>
          )}
        </div>

        <div>
          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-start rounded-xl border border-zinc-200 bg-white p-5 text-left transition-colors hover:border-zinc-300 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                Next module
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1.5 font-display text-base font-semibold text-slate-900 group-hover:text-[#1E40AF]">
                {nextProject.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
