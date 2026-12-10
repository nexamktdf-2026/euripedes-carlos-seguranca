import PaginaTopo from "../components/PaginaTopo";
import Botao from "../components/Botao";
import { useSeo } from "../hooks/useSeo";

export default function NotFound() {
  useSeo({ title: "Página não encontrada | Carlos Eurípides", description: "A página procurada não existe.", path: "/404", noindex: true });
  return (
    <>
      <PaginaTopo titulo="Página não encontrada" sub="O endereço pode ter mudado ou não existe. Volte ao início ou consulte a biblioteca de NRs." />
      <section className="section-y"><div className="container-x flex flex-wrap gap-4"><Botao to="/">Voltar ao início</Botao><Botao to="/normas-regulamentadoras" variante="claro">Biblioteca de NRs</Botao></div></section>
    </>
  );
}
