import type { IconType } from 'react-icons';
import { GrOracle } from 'react-icons/gr';
import {
  SiAngular,
  SiDocker,
  SiDotnet,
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
  SiVuedotjs,
} from 'react-icons/si';
// O Simple Icons não tem mais C# nem Oracle; ASP.NET Core não tem ícone próprio (usa o de API).
import { TbApi, TbBrandCSharp } from 'react-icons/tb';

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
  { name: 'C#', Icon: TbBrandCSharp, featured: false },
  { name: '.NET', Icon: SiDotnet, featured: false },
  { name: 'ASP.NET Core Web API', Icon: TbApi, featured: false },
  { name: 'Angular', Icon: SiAngular, featured: false },
  { name: 'Vue', Icon: SiVuedotjs, featured: false },
  { name: 'Oracle', Icon: GrOracle, featured: false },
];

export const FEATURED_STACK = STACK.filter((item) => item.featured);
