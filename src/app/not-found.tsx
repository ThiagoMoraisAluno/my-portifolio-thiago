import './globals.css';

export default function RootNotFound() {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-svh flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-6xl font-bold">404</h1>
        {/* Navegação completa de propósito: troca de layout raiz exige recarregar o documento. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/pt" className="underline decoration-primary underline-offset-4">
          Voltar ao início
        </a>
      </body>
    </html>
  );
}
