type ButtonVariant = 'primary' | 'cta' | 'icon' | 'outline';

const base = 'group mb-2 inline-flex items-center rounded-xl border-2 font-label uppercase';

/** Cor sólida da referência: fundo da página, borda e sombra na cor do texto. */
const solid = 'border-fg bg-bg text-fg shadow-[0_8px_0_0_var(--fg)]';

/* Como na referência: no hover desce 8px e a sombra cai para 4px (0,4s);
   ao clicar, borda e sombra ficam na cor primária. */
const pressOnHover =
  'transition-[translate,box-shadow,border-color] duration-400 ease-[ease] hover:translate-y-2 hover:shadow-[0_4px_0_0_var(--fg)] focus-visible:translate-y-2 focus-visible:shadow-[0_4px_0_0_var(--fg)] active:translate-y-2 active:border-primary active:shadow-[0_4px_0_0_var(--primary)]';

const variants: Record<ButtonVariant, string> = {
  primary: `${solid} gap-3 px-6 py-3 text-base font-semibold tracking-wide transition-[translate,box-shadow] duration-120 ease-out active:translate-y-2 active:shadow-none`,
  /** Botão grande do contato. */
  cta: `${solid} ${pressOnHover} gap-2 whitespace-nowrap px-8 py-5 text-xl font-medium leading-none`,
  /** Botão quadrado só com ícone (setas do carrossel). */
  icon: `${solid} ${pressOnHover} size-16 justify-center text-xl`,
  /** Contorno discreto que se preenche no hover ("Ver mais" dos trabalhos). */
  outline:
    'gap-2 border-fg-faint bg-transparent px-5 py-3 text-base font-medium leading-none text-fg shadow-[0_8px_0_0_var(--fg-faint)] transition-[translate,box-shadow,background-color,color] duration-400 ease-[ease] hover:translate-y-2 hover:bg-fg hover:text-bg hover:shadow-[0_4px_0_0_var(--fg-faint)] focus-visible:translate-y-2 active:translate-y-2',
};

export function buttonClasses(variant: ButtonVariant = 'primary', extra = ''): string {
  return [base, variants[variant], extra].filter(Boolean).join(' ');
}

/** Classe do ícone de seta dentro do botão: faz o loop "calling" no hover. */
export const buttonIconClasses = 'size-5 group-hover:motion-safe:animate-calling';
