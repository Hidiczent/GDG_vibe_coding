import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { CreateProjectInput, ProjectCategory } from '../types/project';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (input: CreateProjectInput) => void;
}

const CATEGORIES: ProjectCategory[] = ['Layouts', 'Components', 'Flows'];

function previewSlug(title: string): string {
  const cleaned = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'your-project-slug';
}

export function CreateProjectModal({ isOpen, onClose, onCreate }: CreateProjectModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Layouts');
  const [summary, setSummary] = useState('');
  const [overview, setOverview] = useState('');
  const [stackInput, setStackInput] = useState('React, TypeScript, Tailwind CSS');
  const [errors, setErrors] = useState<{ title?: string; summary?: string }>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { title?: string; summary?: string } = {};

    if (title.trim().length < 3) {
      nextErrors.title = 'Enter a project title of at least 3 characters.';
    }
    if (summary.trim().length < 10) {
      nextErrors.summary = 'Provide a short summary (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const parsedStack = stackInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    onCreate({
      title: title.trim(),
      category,
      summary: summary.trim(),
      overview: overview.trim(),
      stack: parsedStack,
    });

    setTitle('');
    setCategory('Layouts');
    setSummary('');
    setOverview('');
    setStackInput('React, TypeScript, Tailwind CSS');
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="create-project-title"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Add Starter Project
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Creates a typed project record and opens its dynamic detail route immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label htmlFor="project-title" className="block text-sm font-medium text-slate-800">
              Project title
            </label>
            <input
              id="project-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              placeholder="e.g. Multi-Step Onboarding Flow"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'project-title-error' : 'project-slug-hint'}
              className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
            />
            {errors.title ? (
              <p id="project-title-error" className="mt-1.5 text-xs text-red-600">
                {errors.title}
              </p>
            ) : (
              <p id="project-slug-hint" className="mt-1.5 font-mono text-xs text-zinc-500">
                Route preview: /projects/{previewSlug(title)}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="project-category" className="block text-sm font-medium text-slate-800">
              Category
            </label>
            <select
              id="project-category"
              value={category}
              onChange={(event) => setCategory(event.target.value as ProjectCategory)}
              className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="project-summary" className="block text-sm font-medium text-slate-800">
              Short summary
            </label>
            <textarea
              id="project-summary"
              rows={2}
              value={summary}
              onChange={(event) => {
                setSummary(event.target.value);
                if (errors.summary) setErrors((prev) => ({ ...prev, summary: undefined }));
              }}
              placeholder="One concise sentence explaining what this module demonstrates."
              aria-invalid={Boolean(errors.summary)}
              aria-describedby={errors.summary ? 'project-summary-error' : undefined}
              className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
            />
            {errors.summary && (
              <p id="project-summary-error" className="mt-1.5 text-xs text-red-600">
                {errors.summary}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="project-overview" className="block text-sm font-medium text-slate-800">
              Detailed notes <span className="font-normal text-zinc-500">(optional)</span>
            </label>
            <textarea
              id="project-overview"
              rows={3}
              value={overview}
              onChange={(event) => setOverview(event.target.value)}
              placeholder="Architectural context shown on the dynamic detail view."
              className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="project-stack" className="block text-sm font-medium text-slate-800">
              Stack technologies <span className="font-normal text-zinc-500">(comma-separated)</span>
            </label>
            <input
              id="project-stack"
              type="text"
              value={stackInput}
              onChange={(event) => setStackInput(event.target.value)}
              className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-zinc-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#1E40AF] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              Create &amp; Open Route
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
