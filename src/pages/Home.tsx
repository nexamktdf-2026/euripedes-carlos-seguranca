import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import TituloSecao from "../components/TituloSecao";
import Botao from "../components/Botao";
import ImageSlot from "../components/ImageSlot";
import { ServicoCard, NormaCard } from "../components/Cards";
import { Provisorio } from "../components/Provisorio";
import { servicos } from "../data/servicos";
import { segmentos } from "../data/segmentos";
import { cursos } from "../data/cursos";
import { normas, normaPorId, rotuloNR } from "../data/normas";
import { profissional } from "../data/profissional";
import { icones } from "../lib/icons";
import { useSeo } from "../hooks/useSeo";
import { SITE_URL } from "../lib/site";

const destaquesNR = ["nr-01", "nr-05", "nr-06", "nr-10", "nr-12", "nr-35"].map((id) => normas.find((n) => n.id === id)!);

export default function Home() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  useSeo({
    title: "Carlos Eurípides | Técnico em Segurança do Trabalho e Treinamentos de NRs",
    description: "Técnico em Segurança do Trabalho: orientação em SST, capacitação de equipes, treinamentos relacionados às NRs e biblioteca de Normas Regulamentadoras.",
    path: "/",
    jsonLd: { "@context": "https://schema.org", "@type": "ProfessionalService", name: profissional.nome, description: "Orientação em Segurança e Saúde no Trabalho e capacitação de equipes.", url: SITE_URL },
  });

  const buscar = (e: FormEvent) => { e.preventDefault(); nav(`/normas-regulamentadoras${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); };

  return (
    <>
      <Hero />

      {/* Sobre */}
      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-elev">
              <ImageSlot chave="sobre" tipo="pessoas" alt="Espaço reservado para a fotografia profissional de Carlos Eurípides" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <TituloSecao titulo="Experiência, conhecimento e compromisso com a segurança." />
            <div className="prose-sst text-lg">
              <p>{profissional.nome} é {profissional.cargo} e atua no segmento de {profissional.segmento}, oferecendo orientação profissional e capacitação voltada à prevenção de acidentes e à conscientização dos trabalhadores.</p>
              <p>Com experiência no setor, desenvolve sua atuação buscando contribuir para ambientes de trabalho mais seguros, equipes mais preparadas e empresas mais conscientes de suas responsabilidades.</p>
            </div>
            <Botao to="/sobre" variante="azul" className="mt-3">Conheça a trajetória <ArrowRight className="h-4 w-4" aria-hidden /></Botao>
          </Reveal>
        </div>
      </section>

      {/* Serviços */}
      <section className="bg-nevoa section-y">
        <div className="container-x">
          <Reveal><TituloSecao titulo="Serviços para empresas que levam a prevenção a sério" sub="Apoio prático para organizar a segurança, capacitar equipes e reduzir riscos no dia a dia." /></Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.slice(0, 4).map((s, i) => <Reveal key={s.id} delay={i * 0.06}><ServicoCard s={s} /></Reveal>)}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Botao to="/servicos" variante="azul">Ver todos os serviços</Botao>
            <Provisorio>Serviços sujeitos à confirmação do profissional</Provisorio>
          </div>
        </div>
      </section>

      {/* Treinamentos */}
      <section className="blueprint relative overflow-hidden bg-navy text-white section-y">
        <div className="absolute inset-0 bg-gradient-to-br from-deep/60 via-navy to-navy" aria-hidden />
        <div className="container-x relative">
          <Reveal>
            <TituloSecao claro titulo="CAPACITAÇÃO QUE FAZ A DIFERENÇA NO AMBIENTE DE TRABALHO." sub="A capacitação dos trabalhadores é uma das principais ferramentas para fortalecer a prevenção de acidentes e promover ambientes profissionais mais seguros." />
          </Reveal>
          <p className="mb-5 text-sm text-white/65">Temas de capacitação ligados às NRs. A disponibilidade de cada treinamento será confirmada no atendimento.</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cursos.slice(0, 6).map((c) => {
              const n = normaPorId(c.nr);
              return (
                <li key={c.id}>
                  <Link to={`/cursos#${c.id}`} className="flex h-full items-center gap-4 rounded-xl border border-white/15 bg-white/[0.06] p-4 transition hover:-translate-y-0.5 hover:border-amarelo/60 hover:bg-white/10">
                    <span className="grid h-12 min-w-[4rem] place-items-center rounded-lg bg-amarelo px-2 font-display font-extrabold text-navy">{n ? rotuloNR(n) : c.nr}</span>
                    <span className="font-medium leading-snug">{c.tema}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10"><Botao to="/cursos">Ver cursos e treinamentos</Botao></div>
        </div>
      </section>

      {/* Biblioteca de NRs */}
      <section className="section-y">
        <div className="container-x">
          <Reveal><TituloSecao titulo="CONHEÇA AS NORMAS REGULAMENTADORAS" sub="Informação e conhecimento são fundamentais para construir ambientes de trabalho mais seguros." /></Reveal>
          <form onSubmit={buscar} role="search" className="on-light mb-10 flex max-w-xl gap-2">
            <label htmlFor="busca-home" className="sr-only">Buscar Norma Regulamentadora</label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/50" aria-hidden />
              <input id="busca-home" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busque por número ou tema, ex.: altura" className="min-h-[52px] w-full rounded-lg border border-navy/20 py-3 pl-12 pr-4 focus:border-azul focus:outline-none focus:ring-2 focus:ring-azul/40" />
            </div>
            <button type="submit" className="min-h-[52px] rounded-lg bg-navy px-6 font-semibold text-white hover:bg-deep">Buscar</button>
          </form>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destaquesNR.map((n, i) => <Reveal key={n.id} delay={i * 0.05}><NormaCard n={n} /></Reveal>)}
          </div>
          <div className="mt-10"><Botao to="/normas-regulamentadoras" variante="azul">Explorar todas as NRs</Botao></div>
        </div>
      </section>

      {/* Segmentos */}
      <section className="bg-nevoa section-y">
        <div className="container-x">
          <Reveal><TituloSecao titulo="SEGURANÇA DO TRABALHO PARA EMPRESAS QUE VALORIZAM PESSOAS." sub="Cada segmento tem riscos próprios. Veja os temas de SST mais comuns em cada um." /></Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {segmentos.map((s, i) => {
              const I = icones[s.icone];
              return (
                <Reveal key={s.id} delay={i * 0.05}>
                  <div className="h-full rounded-2xl bg-white p-6 shadow-elev">
                    <I className="h-8 w-8 text-azul" aria-hidden />
                    <h3 className="mt-4 text-xl font-bold">{s.nome}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-navy/75">{s.descricao}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10"><Botao to="/empresas" variante="azul">Ver segmentos e NRs relacionadas</Botao></div>
        </div>
      </section>

      {/* CTA final */}
      <section className="relative overflow-hidden bg-azul text-white section-y">
        <div className="hazard absolute inset-x-0 top-0 h-1.5" aria-hidden />
        <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Vamos conversar sobre a segurança da sua equipe?</h2>
            <p className="mt-4 text-lg text-white/85">Conte o que você precisa e receba orientação sobre o melhor caminho para sua empresa.</p>
          </div>
          <Botao to="/contato#formulario">Solicitar Orçamento</Botao>
        </div>
      </section>
    </>
  );
}
