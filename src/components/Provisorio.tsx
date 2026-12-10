import { MODO_RASCUNHO } from "../data/profissional";

/** Selo de conteúdo provisório. Só aparece em modo rascunho. */
export function Provisorio({ children = "Conteúdo provisório" }: { children?: string }) {
  if (!MODO_RASCUNHO) return null;
  return <span className="inline-flex items-center rounded-full bg-amarelo/90 px-2.5 py-0.5 text-xs font-semibold text-navy">{children}</span>;
}

/** Cartão para informação pendente do cliente. Só aparece em modo rascunho. */
export function Pendente({ children }: { children: string }) {
  if (!MODO_RASCUNHO) return null;
  return <div className="rounded-lg border border-dashed border-navy/30 bg-nevoa px-4 py-3 text-sm text-navy/70">{children}</div>;
}
