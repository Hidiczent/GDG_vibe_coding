export type ProjectCategory = 'Layouts' | 'Components' | 'Flows';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  updatedAt: string;
  routePreview: string;
  image?: string;
  imageAlt?: string;
  visualPattern: 'grid' | 'layers' | 'columns';
}

export interface CreateProjectInput {
  title: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  stack: string[];
}
