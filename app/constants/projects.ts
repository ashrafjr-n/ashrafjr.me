import { Project } from "../types";

// TODO: Move this to API
export const PROJECTS: Project[] = [
  {
    title: 'AVENOR',
    date: 'Dec 2026',
    image: 'projects/avenor.jpg',
    tech: ['Claude Agent SDK', 'Claude Code', 'Node.js', 'JavaScript', 'Playwright'],
    url: 'https://github.com/ashrafjr-n/avenor',
  },
  {
    title: 'TTU Clinic',
    date: 'Sep 2025',
    image: 'projects/ttu.jpg',
    tech: ['Laravel', 'PHP', 'Alpine.js', 'Tailwind CSS', 'Chart.js'],
    url: 'https://github.com/ashrafjr-n/TTU',
  },
  {
    title: 'Vecto',
    date: 'Jul 2026',
    image: 'projects/vecto.jpg',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'PapaParse'],
    url: 'https://vecto.aannaelj.workers.dev/',
  },
  {
    title: 'REJOX',
    date: 'Jul 2026',
    image: 'projects/rejox.jpg',
    tech: ['TypeScript', 'React', 'Python', 'FastAPI', 'Gemini', 'Docker'],
    url: 'https://github.com/ashrafjr-n/REJOX',
  },
  {
    title: 'Edenic World',
    date: 'Aug 2026',
    image: 'projects/edenic-world.jpg',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    url: 'https://edenic-wrold.vercel.app/',
    inProgress: true,
  },
  {
    title: 'RedLine',
    date: 'Sep 2026',
    image: 'projects/redline.jpg',
    tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'OpenAI API'],
    url: 'https://redline-tau-eight.vercel.app/',
  },
  {
    title: 'Aqel Academy',
    date: 'Oct 2026',
    image: 'projects/aqelacademy.jpg',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers', 'Resend'],
    url: 'https://aqelacademy.com/',
  },
];
