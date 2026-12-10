export const navegacao = [
  { rotulo: "Início", to: "/" },
  { rotulo: "Sobre", to: "/sobre" },
  { rotulo: "Serviços", to: "/servicos" },
  { rotulo: "Cursos e Treinamentos", to: "/cursos" },
  { rotulo: "Normas Regulamentadoras", to: "/normas-regulamentadoras" },
  { rotulo: "Contato", to: "/contato" },
] as const;

export const navegacaoRodape = [
  ...navegacao,
  { rotulo: "Empresas e segmentos", to: "/empresas" },
];
