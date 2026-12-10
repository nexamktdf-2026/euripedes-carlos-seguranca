import PaginaTopo from "../components/PaginaTopo";
import TituloSecao from "../components/TituloSecao";
import ImageSlot from "../components/ImageSlot";
import Botao from "../components/Botao";
import { Pendente } from "../components/Provisorio";
import { profissional } from "../data/profissional";
import { useSeo } from "../hooks/useSeo";

function Bloco({ titulo, itens, vazio }: { titulo: string; itens: string[]; vazio: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-elev">
      <h3 className="text-xl font-bold">{titulo}</h3>
      {itens.length ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-navy/80">{itens.map((i) => <li key={i}>{i}</li>)}</ul>
      ) : (
        <div className="mt-4"><Pendente>{vazio}</Pendente></div>
      )}
    </div>
  );
}

export default function Sobre() {
  useSeo({ title: "Sobre Carlos Eurípides | Técnico em Segurança do Trabalho", description: "Conheça Carlos Eurípides, Técnico em Segurança do Trabalho, e sua atuação em prevenção de acidentes, orientação e capacitação em SST.", path: "/sobre" });
  const p = profissional;
  return (
    <>
      <PaginaTopo titulo="Experiência, conhecimento e compromisso com a segurança." sub={`${p.nome} · ${p.cargo}`} />
      <section className="section-y">
        <div className="container-x grid items-start gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-elev">
              {p.fotoPerfil ? <img src={p.fotoPerfil} alt={`${p.nome}, ${p.cargo}`} className="h-full w-full object-cover" loading="lazy" /> : <ImageSlot tipo="pessoas" alt="Espaço reservado para a fotografia profissional" />}
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="prose-sst text-lg">
              <p>{p.nome} é {p.cargo} e atua no segmento de {p.segmento}, oferecendo orientação profissional e capacitação voltada à prevenção de acidentes e à conscientização dos trabalhadores.</p>
              <p>Com experiência no setor, desenvolve sua atuação buscando contribuir para ambientes de trabalho mais seguros, equipes mais preparadas e empresas mais conscientes de suas responsabilidades.</p>
              {p.anosExperiencia && <p><strong>{p.anosExperiencia} anos</strong> de atuação no segmento.</p>}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Bloco titulo="Formação" itens={p.formacao} vazio="Formação a ser informada pelo profissional." />
              <Bloco titulo="Qualificações" itens={p.qualificacoes} vazio="Qualificações e certificações a serem informadas pelo profissional." />
              <Bloco titulo="Áreas de atuação" itens={[p.segmento]} vazio="" />
              <Bloco titulo="Diferenciais profissionais" itens={p.diferenciais} vazio="Diferenciais a serem informados pelo profissional." />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-nevoa section-y">
        <div className="container-x">
          <TituloSecao titulo="Precisa de orientação para sua empresa?" sub="Conte sua necessidade e receba um retorno direto." />
          <Botao to="/contato#formulario">Solicitar Orçamento</Botao>
        </div>
      </section>
    </>
  );
}
