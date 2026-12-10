import { useState, type FormEvent } from "react";
import { Copy, Send } from "lucide-react";
import { servicos } from "../data/servicos";
import { cursos } from "../data/cursos";
import { segmentos } from "../data/segmentos";
import { normaPorId, rotuloNR } from "../data/normas";
import { profissional, temWhatsapp } from "../data/profissional";
import { linkWhatsapp } from "../lib/whatsapp";

interface Campos {
  nome: string; empresa: string; telefone: string; email: string; cidade: string;
  segmento: string; servico: string; treinamento: string; colaboradores: string; mensagem: string;
}
const vazio: Campos = { nome: "", empresa: "", telefone: "", email: "", cidade: "", segmento: "", servico: "", treinamento: "", colaboradores: "", mensagem: "" };
const faixas = ["Até 10", "11 a 50", "51 a 100", "101 a 500", "Mais de 500"];

function validar(c: Campos) {
  const e: Partial<Record<keyof Campos, string>> = {};
  if (c.nome.trim().length < 3) e.nome = "Informe seu nome completo.";
  if (c.telefone.replace(/\D/g, "").length < 10) e.telefone = "Informe um telefone com DDD.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) e.email = "Informe um e-mail válido.";
  if (!c.servico) e.servico = "Escolha o tipo de serviço desejado.";
  if (c.mensagem.trim().length < 5) e.mensagem = "Conte brevemente o que você precisa.";
  return e;
}

function montarMensagem(c: Campos) {
  const l = (r: string, v: string) => (v.trim() ? `*${r}:* ${v.trim()}` : null);
  return [
    `Olá, ${profissional.nome}! Gostaria de solicitar um orçamento.`, "",
    l("Nome", c.nome), l("Empresa", c.empresa), l("Telefone", c.telefone), l("E-mail", c.email), l("Cidade", c.cidade),
    l("Segmento", c.segmento), l("Serviço desejado", c.servico), l("Treinamento de interesse", c.treinamento),
    l("Colaboradores", c.colaboradores), "", l("Mensagem", c.mensagem),
  ].filter((x) => x !== null).join("\n");
}

const campo = "mt-1.5 w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-base text-navy placeholder:text-navy/40 focus:border-azul focus:outline-none focus:ring-2 focus:ring-azul/40";

export default function OrcamentoForm({ id = "formulario", servicoInicial = "", treinamentoInicial = "" }: { id?: string; servicoInicial?: string; treinamentoInicial?: string }) {
  const [c, setC] = useState<Campos>({ ...vazio, servico: servicoInicial, treinamento: treinamentoInicial });
  const [erros, setErros] = useState<ReturnType<typeof validar>>({});
  const [estado, setEstado] = useState<"idle" | "aberto" | "semwhats">("idle");
  const [copiado, setCopiado] = useState(false);
  const set = (k: keyof Campos) => (e: { target: { value: string } }) => setC((p) => ({ ...p, [k]: e.target.value }));

  const temas = cursos.map((x) => {
    const n = normaPorId(x.nr);
    return `${n ? rotuloNR(n) + " — " : ""}${x.tema}`;
  });

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const er = validar(c);
    setErros(er);
    if (Object.keys(er).length) {
      const primeiro = Object.keys(er)[0];
      document.getElementById(`${id}-${primeiro}`)?.focus();
      return;
    }
    const link = linkWhatsapp(montarMensagem(c));
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
      setEstado("aberto");
    } else {
      setEstado("semwhats");
    }
  };

  const copiar = async () => {
    try { await navigator.clipboard.writeText(montarMensagem(c)); setCopiado(true); setTimeout(() => setCopiado(false), 2500); } catch { /* sem permissão */ }
  };

  const F = ({ k, rotulo, obrig, children }: { k: keyof Campos; rotulo: string; obrig?: boolean; children: React.ReactNode }) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="text-sm font-semibold text-navy">{rotulo}{obrig && <span aria-hidden className="text-laranja"> *</span>}</label>
      {children}
      {erros[k] && <p id={`${id}-${k}-erro`} className="mt-1 text-sm text-red-700" role="alert">{erros[k]}</p>}
    </div>
  );
  const ia = (k: keyof Campos) => ({ id: `${id}-${k}`, value: c[k], onChange: set(k), className: campo, "aria-invalid": !!erros[k], "aria-describedby": erros[k] ? `${id}-${k}-erro` : undefined });

  return (
    <form onSubmit={enviar} noValidate id={id} className="on-light rounded-2xl bg-white p-6 shadow-elev sm:p-9" aria-label="Solicitação de orçamento">
      <div className="grid gap-5 sm:grid-cols-2">
        <F k="nome" rotulo="Nome completo" obrig><input autoComplete="name" {...ia("nome")} /></F>
        <F k="empresa" rotulo="Nome da empresa"><input autoComplete="organization" {...ia("empresa")} /></F>
        <F k="telefone" rotulo="Telefone" obrig><input type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" {...ia("telefone")} /></F>
        <F k="email" rotulo="E-mail" obrig><input type="email" autoComplete="email" {...ia("email")} /></F>
        <F k="cidade" rotulo="Cidade"><input autoComplete="address-level2" {...ia("cidade")} /></F>
        <F k="segmento" rotulo="Segmento da empresa">
          <select {...ia("segmento")}><option value="">Selecione</option>{segmentos.map((s) => <option key={s.id}>{s.nome}</option>)}<option>Outro</option></select>
        </F>
        <F k="servico" rotulo="Tipo de serviço desejado" obrig>
          <select {...ia("servico")}><option value="">Selecione</option>{servicos.map((s) => <option key={s.id}>{s.nome}</option>)}<option>Outro / ainda não sei</option></select>
        </F>
        <F k="treinamento" rotulo="Treinamento de interesse">
          <select {...ia("treinamento")}><option value="">Selecione</option>{temas.map((t) => <option key={t}>{t}</option>)}<option>Outro / ainda não sei</option></select>
        </F>
        <F k="colaboradores" rotulo="Quantidade de colaboradores">
          <select {...ia("colaboradores")}><option value="">Selecione</option>{faixas.map((f) => <option key={f}>{f}</option>)}</select>
        </F>
      </div>
      <div className="mt-5">
        <F k="mensagem" rotulo="Mensagem" obrig><textarea rows={4} {...ia("mensagem")} /></F>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-laranja px-7 py-3 font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-[#ff8a3d]">
          <Send className="h-4 w-4" aria-hidden />{temWhatsapp ? "Enviar pelo WhatsApp" : "Preparar mensagem"}
        </button>
        <p className="text-sm text-navy/60">{temWhatsapp ? "O WhatsApp abrirá com a mensagem pronta. Você confirma o envio por lá." : "Campos com * são obrigatórios."}</p>
      </div>

      <div aria-live="polite">
        {estado === "aberto" && (
          <div className="mt-6 rounded-lg border border-azul/30 bg-azul/10 p-4 text-sm text-navy">
            Abrimos o WhatsApp com sua mensagem preenchida. Ela <strong>ainda não foi enviada</strong>: toque em enviar na conversa para concluir. Se a janela não abriu, <a className="font-semibold underline" target="_blank" rel="noopener noreferrer" href={linkWhatsapp(montarMensagem(c)) ?? "#"}>clique aqui</a>.
          </div>
        )}
        {estado === "semwhats" && (
          <div className="mt-6 rounded-lg border border-amarelo bg-amarelo/20 p-4 text-sm text-navy">
            <p><strong>Nada foi enviado.</strong> O número de WhatsApp do profissional ainda não foi configurado neste site, por isso não foi possível abrir a conversa. Sua mensagem está pronta abaixo; copie e envie assim que houver um canal de contato disponível.</p>
            <textarea readOnly aria-label="Mensagem preparada" rows={8} value={montarMensagem(c)} className="mt-3 w-full rounded border border-navy/20 bg-white p-3 text-sm" />
            <button type="button" onClick={copiar} className="mt-2 inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white"><Copy className="h-4 w-4" aria-hidden />{copiado ? "Copiado!" : "Copiar mensagem"}</button>
          </div>
        )}
      </div>
    </form>
  );
}
