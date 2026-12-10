import type { IconeNome } from "../lib/icons";

export interface Servico {
  id: string;
  nome: string;
  descricao: string;
  beneficio: string;
  icone: IconeNome;
  /** Defina como true somente após o profissional confirmar que oferece este serviço. */
  confirmado: boolean;
}

export const servicos: Servico[] = [
  { id: "orientacao-sst", nome: "Orientação em Segurança do Trabalho", icone: "compass", confirmado: false,
    descricao: "Apoio para que a empresa entenda suas obrigações em Segurança e Saúde no Trabalho e organize rotinas de prevenção.",
    beneficio: "Decisões mais seguras e rotinas mais claras para a equipe." },
  { id: "treinamentos-corporativos", nome: "Treinamentos corporativos", icone: "presentation", confirmado: false,
    descricao: "Capacitações para grupos de colaboradores, no formato e no conteúdo adequados à atividade da empresa.",
    beneficio: "Equipes mais preparadas para reconhecer e evitar riscos." },
  { id: "capacitacao-epi", nome: "Capacitação em EPIs", icone: "hardhat", confirmado: false,
    descricao: "Orientação sobre escolha, uso correto, guarda, higienização e conservação dos Equipamentos de Proteção Individual.",
    beneficio: "Uso correto dos equipamentos no dia a dia de trabalho." },
  { id: "orientacao-epc", nome: "Orientação sobre EPCs", icone: "shield", confirmado: false,
    descricao: "Conscientização sobre a função dos Equipamentos de Proteção Coletiva e sua importância para o ambiente de trabalho.",
    beneficio: "Proteção que alcança todos que circulam no ambiente." },
  { id: "treinamentos-nrs", nome: "Treinamentos relacionados às NRs", icone: "filetext", confirmado: false,
    descricao: "Capacitações vinculadas às Normas Regulamentadoras, conforme a habilitação do instrutor e as exigências de cada norma.",
    beneficio: "Mais clareza sobre o que cada norma espera de empresas e trabalhadores." },
  { id: "prevencao-acidentes", nome: "Prevenção de acidentes", icone: "alert", confirmado: false,
    descricao: "Ações educativas e orientações para identificar situações de risco e reduzir a chance de acidentes.",
    beneficio: "Ambiente de trabalho com menos incidentes e mais atenção." },
  { id: "conscientizacao", nome: "Conscientização dos trabalhadores", icone: "users", confirmado: false,
    descricao: "Conversas e ações de sensibilização para fortalecer a cultura de segurança entre os colaboradores.",
    beneficio: "Atitudes seguras que se tornam hábito." },
  { id: "capacitacao-equipes", nome: "Capacitação de equipes empresariais", icone: "graduation", confirmado: false,
    descricao: "Programas de capacitação para equipes e lideranças, alinhados à realidade e aos riscos de cada empresa.",
    beneficio: "Lideranças e equipes falando a mesma língua em segurança." },
];
