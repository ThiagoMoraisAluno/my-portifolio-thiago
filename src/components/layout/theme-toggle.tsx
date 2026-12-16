'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';

/**
 * Botão de tema com o mascote, como na referência: no hover sobe um balão dizendo para qual tema
 * o clique leva. Os dois textos são renderizados e a variante `dark:` escolhe qual mostrar, para o
 * HTML do servidor não depender do tema (sem divergência de hidratação).
 */
export function ThemeToggle() {
  const t = useTranslations('Theme');
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
      aria-label={t('toggle')}
      className="theme-toggle group relative grid size-10 place-items-center rounded-full bg-primary transition-transform duration-120 ease-out active:scale-95"
    >
      <Image src="/brand/mascot.webp" alt="" width={40} height={40} className="size-10 rounded-full" aria-hidden />
      <span className="theme-toggle__bubble" aria-hidden>
        <span className="hidden dark:inline">{t('light')}</span>
        <span className="dark:hidden">{t('dark')}</span>
      </span>
    </button>
  );
}
