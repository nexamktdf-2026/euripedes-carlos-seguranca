/**
 * CATÁLOGO DE TREINAMENTOS — estrutura preparada.
 * NENHUM curso está confirmado. Carlos Eurípides só deve ministrar/anunciar o que sua
 * qualificação, habilitação e condições legais permitirem.
 *
 * Para publicar um curso: preencha os campos opcionais e mude `publicado` para true.
 * Cursos com publicado:false aparecem apenas como "temas de capacitação — disponibilidade a confirmar".
 */
export interface Curso {
  id: string;
  /** id da NR relacionada, ex.: "nr-35" */
  nr: string;
  tema: string;
  /** Texto informativo sobre o tema (original, sem promessa de oferta). */
  sobreTema: string;
  publicado: boolean;
  // Preencher após confirmação do profissional:
  nome?: string;
  objetivo?: string;
  publicoAlvo?: string;
  conteudo?: string[];
  cargaHoraria?: string;
  modalidade?: string;
  requisitos?: string;
  avaliacao?: string;
  certificado?: string;
}

export const cursos: Curso[] = [
  { id: "nr-01", nr: "nr-01", tema: "Disposições gerais e gerenciamento de riscos", publicado: false,
    sobreTema: "Apresenta os fundamentos da Segurança e Saúde no Trabalho e como os riscos são identificados e gerenciados na empresa." },
  { id: "nr-05", nr: "nr-05", tema: "Comissão Interna de Prevenção de Acidentes e de Assédio", publicado: false,
    sobreTema: "Capacitação ligada à CIPA: papel da comissão, participação dos trabalhadores e ações de prevenção." },
  { id: "nr-06", nr: "nr-06", tema: "Equipamentos de Proteção Individual", publicado: false,
    sobreTema: "Escolha, uso, guarda e conservação dos EPIs, e as responsabilidades de empresa e trabalhador." },
  { id: "nr-10", nr: "nr-10", tema: "Segurança em instalações e serviços em eletricidade", publicado: false,
    sobreTema: "Prevenção de acidentes elétricos para quem trabalha com ou perto de instalações energizadas." },
  { id: "nr-11", nr: "nr-11", tema: "Transporte e movimentação de materiais", publicado: false,
    sobreTema: "Operação segura de equipamentos de movimentação e armazenagem de cargas." },
  { id: "nr-12", nr: "nr-12", tema: "Segurança em máquinas e equipamentos", publicado: false,
    sobreTema: "Riscos de máquinas, dispositivos de segurança e procedimentos de operação e manutenção." },
  { id: "nr-18", nr: "nr-18", tema: "Segurança na indústria da construção", publicado: false,
    sobreTema: "Prevenção de acidentes em canteiros de obras e organização das condições de trabalho." },
  { id: "nr-20", nr: "nr-20", tema: "Inflamáveis e combustíveis", publicado: false,
    sobreTema: "Riscos no manuseio, armazenamento e transporte de líquidos inflamáveis e combustíveis." },
  { id: "nr-23", nr: "nr-23", tema: "Proteção contra incêndios", publicado: false,
    sobreTema: "Prevenção e combate a princípios de incêndio, e abandono seguro do local." },
  { id: "nr-33", nr: "nr-33", tema: "Espaços confinados", publicado: false,
    sobreTema: "Reconhecimento de riscos, permissão de entrada e procedimentos de emergência em espaços confinados." },
  { id: "nr-35", nr: "nr-35", tema: "Trabalho em altura", publicado: false,
    sobreTema: "Prevenção de quedas, planejamento do trabalho e uso de sistemas de proteção em atividades em altura." },
];
