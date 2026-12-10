import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { navegacaoRodape } from "../data/navegacao";
import { profissional, MODO_RASCUNHO, temWhatsapp } from "../data/profissional";
import { servicos } from "../data/servicos";
import { linkWhatsapp } from "../lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const local = [profissional.cidade, profissional.uf].filter(Boolean).join(" - ");
  const wa = linkWhatsapp("Olá, Carlos! Vim pelo site.");
  const cred = profissional.credito;
  return (
    <footer className="bg-navy text-white/80">
      <div className="hazard h-1.5" aria-hidden />
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-amarelo text-navy"><ShieldCheck className="h-5 w-5" strokeWidth={2.4} aria-hidden /></span>
            <span className="font-display text-lg font-bold">{profissional.nome}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            {profissional.cargo} atuando em {profissional.segmento}: orientação, capacitação e conscientização para ambientes de trabalho mais seguros.
          </p>
        </div>

        <nav aria-label="Rodapé: navegação">
          <h2 className="mb-4 text-base font-semibold text-white">Navegação</h2>
          <ul className="space-y-2 text-sm">
            {navegacaoRodape.map((i) => <li key={i.to}><Link className="hover:text-amarelo" to={i.to}>{i.rotulo}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-base font-semibold text-white">Serviços, cursos e NRs</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-amarelo" to="/servicos">Serviços ({servicos.length} áreas)</Link></li>
            <li><Link className="hover:text-amarelo" to="/cursos">Cursos e treinamentos</Link></li>
            <li><Link className="hover:text-amarelo" to="/normas-regulamentadoras">Biblioteca de Normas Regulamentadoras</Link></li>
            <li><Link className="hover:text-amarelo" to="/politica-de-privacidade">Política de Privacidade</Link></li>
            <li><Link className="hover:text-amarelo" to="/aviso-legal">Aviso legal</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-base font-semibold text-white">Contato</h2>
          <ul className="space-y-3 text-sm">
            {wa && <li><a className="inline-flex items-center gap-2 hover:text-amarelo" href={wa} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a></li>}
            {profissional.telefone && <li><a className="inline-flex items-center gap-2 hover:text-amarelo" href={`tel:${profissional.telefone.replace(/[^\d+]/g, "")}`}><Phone className="h-4 w-4" />{profissional.telefone}</a></li>}
            {profissional.email && <li><a className="inline-flex items-center gap-2 hover:text-amarelo" href={`mailto:${profissional.email}`}><Mail className="h-4 w-4" />{profissional.email}</a></li>}
            {profissional.instagram && <li><a className="inline-flex items-center gap-2 hover:text-amarelo" href={profissional.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="h-4 w-4" />Instagram</a></li>}
            {local && <li className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{local}</li>}
            {!temWhatsapp && !profissional.telefone && !profissional.email && (
              <li><Link className="underline underline-offset-4 hover:text-amarelo" to="/contato#formulario">Use o formulário de orçamento</Link></li>
            )}
          </ul>
          {MODO_RASCUNHO && <p className="mt-4 rounded bg-amarelo/15 px-3 py-2 text-xs text-amarelo">Versão de revisão: dados de contato ainda não informados.</p>}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {profissional.nome}. Todos os direitos reservados.</p>
          <p>
            {cred.url ? <a href={cred.url} target="_blank" rel="noopener noreferrer" className="hover:text-amarelo">{cred.texto}</a> : cred.texto}
          </p>
        </div>
      </div>
    </footer>
  );
}
