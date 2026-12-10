import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { icones } from "../lib/icons";
import type { Servico } from "../data/servicos";
import { type Norma, rotuloNR, temas } from "../data/normas";
import { Provisorio } from "./Provisorio";
import ImageSlot, { type ArteTipo } from "./ImageSlot";

const artePorServico: Record<string, ArteTipo> = {
  "orientacao-sst": "normas", "treinamentos-corporativos": "treino", "capacitacao-epi": "epi", "orientacao-epc": "epc",
  "treinamentos-nrs": "normas", "prevencao-acidentes": "obra", "conscientizacao": "pessoas", "capacitacao-equipes": "treino",
};

export function ServicoCard({ s }: { s: Servico }) {
  const Icone = icones[s.icone];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-elev transition duration-300 hover:-translate-y-1">
      <div className="relative h-40 overflow-hidden">
        <div className="h-full w-full transition duration-500 group-hover:scale-105"><ImageSlot alt={`Ilustração: ${s.nome}`} tipo={artePorServico[s.id] ?? "epi"} /></div>
        <span className="absolute bottom-3 left-4 grid h-11 w-11 place-items-center rounded-lg bg-amarelo text-navy"><Icone className="h-6 w-6" aria-hidden /></span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {!s.confirmado && <div className="mb-3"><Provisorio>Serviço a confirmar</Provisorio></div>}
        <h3 className="text-xl font-bold leading-snug">{s.nome}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-navy/75">{s.descricao}</p>
        <p className="mt-3 text-sm font-semibold text-azul">{s.beneficio}</p>
        <Link to={`/contato?servico=${encodeURIComponent(s.nome)}#formulario`} className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-navy underline-offset-4 hover:underline">
          Falar sobre este serviço <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function NormaCard({ n }: { n: Norma }) {
  const revogada = n.status === "revogada";
  return (
    <article className={`group flex flex-col rounded-2xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-elev ${revogada ? "border-navy/10 opacity-90" : "border-navy/10"}`}>
      <div className="flex items-center justify-between">
        <span className={`grid h-14 min-w-[4.25rem] place-items-center rounded-lg px-3 font-display text-lg font-extrabold ${revogada ? "bg-navy/10 text-navy/60 line-through" : "bg-navy text-amarelo"}`}>{rotuloNR(n)}</span>
        {revogada ? <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">Revogada</span> : <span className="rounded-full bg-azul/10 px-3 py-1 text-xs font-semibold text-azul">Vigente</span>}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug">{n.nome}</h3>
      <p className="mt-2 text-sm leading-relaxed text-navy/70">{n.resumo}</p>
      <p className="mt-3 text-xs text-navy/55">{n.temas.map((t) => temas[t]).join(" · ")}</p>
      <Link to={`/normas-regulamentadoras/${n.id}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 font-semibold text-azul underline-offset-4 hover:underline">
        Conhecer esta norma <ArrowUpRight className="h-4 w-4" aria-hidden />
      </Link>
    </article>
  );
}
