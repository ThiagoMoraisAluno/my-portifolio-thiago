import type { IconType } from 'react-icons';
import { DiMsqlServer } from 'react-icons/di';
import { GrOracle } from 'react-icons/gr';
import { SiNextdotjs, SiPostgresql, SiTypescript } from 'react-icons/si';
// O Simple Icons não tem mais C#, Oracle nem SQL Server; ASP.NET Core não tem ícone próprio (usa o de API).
import { TbApi, TbBrandCSharp } from 'react-icons/tb';

export type StackItem = { name: string; Icon: IconType; featured: boolean };

// O marquee usa só os featured; a grade do "Sobre" mostra todos, nesta ordem.
export const STACK: readonly StackItem[] = [
  { name: 'Next.js', Icon: SiNextdotjs, featured: true },
  { name: 'TypeScript', Icon: SiTypescript, featured: true },
  { name: 'ASP.NET Core Web API', Icon: TbApi, featured: true },
  { name: 'C#', Icon: TbBrandCSharp, featured: true },
  { name: 'Oracle', Icon: GrOracle, featured: true },
  { name: 'PostgreSQL', Icon: SiPostgresql, featured: true },
  { name: 'SQL Server', Icon: DiMsqlServer, featured: true },
];

export const FEATURED_STACK = STACK.filter((item) => item.featured);
