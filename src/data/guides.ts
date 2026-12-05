export interface GuideNavItem {
  path: string;
  label: string;
  shortDescription: string;
  end?: boolean;
}

export const GUIDE_NAV_ITEMS: GuideNavItem[] = [
  {
    path: '/guides',
    label: 'Overview',
    shortDescription: 'How ReactWeb organizes layouts, pages, and shared state.',
    end: true,
  },
  {
    path: '/guides/routing',
    label: 'Routing & Nested Layouts',
    shortDescription: 'Shared shells, dynamic :slug parameters, and interactive route testing.',
  },
  {
    path: '/guides/styling',
    label: 'Tailwind CSS & Tokens',
    shortDescription: 'Live palette specimens, typography hierarchy, and spacing rules.',
  },
  {
    path: '/guides/typescript',
    label: 'TypeScript Patterns',
    shortDescription: 'Strict interfaces, safe hooks, and clean data boundaries.',
  },
];
