import PaginaTopo from "../components/PaginaTopo";
import { profissional } from "../data/profissional";
import { useSeo } from "../hooks/useSeo";

export function Privacidade() {
  useSeo({ title: "Política de Privacidade | Carlos Eurípides", description: "Como este site trata dados pessoais informados no formulário de orçamento.", path: "/politica-de-privacidade" });
  return (
    <>
      <PaginaTopo titulo="Política de Privacidade" />
      <section className="section-y"><div className="container-x prose-sst max-w-3xl text-lg">
        <p>Este site é mantido por {profissional.nome}. Esta política explica, de forma resumida, como os dados pessoais são tratados.</p>
        <h2 className="mb-2 mt-8 text-2xl font-bold">Dados que você informa</h2>
        <p>No formulário de orçamento você pode informar nome, empresa, telefone, e-mail, cidade e detalhes da sua necessidade. Esses dados são usados apenas para montar a mensagem de contato.</p>
        <h2 className="mb-2 mt-8 text-2xl font-bold">Como o formulário funciona</h2>
        <p>Este site não possui banco de dados e não armazena as informações do formulário em servidor próprio. A mensagem é preparada no seu navegador e, quando o canal de WhatsApp estiver configurado, aberta no aplicativo para que você mesmo confirme o envio. A partir daí, o tratamento segue as regras do WhatsApp.</p>
        <h2 className="mb-2 mt-8 text-2xl font-bold">Cookies e medição</h2>
        <p>Este site, na versão atual, não utiliza cookies de publicidade. Se ferramentas de medição forem adicionadas no futuro, esta política será atualizada.</p>
        <h2 className="mb-2 mt-8 text-2xl font-bold">Seus direitos</h2>
        <p>Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar informações sobre seus dados, correção ou exclusão pelos canais de contato do site.</p>
        <p className="mt-8 rounded-lg bg-nevoa p-4 text-base">Texto-base informativo. Recomenda-se a revisão por profissional jurídico antes da publicação definitiva.</p>
      </div></section>
    </>
  );
}

export function AvisoLegal() {
  useSeo({ title: "Aviso Legal | Carlos Eurípides", description: "Aviso sobre o caráter informativo dos conteúdos do site, incluindo a biblioteca de Normas Regulamentadoras.", path: "/aviso-legal" });
  return (
    <>
      <PaginaTopo titulo="Aviso legal" />
      <section className="section-y"><div className="container-x prose-sst max-w-3xl text-lg">
        <p>Os conteúdos deste site possuem finalidade informativa e não substituem a consulta ao texto oficial e atualizado das Normas Regulamentadoras, à legislação aplicável ou à orientação de profissionais legalmente habilitados.</p>
        <p>Os resumos das NRs são textos originais e simplificados; não constituem interpretação jurídica. As Normas Regulamentadoras são alteradas com frequência pelo Ministério do Trabalho e Emprego, e a consulta ao texto oficial é indispensável.</p>
        <p>A oferta de serviços e treinamentos depende de confirmação direta com o profissional e do atendimento às exigências legais aplicáveis a cada caso.</p>
      </div></section>
    </>
  );
}
