import { Link } from "react-router-dom";
import PaginaTopo from "../components/PaginaTopo";
import Reveal from "../components/Reveal";
import Botao from "../components/Botao";
import { segmentos } from "../data/segmentos";
import { normaPorId, rotuloNR } from "../data/normas";
import { icones } from "../lib/icons";
import { useSeo } from "../hooks/useSeo";

export default function Empresas() {
  useSeo({ title: "Segurança do Trabalho para Empresas e Segmentos | Carlos Eurípides", description: "Veja temas de Segurança e Saúde no Trabalho para indústrias, construção civil, comércio, instituições, prestadores de serviços e empresas rurais.", path: "/empresas" });
  return (
    <>
      <PaginaTopo titulo="SEGURANÇA DO TRABALHO PARA EMPRESAS QUE VALORIZAM PESSOAS." sub="Cada segmento tem riscos próprios. Conheça os principais temas e as NRs mais associadas a cada um." />
      <section className="bg-nevoa section-y">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {segmentos.map((s, i) => {
            const I = icones[s.icone];
            return (
              <Reveal key={s.id} delay={(i % 3) * 0.05}>
                <article className="h-full rounded-2xl bg-white p-7 shadow-elev">
                  <I className="h-9 w-9 text-azul" aria-hidden />
                  <h2 className="mt-4 text-2xl font-bold">{s.nome}</h2>
                  <p className="mt-3 leading-relaxed text-navy/75">{s.descricao}</p>
                  <p className="mt-5 text-sm font-semibold text-navy/60">NRs frequentemente relacionadas</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {s.normas.map((id) => { const n = normaPorId(id); return n ? <li key={id}><Link to={`/normas-regulamentadoras/${id}`} className="inline-block rounded-full bg-navy px-3 py-1.5 text-sm font-semibold text-amarelo hover:bg-deep">{rotuloNR(n)}</Link></li> : null; })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="container-x mt-12"><Botao to="/contato#formulario">Solicitar atendimento empresarial</Botao></div>
      </section>
    </>
  );
}
