import { Project } from "../types";

// TODO: Move this to API
export const PROJECTS: Project[] = [
  {
    title: 'REJOX',
    date: 'Oct 2026',
    image: 'projects/rejox.jpg',
    tech: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'Expo'],
    url: 'https://github.com/ashrafjr-n/REJOX',
  },
  {
    title: 'Vecto',
    date: 'Jul 2026',
    image: 'projects/vecto.jpg',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'PapaParse'],
    url: 'https://vecto.aannaelj.workers.dev/',
  },
  {
    title: 'Edenic World',
    date: 'Aug 2026',
    image: 'projects/edenic-world.jpg',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PixiJS', 'Zustand'],
    url: 'https://eden.edenictoys.com/',
    inProgress: true,
  },
  {
    title: 'Aqel Academy',
    date: 'Oct 2026',
    image: 'projects/aqelacademy.jpg',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Cloudflare Workers', 'Resend'],
    url: 'https://aqelacademy.com/',
  },
  {
    title: 'MIMAR',
    date: 'Nov 2026',
    image: 'projects/mimar.jpg',
    tech: ['Computer Vision', 'OpenCV', 'OCR', 'ONNX Runtime', 'Python', 'Next.js', 'TypeScript'],
    url: 'https://mimarai.app/en',
    inProgress: true,
  },
];
