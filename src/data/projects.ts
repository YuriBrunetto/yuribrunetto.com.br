export interface Project {
  slug: string;
  name: string;
  summary: string;
  paragraph: string;
  year: string;
  stack: string;
  repo: string;
  live: string;
}

export const projects: Project[] = [
  {
    slug: 'mycroft',
    name: 'Mycroft',
    summary: 'A search tool for Steam deals in Brazil.',
    paragraph:
      'Mycroft helps players find games on sale on Steam in Brazil. You can filter games by price in Brazilian reais and by minimum discount. Share the link to show someone the same selection.',
    year: '2026',
    stack: 'Waku, React, TypeScript, Tailwind CSS',
    repo: '',
    live: 'https://mycroft-gules-nu.vercel.app/',
  },
  {
    slug: 'buildsquire',
    name: 'BuildSquire',
    summary: 'Always-on-top build-order overlay for Age of Empires II: Definitive Edition.',
    paragraph:
      'BuildSquire is a movable, always-on-top overlay for Age of Empires II: Definitive Edition. Import a build order from AoE Companion and follow it one step at a time during a match. The app saves builds on the device and reopens the overlay at the current step after you close it. It runs as a Tauri app with a React and TypeScript interface.',
    year: '2026',
    stack: 'Tauri, Rust, React, TypeScript, Vite, Tailwind CSS',
    repo: 'https://github.com/YuriBrunetto/buildsquire',
    live: '',
  },
  {
    slug: 'hacker-news-rsr',
    name: 'hacker-news-rsr',
    summary: 'Hacker News clone built with React Server Components and Next.js.',
    paragraph:
      'A Hacker News clone built with React Server Components and Next.js 13.4. The interface uses TypeScript, Tailwind CSS, and shadcn/ui components.',
    year: '2023',
    stack: 'Next.js, TypeScript, Tailwind CSS, shadcn/ui',
    repo: 'https://github.com/YuriBrunetto/hacker-news-rsr',
    live: '',
  },
  {
    slug: 'plantinha',
    name: 'plantinha',
    summary: 'Plant care app built with Next.js, tRPC, Prisma, and Clerk.',
    paragraph:
      'A plant care app that stores each plant and its watering schedule. It uses tRPC and Prisma for type-safe data access, Clerk for authentication, and PostgreSQL in Docker.',
    year: '2024',
    stack: 'Next.js, TypeScript, tRPC, Prisma, Clerk, PostgreSQL',
    repo: 'https://github.com/YuriBrunetto/plantinha',
    live: '',
  },
  {
    slug: 'plantinha-files',
    name: 'plantinha-files',
    summary: 'Back-end service that stores the Plantinha files.',
    paragraph:
      'A file service for Plantinha. It stores plant photos in Cloudflare R2 and serves them to the app through an Express API.',
    year: '2024',
    stack: 'Node.js, TypeScript, Express, Prisma, Cloudflare R2',
    repo: 'https://github.com/YuriBrunetto/plantinha-files',
    live: '',
  },
];
