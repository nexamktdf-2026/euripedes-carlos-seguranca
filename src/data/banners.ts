import type { ArteTipo } from "../components/ImageSlot";

export interface Banner {
  id: string;
  imagem: string; // chave em data/imagens.ts
  alt: string;
  tipo: ArteTipo;
  titulo: string;
  texto: string;
  botoes: { rotulo: string; to: string; primario?: boolean }[];
}

export const banners: Banner[] = [
  { id: "epi", imagem: "hero1", tipo: "epi",
    alt: "Trabalhador usando capacete, óculos de proteção, luvas, botas e colete de segurança em ambiente industrial",
    titulo: "SEGURANÇA COMEÇA COM PREVENÇÃO.",
    texto: "A utilização correta dos Equipamentos de Proteção Individual é fundamental para proteger vidas e reduzir riscos nas atividades profissionais.",
    botoes: [{ rotulo: "Conheça os treinamentos", to: "/cursos", primario: true }, { rotulo: "Fale com um especialista", to: "/contato#formulario" }] },
  { id: "epc", imagem: "hero2", tipo: "epc",
    alt: "Ambiente industrial ou de construção com sistemas de proteção coletiva",
    titulo: "PROTEGER O AMBIENTE É PROTEGER VIDAS.",
    texto: "A segurança coletiva é essencial para criar ambientes de trabalho mais seguros e reduzir a exposição dos trabalhadores aos riscos ocupacionais.",
    botoes: [{ rotulo: "Conheça nossos serviços", to: "/servicos", primario: true }, { rotulo: "Solicite atendimento", to: "/contato#formulario" }] },
  { id: "treinamento", imagem: "hero3", tipo: "treino",
    alt: "Profissional conduzindo treinamento de Segurança do Trabalho",
    titulo: "CONHECIMENTO QUE TRANSFORMA. CAPACITAÇÃO QUE PROTEGE.",
    texto: "Treinamentos e capacitações voltados à conscientização, prevenção e segurança dos trabalhadores.",
    botoes: [{ rotulo: "Conheça os treinamentos", to: "/cursos", primario: true }, { rotulo: "Solicite um orçamento", to: "/contato#formulario" }] },
  { id: "nrs", imagem: "hero4", tipo: "normas",
    alt: "Técnico de segurança analisando documentação e orientando trabalhadores",
    titulo: "SEGURANÇA E CONFORMIDADE COMEÇAM COM CONHECIMENTO.",
    texto: "Conheça as Normas Regulamentadoras e entenda sua importância para a segurança e saúde nos ambientes de trabalho.",
    botoes: [{ rotulo: "Explorar as NRs", to: "/normas-regulamentadoras", primario: true }, { rotulo: "Entre em contato", to: "/contato" }] },
];
