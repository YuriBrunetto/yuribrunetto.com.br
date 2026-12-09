// Replace these entries with the real history. Keep the newest job first.
// Set `end` to 'now' for the current role.

export interface Job {
  company: string;
  role: string;
  start: string;
  end: string;
  note?: string;
}

export const work: Job[] = [
  {
    company: 'minimalab',
    role: 'Software Engineer',
    start: '2025',
    end: '2026',
    note: 'Built a wedding gift registry and a Gemini assistant.',
  },
  {
    company: 'Appi Company',
    role: 'Software Engineer',
    start: '2025',
    end: '2026',
    note: 'Built SaaS products with React, Node.js, and Supabase.',
  },
  {
    company: 'Murb',
    role: 'Software Engineer',
    start: '2024',
    end: '2026',
    note: 'Built an admin dashboard in Next.js as the only front-end developer.',
  },
  {
    company: 'Vorotech',
    role: 'Full Stack Developer',
    start: '2023',
    end: '2024',
    note: 'Built full-stack features in React, Node.js, and MySQL.',
  },
  {
    company: 'TMRW Life Sciences',
    role: 'Software Engineer',
    start: '2021',
    end: '2022',
  },
  {
    company: 'My Smart Clinic',
    role: 'Front-end Developer',
    start: '2020',
    end: '2021',
  },
];
