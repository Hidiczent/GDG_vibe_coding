import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PATTERNS = [
  {
    title: '01. Typed route parameters',
    summary:
      'Every dynamic detail route narrows URL segments explicitly via useParams<{ slug: string }>() and handles undefined lookups before rendering domain fields.',
    snippet: `const { slug = '' } = useParams<{ slug: string }>();
const project = getProjectBySlug(slug);
if (!project) return <ProjectMissingState slug={slug} />;`,
  },
  {
    title: '02. Discriminated categories and payloads',
    summary:
      'Union types like ProjectCategory prevent invalid filter keys from compiling while keeping segmented filter buttons and form selects synchronized.',
    snippet: `export type ProjectCategory = 'Layouts' | 'Components' | 'Flows';

export interface CreateProjectInput {
  title: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  stack: string[];
}`,
  },
  {
    title: '03. Guarded Context hooks',
    summary:
      'Wrapping useContext in a dedicated useProjects() hook eliminates nullable checks across page components and surfaces wiring mistakes immediately.',
    snippet: `export function useProjects(): ProjectsContextValue {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error('useProjects must be used inside ProjectsProvider');
  return ctx;
}`,
  },
];

export function GuidesTypeScriptPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          TypeScript Patterns
        </h2>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-zinc-600">
          Strict typing spans data models, form inputs, context actions, and React Router hooks so new pages can be added safely with full editor autocompletion.
        </p>
      </div>

      <div className="space-y-6">
        {PATTERNS.map((pattern) => (
          <section key={pattern.title} className="border-t border-zinc-200 pt-6">
            <h3 className="text-lg font-semibold text-slate-900">{pattern.title}</h3>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-zinc-600">
              {pattern.summary}
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg border border-zinc-200 bg-[#FAFAFA] p-4 text-xs leading-relaxed text-slate-800">
              <code>{pattern.snippet}</code>
            </pre>
          </section>
        ))}
      </div>

      <div className="border-t border-zinc-200 pt-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] transition-colors hover:text-[#1D4ED8]"
        >
          Create a typed project record in Projects
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
