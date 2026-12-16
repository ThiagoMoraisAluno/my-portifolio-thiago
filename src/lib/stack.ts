import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';

export type StackItem = { name: string; Icon: IconType; featured: boolean };

// PENDENTE (spec §13): ajustar para a stack real do Thiago.
export const STACK: readonly StackItem[] = [
  { name: 'Next.js', Icon: SiNextdotjs, featured: true },
  { name: 'React', Icon: SiReact, featured: true },
  { name: 'TypeScript', Icon: SiTypescript, featured: true },
  { name: 'Node.js', Icon: SiNodedotjs, featured: true },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, featured: true },
  { name: 'PostgreSQL', Icon: SiPostgresql, featured: true },
  { name: 'Prisma', Icon: SiPrisma, featured: true },
  { name: 'Docker', Icon: SiDocker, featured: true },
  { name: 'n8n', Icon: SiN8N, featured: true },
  { name: 'Vercel', Icon: SiVercel, featured: true },
  { name: 'JavaScript', Icon: SiJavascript, featured: false },
  { name: 'Express', Icon: SiExpress, featured: false },
  { name: 'Python', Icon: SiPython, featured: false },
  { name: 'Git', Icon: SiGit, featured: false },
  { name: 'GitHub', Icon: SiGithub, featured: false },
  { name: 'Figma', Icon: SiFigma, featured: false },
];

export const FEATURED_STACK = STACK.filter((item) => item.featured);
