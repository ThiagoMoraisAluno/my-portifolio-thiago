import { Briefcase, FolderOpen, House, Mail, User, type LucideIcon } from 'lucide-react';

export type NavKey = 'home' | 'projects' | 'about' | 'services' | 'contact';

export const NAV_ITEMS: ReadonlyArray<{ key: NavKey; anchor: string; Icon: LucideIcon }> = [
  { key: 'home', anchor: 'inicio', Icon: House },
  { key: 'projects', anchor: 'projetos', Icon: FolderOpen },
  { key: 'about', anchor: 'sobre', Icon: User },
  { key: 'services', anchor: 'servicos', Icon: Briefcase },
  { key: 'contact', anchor: 'contato', Icon: Mail },
];
