import { Link } from "react-router-dom";
import PaginaTopo from "../components/PaginaTopo";
import Reveal from "../components/Reveal";
import Botao from "../components/Botao";
import { Provisorio, Pendente } from "../components/Provisorio";
import { cursos, type Curso } from "../data/cursos";
import { normaPorId, rotuloNR } from "../data/normas";
import { useSeo } from "../hooks/useSeo";

function Linha({ r, v }: { r: string; v?: string }) {
  if (!v) return null;
  return <div><dt className="text-sm font-semibold text-navy/60">{r}</dt><dd className="mt-0.5">{v}</dd></div>;
}

function CursoCard({ c }: { c: Curso }) {
  const n = normaPorId(c.nr);
  const q = new URLSearchParams({ treinamento: `${n ? rotuloNR(n) + " — " : ""}${c.tema}` }).toString();
  return (
    <article id={c.id} className="scroll-mt-28 flex flex-col rounded-2xl bg-white p-6 shadow-elev">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 min-w-[4rem] place-items-center rounded-lg bg-navy px-2 font-display font-extrabold text-amarelo">{n ? rotuloNR(n) : c.nr}</span>
        {!c.publicado && <Provisorio>Disponibilidade a confirmar</Provisorio>}
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug">{c.publicado && c.nome ? c.nome : c.tema}</h3>
      {c.publicado ? (
        <dl className="mt-4 space-y-3 text-[15px] text-navy/80">
          <Linha r="Objetivo" v={c.objetivo} /><Linha r="Público-alvo" v={c.publicoAlvo} />
          {c.conteudo && <div><dt className="text-sm font-semibold text-navy/60">Conteúdo programático</dt><dd><ul className="mt-1 list-disc pl-5">{c.conteudo.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>}
          <Linha r="Carga horária" v={c.cargaHoraria} /><Linha r="Modalidade" v={c.modalidade} /><Linha r="Requisitos" v={c.requisitos} />
          <Linha r="Avaliação" v={c.avaliacao} /><Linha r="Certificado" v={c.certificado} />
        </dl>
      ) : (
        <p className="mt-3 text-[15px] leading-relaxed text-navy/75">{c.sobreTema}</p>
      )}
      <div className="mt-auto flex flex-col gap-3 pt-6">
        {n && <Link className="text-sm font-semibold text-azul underline-offset-4 hover:underline" to={`/normas-regulamentadoras/${n.id}`}>Entenda a {rotuloNR(n)}</Link>}
        <Botao to={`/contato?${q}#formulario`} variante="laranja">{c.publicado ? "Solicitar orçamento" : "Consultar disponibilidade"}</Botao>
      </div>
    </article>
  );
}

export default function Cursos() {
  useSeo({ title: "Cursos e Treinamentos de NRs | Carlos Eurípides", description: "Capacitação e treinamentos relacionados às Normas Regulamentadoras para empresas e trabalhadores. Consulte disponibilidade e solicite orçamento.", path: "/cursos" });
  return (
    <>
      <PaginaTopo titulo="CAPACITAÇÃO QUE FAZ A DIFERENÇA NO AMBIENTE DE TRABALHO." sub="A capacitação dos trabalhadores é uma das principais ferramentas para fortalecer a prevenção de acidentes e promover ambientes profissionais mais seguros." />
      <section className="bg-nevoa section-y">
        <div className="container-x">
          <div className="mb-8 space-y-3">
            <Pendente>Catálogo em preparação: nenhum treinamento foi confirmado ainda. Os temas abaixo são uma estrutura inicial e só serão publicados após a confirmação de qualificação, habilitação e condições legais do profissional para ministrá-los.</Pendente>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cursos.map((c, i) => <Reveal key={c.id} delay={(i % 3) * 0.05}><CursoCard c={c} /></Reveal>)}
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="container-x max-w-3xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Sobre certificados</h2>
          <div className="prose-sst mt-5 text-lg">
            <p>A emissão de certificado depende dos requisitos aplicáveis a cada treinamento, como conteúdo, carga horária, avaliação, registros, instrutores e demais exigências da regulamentação pertinente.</p>
            <p>Antes de contratar, converse com o profissional para confirmar o que se aplica ao treinamento de interesse da sua empresa.</p>
          </div>
          <Botao to="/contato#formulario" className="mt-4">Solicitar um orçamento</Botao>
        </div>
      </section>
    </>
  );
}
