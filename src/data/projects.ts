export interface Project {
  name: string;
  summary: string;
  href: string;
}

export const projects: Project[] = [
  {
    name: 'hacker-news-rsr',
    summary: 'Hacker News clone built with React Server Components and Next.js.',
    href: 'https://github.com/YuriBrunetto/hacker-news-rsr',
  },
  {
    name: 'plantinha',
    summary: 'Plant care app built with Next.js, tRPC, Prisma, and Clerk.',
    href: 'https://github.com/YuriBrunetto/plantinha',
  },
  {
    name: 'plantinha-files',
    summary: 'Back-end service that stores the Plantinha files.',
    href: 'https://github.com/YuriBrunetto/plantinha-files',
  },
];
