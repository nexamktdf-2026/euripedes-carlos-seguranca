/**
 * DADOS DO PROFISSIONAL — única fonte de verdade para informações pessoais.
 * Campos vazios ("" / null / []) NÃO são exibidos como fato: o site mostra um aviso
 * de conteúdo pendente (apenas no modo rascunho) ou omite o item.
 */

/** true = mostra avisos de "conteúdo provisório". Mude para false somente após a validação do cliente. */
export const MODO_RASCUNHO = true;

export const profissional = {
  nome: "Carlos Eurípides",
  cargo: "Técnico em Segurança do Trabalho",
  segmento: "Segurança e Saúde no Trabalho",

  /** WhatsApp somente com dígitos, com DDI + DDD. Ex.: "5562999999999". Vazio = não configurado. */
  whatsapp: "",
  telefone: "",
  email: "",
  instagram: "", // ex.: "https://instagram.com/usuario"

  cidade: "",
  uf: "",
  /** Atendimento (presencial, in company, online…) — a confirmar. */
  modalidadeAtendimento: "",

  /** Informações pessoais a confirmar. Nada aqui é exibido enquanto estiver vazio. */
  anosExperiencia: null as number | null,
  razaoSocial: "",
  cnpj: "",
  registroProfissional: "",
  formacao: [] as string[],
  qualificacoes: [] as string[],
  diferenciais: [] as string[],
  fotoPerfil: "", // caminho em /public/images, ex.: "/images/carlos.webp"

  /** Crédito do rodapé. Adicione o link quando o site oficial da NEXA MKT estiver definido. */
  credito: { texto: "Site desenvolvido por NEXA MKT", url: "" },
};

export const temWhatsapp = profissional.whatsapp.replace(/\D/g, "").length >= 10;
