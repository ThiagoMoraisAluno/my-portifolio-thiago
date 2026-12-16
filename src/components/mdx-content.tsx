import * as runtime from 'react/jsx-runtime';
import { createElement, type ComponentType } from 'react';

// Executa código gerado a partir dos MDX do próprio repositório, só no servidor/build.
// Fronteira de confiança: o conteúdo de content/ precisa ser confiável (nunca MDX vindo de usuário).
function getMDXComponent(code: string): ComponentType {
  const fn = new Function(code);
  return fn({ ...runtime }).default as ComponentType;
}

export function MDXContent({ code }: { code: string }) {
  return <div className="mdx">{createElement(getMDXComponent(code))}</div>;
}
