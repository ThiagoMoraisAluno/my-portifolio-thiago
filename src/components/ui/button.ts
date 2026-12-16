type ButtonVariant = 'primary' | 'inverse';

const base =
  'group mb-2 inline-flex items-center gap-3 rounded-xl border-2 px-6 py-3 font-label text-base font-semibold uppercase tracking-wide transition-[translate,box-shadow] duration-120 ease-out active:translate-y-2 active:shadow-none';

const variants: Record<ButtonVariant, string> = {
  primary: 'border-fg bg-bg text-fg shadow-[0_8px_0_0_var(--fg)]',
  inverse: 'border-ink bg-ink text-paper shadow-[0_8px_0_0_rgba(19,19,21,0.35)]',
};

export function buttonClasses(variant: ButtonVariant = 'primary', extra = ''): string {
  return [base, variants[variant], extra].filter(Boolean).join(' ');
}

/** Classe do ícone de seta dentro do botão: faz o loop "calling" no hover. */
export const buttonIconClasses = 'size-5 group-hover:motion-safe:animate-calling';
