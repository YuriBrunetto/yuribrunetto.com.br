export interface Project {
  name: string;
  summary: string;
  href: string;
}

export const projects: Project[] = [
  {
    name: 'goddit',
    summary: 'Reddit in the terminal, written in Go.',
    href: 'https://github.com/YuriBrunetto/goddit',
  },
  {
    name: 'go-repositories',
    summary: 'CLI that lists repositories for a GitHub user.',
    href: 'https://github.com/YuriBrunetto/go-repositories',
  },
  {
    name: 'gobank',
    summary: 'API service for a dummy bank, written in Go.',
    href: 'https://github.com/YuriBrunetto/gobank',
  },
];
