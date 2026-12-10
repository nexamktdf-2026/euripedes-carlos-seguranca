import { useNavigate } from "react-router-dom";
import { linkWhatsapp } from "../lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

/** Botão flutuante. Sem número configurado, leva ao formulário de contato (não finge abrir o WhatsApp). */
export default function WhatsAppFloat() {
  const link = linkWhatsapp("Olá, Carlos! Vim pelo site e gostaria de falar sobre Segurança do Trabalho.");
  const nav = useNavigate();
  const cls = "group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1FA855] p-3.5 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,.5)] transition hover:scale-105 sm:bottom-7 sm:right-7";
  const rotulo = link ? "Falar no WhatsApp" : "Solicitar atendimento";
  const conteudo = (
    <>
      <span className="relative grid h-7 w-7 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.8s] motion-reduce:hidden" aria-hidden />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[180px] group-hover:pr-2 group-hover:opacity-100 group-focus-visible:max-w-[180px] group-focus-visible:pr-2 group-focus-visible:opacity-100 sm:inline">{rotulo}</span>
    </>
  );
  return link ? (
    <a href={link} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className={cls}>{conteudo}</a>
  ) : (
    <button type="button" aria-label="Solicitar atendimento pelo formulário de contato" className={cls} onClick={() => nav("/contato#formulario")}>{conteudo}</button>
  );
}
