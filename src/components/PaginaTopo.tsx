import type { ReactNode } from "react";

/** Cabeçalho de páginas internas. */
export default function PaginaTopo({ titulo, sub, children }: { titulo: string; sub?: string; children?: ReactNode }) {
  return (
    <section className="blueprint relative overflow-hidden bg-navy pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div className="absolute inset-0 bg-gradient-to-br from-deep/70 via-navy to-navy" aria-hidden />
      <div className="container-x relative">
        <div className="hazard mb-6 h-2 w-24 rounded-full" aria-hidden />
        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl">{titulo}</h1>
        {sub && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{sub}</p>}
        {children}
      </div>
    </section>
  );
}
