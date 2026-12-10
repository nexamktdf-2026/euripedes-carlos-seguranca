import type { ReactNode } from "react";

export default function TituloSecao({ titulo, sub, claro, centro }: { titulo: ReactNode; sub?: string; claro?: boolean; centro?: boolean }) {
  return (
    <div className={`mb-10 max-w-3xl ${centro ? "mx-auto text-center" : ""}`}>
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl ${claro ? "text-white" : "text-navy"}`}>{titulo}</h2>
      <div className={`hazard mt-5 h-1.5 w-20 rounded-full ${centro ? "mx-auto" : ""}`} aria-hidden />
      {sub && <p className={`mt-5 text-lg leading-relaxed ${claro ? "text-white/75" : "text-navy/70"}`}>{sub}</p>}
    </div>
  );
}
