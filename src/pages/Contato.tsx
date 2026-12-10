import { useSearchParams } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import PaginaTopo from "../components/PaginaTopo";
import OrcamentoForm from "../components/OrcamentoForm";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { Pendente } from "../components/Provisorio";
import { profissional, temWhatsapp } from "../data/profissional";
import { linkWhatsapp } from "../lib/whatsapp";
import { useSeo } from "../hooks/useSeo";

export default function Contato() {
  useSeo({ title: "Contato e Solicitação de Orçamento | Carlos Eurípides", description: "Solicite um orçamento de orientação ou treinamento em Segurança do Trabalho. Preencha o formulário e fale com Carlos Eurípides.", path: "/contato" });
  const [sp] = useSearchParams();
  const p = profissional;
  const wa = linkWhatsapp("Olá, Carlos! Vim pelo site.");
  const local = [p.cidade, p.uf].filter(Boolean).join(" - ");
  const item = "flex items-center gap-3 font-medium hover:text-azul";
  return (
    <>
      <PaginaTopo titulo="Solicite um orçamento" sub="Conte o que sua empresa precisa. Preparamos a mensagem e você conclui o envio pelo WhatsApp." />
      <section className="bg-nevoa section-y">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_340px]">
          <OrcamentoForm servicoInicial={sp.get("servico") ?? ""} treinamentoInicial={sp.get("treinamento") ?? ""} />
          <aside className="space-y-5 rounded-2xl bg-white p-7 shadow-elev">
            <h2 className="text-xl font-bold">Outros canais</h2>
            <ul className="space-y-4">
              {wa && <li><a className={item} href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-5 w-5 text-[#1FA855]" />WhatsApp</a></li>}
              {p.telefone && <li><a className={item} href={`tel:${p.telefone.replace(/[^\d+]/g, "")}`}><Phone className="h-5 w-5 text-azul" aria-hidden />{p.telefone}</a></li>}
              {p.email && <li><a className={item} href={`mailto:${p.email}`}><Mail className="h-5 w-5 text-azul" aria-hidden />{p.email}</a></li>}
              {p.instagram && <li><a className={item} href={p.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="h-5 w-5 text-azul" aria-hidden />Instagram</a></li>}
              {local && <li className="flex items-center gap-3 font-medium"><MapPin className="h-5 w-5 text-azul" aria-hidden />{local}</li>}
            </ul>
            {!temWhatsapp && <Pendente>WhatsApp, telefone, e-mail e localização ainda não foram informados pelo profissional.</Pendente>}
            {p.modalidadeAtendimento && <p className="text-sm text-navy/70">Atendimento: {p.modalidadeAtendimento}</p>}
          </aside>
        </div>
      </section>
    </>
  );
}
