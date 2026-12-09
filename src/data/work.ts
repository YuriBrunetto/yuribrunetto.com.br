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
    company: 'Company',
    role: 'Senior Software Engineer',
    start: '2024',
    end: 'now',
    note: 'Design systems and the tooling around them.',
  },
  {
    company: 'Company',
    role: 'Software Engineer',
    start: '2021',
    end: '2024',
    note: 'Product front end, from first commit to production.',
  },
  {
    company: 'Company',
    role: 'Front-End Developer',
    start: '2019',
    end: '2021',
  },
];
