import { HardHat, ShieldCheck, GraduationCap, FileText, Users, Building2 } from "lucide-react";
import { imagens } from "../data/imagens";
import { MODO_RASCUNHO } from "../data/profissional";

const arte = {
  epi: { Icone: HardHat, a: "#163A63", b: "#1677D2" },
  epc: { Icone: ShieldCheck, a: "#101D32", b: "#163A63" },
  treino: { Icone: GraduationCap, a: "#163A63", b: "#101D32" },
  normas: { Icone: FileText, a: "#101D32", b: "#1677D2" },
  pessoas: { Icone: Users, a: "#163A63", b: "#1677D2" },
  obra: { Icone: Building2, a: "#101D32", b: "#163A63" },
} as const;

export type ArteTipo = keyof typeof arte;

interface Props {
  /** chave em src/data/imagens.ts */
  chave?: string;
  alt: string;
  tipo?: ArteTipo;
  className?: string;
  eager?: boolean;
}

/**
 * Exibe a fotografia configurada em src/data/imagens.ts.
 * Sem foto: composição gráfica provisória (sem inventar imagens de pessoas ou clientes).
 */
export default function ImageSlot({ chave, alt, tipo = "epi", className = "", eager }: Props) {
  const src = chave ? imagens[chave] : "";
  if (src) {
    return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={`h-full w-full object-cover ${className}`} />;
  }
  const { Icone, a, b } = arte[tipo];
  return (
    <div role="img" aria-label={alt} className={`relative h-full w-full overflow-hidden ${className}`} style={{ backgroundColor: a }}>
      <div className="absolute inset-0 blueprint" />
      <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 85% 10%, ${b}cc 0%, transparent 60%)` }} />
      <Icone aria-hidden className="absolute -bottom-6 -right-4 h-[78%] w-auto text-white/[0.09]" strokeWidth={1} />
      <Icone aria-hidden className="absolute left-5 top-5 h-9 w-9 text-amarelo" strokeWidth={1.6} />
      <div className="hazard absolute bottom-0 left-0 h-1.5 w-1/3" />
      {MODO_RASCUNHO && (
        <span className="absolute bottom-3 right-3 rounded bg-navy/70 px-2 py-1 text-[11px] font-medium text-white/80">
          Espaço para fotografia
        </span>
      )}
    </div>
  );
}
