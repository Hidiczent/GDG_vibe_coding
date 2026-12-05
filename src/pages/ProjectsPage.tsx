import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, RotateCcw, Search, X } from 'lucide-react';
import { useProjects } from '../context/ProjectsContext';
import type { CreateProjectInput, ProjectCategory } from '../types/project';
import { ResilientImage } from '../components/ResilientImage';
import { CreateProjectModal } from '../components/CreateProjectModal';

type FilterValue = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterValue[] = ['All', 'Layouts', 'Components', 'Flows'];

export function ProjectsPage() {
  const { projects, addProject, resetProjects, hasCustomProjects } = useProjects();
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesQuery =
        query.length === 0 ||
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.slug.toLowerCase().includes(query) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  const handleCreateProject = (input: CreateProjectInput) => {
    const created = addProject(input);
    setModalOpen(false);
    navigate(`/projects/${created.slug}`);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8 lg:py-16">
      {/* Page Header */}
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1E40AF]">Projects Directory</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Starter modules &amp; dynamic routes
          </h1>
          <p className="mt-3 text-base text-zinc-600">
            Filter modules by category or add a custom entry to test live client-side routing into{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-slate-800">
              /projects/:slug
            </code>
            .
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {hasCustomProjects && (
            <button
              type="button"
              onClick={resetProjects}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              Reset defaults
            </button>
          )}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            New Project
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex items-center gap-1 self-start rounded-lg bg-zinc-100 p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeCategory === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(option)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-zinc-600 hover:text-slate-900'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search projects"
            className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-5 text-xs text-zinc-500 tabular-nums">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300"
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

                <h2 className="mt-2 text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-[#1E40AF]">
                  {project.title}
                </h2>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                  {project.summary}
                </p>

                <div className="mt-5 border-t border-zinc-100 pt-4">
                  <p className="font-mono text-xs text-zinc-500 truncate">
                    /projects/{project.slug}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-slate-900">No matching projects</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Adjust your category selection or search terms to view available modules.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="mt-6 inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50"
          >
            Clear filters
          </button>
        </div>
      )}

      <CreateProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreateProject}
      />
    </div>
  );
}
