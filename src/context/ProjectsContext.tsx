import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { INITIAL_PROJECTS } from '../data/projects';
import type { CreateProjectInput, ProjectItem } from '../types/project';

const STORAGE_KEY = 'reactweb_projects_v1';

interface ProjectsContextValue {
  projects: ProjectItem[];
  getProjectBySlug: (slug: string) => ProjectItem | undefined;
  addProject: (input: CreateProjectInput) => ProjectItem;
  resetProjects: () => void;
  hasCustomProjects: boolean;
}

const ProjectsContext = createContext<ProjectsContextValue | null>(null);

function slugifyTitle(title: string, existingSlugs: Set<string>): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  const normalized = base || 'custom-project';
  if (!existingSlugs.has(normalized)) {
    return normalized;
  }

  let suffix = 2;
  while (existingSlugs.has(`${normalized}-${suffix}`)) {
    suffix += 1;
  }
  return `${normalized}-${suffix}`;
}

function loadInitialProjects(): ProjectItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROJECTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_PROJECTS;
    return parsed as ProjectItem[];
  } catch {
    return INITIAL_PROJECTS;
  }
}

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ProjectItem[]>(() => loadInitialProjects());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota or restricted-context errors cleanly.
    }
  }, [projects]);

  const value = useMemo<ProjectsContextValue>(() => {
    const getProjectBySlug = (slug: string) =>
      projects.find((item) => item.slug.toLowerCase() === slug.toLowerCase());

    const addProject = (input: CreateProjectInput): ProjectItem => {
      const existingSlugs = new Set(projects.map((p) => p.slug));
      const slug = slugifyTitle(input.title, existingSlugs);
      const patterns: ProjectItem['visualPattern'][] = ['grid', 'layers', 'columns'];
      const pattern = patterns[projects.length % patterns.length];
      const todayLabel = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        year: 'numeric',
      }).format(new Date());

      const created: ProjectItem = {
        id: `prj-custom-${Date.now()}`,
        slug,
        title: input.title.trim(),
        category: input.category,
        summary: input.summary.trim(),
        overview:
          input.overview.trim() ||
          `${input.summary.trim()} Added dynamically to the ReactWeb client store and immediately accessible at its dedicated route.`,
        highlights: [
          'Dynamically generated URL-safe slug mapped directly to /projects/:slug',
          'Persisted locally in browser storage across page reloads',
          'Typed via shared ProjectItem TypeScript interface',
        ],
        stack: input.stack.length > 0 ? input.stack : ['React', 'TypeScript', 'React Router'],
        updatedAt: todayLabel,
        routePreview: `/projects/${slug}`,
        visualPattern: pattern,
      };

      setProjects((prev) => [created, ...prev]);
      return created;
    };

    const resetProjects = () => {
      setProjects(INITIAL_PROJECTS);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors cleanly.
      }
    };

    const hasCustomProjects =
      projects.length !== INITIAL_PROJECTS.length ||
      projects.some((p) => p.id.startsWith('prj-custom-'));

    return {
      projects,
      getProjectBySlug,
      addProject,
      resetProjects,
      hasCustomProjects,
    };
  }, [projects]);

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}

export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) {
    throw new Error('useProjects must be used inside ProjectsProvider');
  }
  return ctx;
}
