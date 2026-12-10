import PaginaTopo from "../components/PaginaTopo";
import Reveal from "../components/Reveal";
import { ServicoCard } from "../components/Cards";
import Botao from "../components/Botao";
import { Pendente } from "../components/Provisorio";
import { servicos } from "../data/servicos";
import { useSeo } from "../hooks/useSeo";

export default function Servicos() {
  useSeo({ title: "Serviços de Segurança do Trabalho | Carlos Eurípides", description: "Orientação em SST, treinamentos corporativos, capacitação em EPIs e EPCs, prevenção de acidentes e conscientização de equipes.", path: "/servicos" });
  return (
    <>
      <PaginaTopo titulo="Serviços de Segurança do Trabalho" sub="Orientação, capacitação e prevenção para empresas de todos os portes." />
      <section className="bg-nevoa section-y">
        <div className="container-x">
          <div className="mb-8"><Pendente>As categorias abaixo são possibilidades de apresentação comercial. Cada serviço deve ser confirmado pelo profissional antes da publicação.</Pendente></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((s, i) => <Reveal key={s.id} delay={(i % 4) * 0.05}><ServicoCard s={s} /></Reveal>)}
          </div>
          <div className="mt-12"><Botao to="/contato#formulario">Solicitar Orçamento</Botao></div>
        </div>
      </section>
    </>
  );
}
