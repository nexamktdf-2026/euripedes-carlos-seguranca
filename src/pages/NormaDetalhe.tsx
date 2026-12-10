import { Link, useParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import PaginaTopo from "../components/PaginaTopo";
import Botao from "../components/Botao";
import NotFound from "./NotFound";
import { normas, normaPorId, rotuloNR, temas } from "../data/normas";
import { cursos } from "../data/cursos";
import { useSeo } from "../hooks/useSeo";

function Sec({ t, children }: { t: string; children: React.ReactNode }) {
  return <section className="border-t border-navy/10 py-8 first:border-0 first:pt-0"><h2 className="text-2xl font-bold">{t}</h2><div className="mt-3 text-lg leading-relaxed text-navy/80">{children}</div></section>;
}

export default function NormaDetalhe() {
  const { id = "" } = useParams();
  const n = normaPorId(id);
  useSeo({
    title: n ? `${rotuloNR(n)} — ${n.nome} | Carlos Eurípides` : "Norma não encontrada",
    description: n ? n.resumo : "Norma Regulamentadora não encontrada.",
    path: `/normas-regulamentadoras/${id}`,
    noindex: !n,
  });
  if (!n) return <NotFound />;

  const i = normas.indexOf(n);
  const ant = normas[i - 1];
  const prox = normas[i + 1];
  const revogada = n.status === "revogada";
  const curso = cursos.find((c) => c.nr === n.id);

  return (
    <>
      <PaginaTopo titulo={`${rotuloNR(n)} — ${n.nome}`} sub={n.resumo}>
        <div className="mt-6 flex flex-wrap gap-2 text-sm">
          <span className={`rounded-full px-3 py-1 font-semibold ${revogada ? "bg-red-100 text-red-800" : "bg-azul text-white"}`}>{revogada ? "Revogada" : "Vigente"}</span>
          {n.temas.map((t) => <span key={t} className="rounded-full bg-white/15 px-3 py-1">{temas[t]}</span>)}
        </div>
      </PaginaTopo>

      <article className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="max-w-3xl">
            {n.observacao && (
              <div role="note" className="mb-8 flex gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /><p className="font-medium">{n.observacao}</p></div>
            )}
            <Sec t="Objetivo da norma"><p>{n.objetivo}</p></Sec>
            <Sec t="O que ela estabelece"><p>{n.estabelece}</p></Sec>
            <Sec t="Principais pontos"><ul className="list-disc space-y-2 pl-6">{n.pontos.map((p) => <li key={p}>{p}</li>)}</ul></Sec>
            <Sec t="Onde se aplica"><p>{n.aplicacao}</p></Sec>
            <Sec t="Responsabilidades gerais envolvidas"><p>{n.responsabilidades}</p></Sec>
            <Sec t="Importância para empresas e trabalhadores"><p>{n.importancia}</p></Sec>
            <Sec t="Relação com treinamentos">
              <p>{n.treinamento}</p>
              {curso && <p className="mt-3"><Link className="font-semibold text-azul underline" to={`/cursos#${curso.id}`}>Ver o tema de capacitação relacionado</Link> (disponibilidade a confirmar).</p>}
            </Sec>
            <Sec t="Consulta oficial">
              <p><a className="inline-flex items-center gap-2 font-semibold text-azul underline" href={n.urlOficial} target="_blank" rel="noopener noreferrer">Acessar o texto oficial no gov.br <ExternalLink className="h-4 w-4" aria-hidden /></a></p>
              <p className="mt-2 text-base text-navy/65">Na página oficial, localize a {rotuloNR(n)} na lista de Normas Regulamentadoras.</p>
            </Sec>

            <p className="mt-6 rounded-xl bg-nevoa p-5 text-sm leading-relaxed text-navy/75">Os conteúdos desta página possuem finalidade informativa e não substituem a consulta ao texto oficial e atualizado das Normas Regulamentadoras, à legislação aplicável ou à orientação de profissionais legalmente habilitados.</p>

            <nav aria-label="Navegar entre normas" className="mt-10 flex flex-col justify-between gap-4 sm:flex-row">
              {ant ? <Link to={`/normas-regulamentadoras/${ant.id}`} className="inline-flex items-center gap-2 font-semibold text-azul hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden />{rotuloNR(ant)}</Link> : <span />}
              {prox ? <Link to={`/normas-regulamentadoras/${prox.id}`} className="inline-flex items-center gap-2 font-semibold text-azul hover:underline">{rotuloNR(prox)}<ArrowRight className="h-4 w-4" aria-hidden /></Link> : <span />}
            </nav>
          </div>

          <aside className="h-fit rounded-2xl bg-navy p-6 text-white lg:sticky lg:top-28">
            <h2 className="text-xl font-bold">Dúvidas sobre esta norma na sua empresa?</h2>
            <p className="mt-3 text-white/80">Converse com um profissional de Segurança do Trabalho.</p>
            <Botao to={`/contato?${new URLSearchParams({ treinamento: curso ? `${rotuloNR(n)} — ${curso.tema}` : "" }).toString()}#formulario`} className="mt-5 w-full">Falar com Carlos Eurípides</Botao>
            <Link to="/normas-regulamentadoras" className="mt-4 inline-block text-sm text-white/75 underline-offset-4 hover:text-amarelo hover:underline">Voltar à biblioteca de NRs</Link>
          </aside>
        </div>
      </article>
    </>
  );
}
