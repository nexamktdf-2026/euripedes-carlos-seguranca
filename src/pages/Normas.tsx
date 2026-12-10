import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import PaginaTopo from "../components/PaginaTopo";
import { NormaCard } from "../components/Cards";
import { normas, temas, type Tema, urlOficialListaNRs, verificadoEm } from "../data/normas";
import { useSeo } from "../hooks/useSeo";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Normas() {
  useSeo({ title: "Normas Regulamentadoras (NRs) | Biblioteca de NRs | Carlos Eurípides", description: "Consulte as Normas Regulamentadoras de Segurança e Saúde no Trabalho: pesquisa por número ou tema, resumo de cada NR e link para o texto oficial.", path: "/normas-regulamentadoras" });
  const [sp, setSp] = useSearchParams();
  const q = sp.get("q") ?? "";
  const tema = (sp.get("tema") ?? "") as Tema | "";
  const numero = sp.get("nr") ?? "";

  const atualizar = (k: string, v: string) => {
    const n = new URLSearchParams(sp);
    if (v) n.set(k, v); else n.delete(k);
    setSp(n, { replace: true });
  };

  const filtradas = useMemo(() => {
    const t = norm(q.trim());
    return normas.filter((n) => {
      if (numero && String(n.numero) !== numero) return false;
      if (tema && !n.temas.includes(tema)) return false;
      if (!t) return true;
      const alvo = norm(`nr ${n.numero} nr-${String(n.numero).padStart(2, "0")} ${n.nome} ${n.resumo} ${n.temas.map((x) => temas[x]).join(" ")}`);
      return t.split(/\s+/).every((p) => alvo.includes(p));
    });
  }, [q, tema, numero]);

  const vigentes = filtradas.filter((n) => n.status === "vigente");
  const revogadas = filtradas.filter((n) => n.status === "revogada");
  const filtrando = !!(q || tema || numero);
  const ctl = "min-h-[48px] rounded-lg border border-navy/20 bg-white px-4 py-3 text-base focus:border-azul focus:outline-none focus:ring-2 focus:ring-azul/40";

  return (
    <>
      <PaginaTopo titulo="CONHEÇA AS NORMAS REGULAMENTADORAS" sub="Informação e conhecimento são fundamentais para construir ambientes de trabalho mais seguros." />
      <section className="bg-nevoa section-y on-light">
        <div className="container-x">
          <div role="search" className="grid gap-4 rounded-2xl bg-white p-5 shadow-elev md:grid-cols-[2fr_1fr_1fr_auto]">
            <div>
              <label htmlFor="busca" className="text-sm font-semibold">Pesquisar</label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/50" aria-hidden />
                <input id="busca" type="search" value={q} onChange={(e) => atualizar("q", e.target.value)} placeholder="Número, nome ou assunto" className={`${ctl} w-full pl-12`} />
              </div>
            </div>
            <div>
              <label htmlFor="f-nr" className="text-sm font-semibold">Número</label>
              <select id="f-nr" value={numero} onChange={(e) => atualizar("nr", e.target.value)} className={`${ctl} mt-1.5 w-full`}>
                <option value="">Todas</option>
                {normas.map((n) => <option key={n.id} value={n.numero}>NR-{String(n.numero).padStart(2, "0")}{n.status === "revogada" ? " (revogada)" : ""}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="f-tema" className="text-sm font-semibold">Tema</label>
              <select id="f-tema" value={tema} onChange={(e) => atualizar("tema", e.target.value)} className={`${ctl} mt-1.5 w-full`}>
                <option value="">Todos</option>
                {(Object.keys(temas) as Tema[]).map((t) => <option key={t} value={t}>{temas[t]}</option>)}
              </select>
            </div>
            <div className="flex items-end">
              <button type="button" disabled={!filtrando} onClick={() => setSp({}, { replace: true })} className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-navy/20 px-4 font-semibold disabled:opacity-40"><X className="h-4 w-4" aria-hidden />Limpar</button>
            </div>
          </div>

          <p className="mt-6 text-sm text-navy/70" aria-live="polite">{vigentes.length} norma(s) vigente(s) encontrada(s){revogadas.length ? ` e ${revogadas.length} revogada(s)` : ""}.</p>

          {vigentes.length === 0 && revogadas.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow-elev">
              <p className="text-lg font-semibold">Nenhuma NR encontrada.</p>
              <p className="mt-2 text-navy/70">Tente buscar pelo número (ex.: 35) ou por um assunto (ex.: altura, incêndio, máquinas).</p>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{vigentes.map((n) => <NormaCard key={n.id} n={n} />)}</div>
          )}

          {revogadas.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold">Área histórica: normas revogadas</h2>
              <p className="mt-2 max-w-2xl text-navy/70">Estas normas não estão mais em vigor e são exibidas apenas como registro. Não representam obrigações atuais.</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{revogadas.map((n) => <NormaCard key={n.id} n={n} />)}</div>
            </div>
          )}

          <aside className="mt-14 rounded-2xl border border-navy/10 bg-white p-6 text-sm leading-relaxed text-navy/75">
            <p>Os conteúdos desta página possuem finalidade informativa e não substituem a consulta ao texto oficial e atualizado das Normas Regulamentadoras, à legislação aplicável ou à orientação de profissionais legalmente habilitados.</p>
            <p className="mt-3">Situação das NRs conferida na lista do Ministério do Trabalho e Emprego em {verificadoEm.split("-").reverse().join("/")}. <a className="font-semibold text-azul underline" href={urlOficialListaNRs} target="_blank" rel="noopener noreferrer">Consultar a lista oficial no gov.br</a>.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
