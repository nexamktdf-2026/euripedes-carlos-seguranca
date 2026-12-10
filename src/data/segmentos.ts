import type { IconeNome } from "../lib/icons";

export interface Segmento {
  id: string;
  nome: string;
  icone: IconeNome;
  descricao: string;
  /** NRs frequentemente associadas ao segmento — informação educativa, não promessa de serviço. */
  normas: string[];
}

export const segmentos: Segmento[] = [
  { id: "industrias", nome: "Indústrias", icone: "factory",
    descricao: "Máquinas, instalações elétricas, movimentação de materiais e agentes ocupacionais fazem parte da rotina industrial.",
    normas: ["nr-06", "nr-10", "nr-11", "nr-12"] },
  { id: "construcao", nome: "Construção civil", icone: "building",
    descricao: "Obras reúnem trabalho em altura, escavações, andaimes e muitas frentes simultâneas.",
    normas: ["nr-18", "nr-35", "nr-06"] },
  { id: "comercio", nome: "Empresas comerciais", icone: "store",
    descricao: "Armazenagem, ergonomia, prevenção de incêndios e organização do ambiente também exigem atenção no comércio.",
    normas: ["nr-17", "nr-23", "nr-11"] },
  { id: "instituicoes", nome: "Instituições", icone: "landmark",
    descricao: "Escolas, entidades e órgãos precisam cuidar de pessoas, instalações e rotas de emergência.",
    normas: ["nr-05", "nr-23", "nr-24"] },
  { id: "servicos", nome: "Prestadores de serviços", icone: "wrench",
    descricao: "Equipes em campo e atividades terceirizadas pedem gestão de riscos e orientação adequada.",
    normas: ["nr-01", "nr-06", "nr-35"] },
  { id: "rural", nome: "Empresas rurais", icone: "sprout",
    descricao: "Atividades no campo envolvem máquinas, produtos químicos, animais e exposição ao tempo.",
    normas: ["nr-31", "nr-21", "nr-06"] },
];
