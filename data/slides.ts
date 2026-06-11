export type MomentItem = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export type SlideContent = {
  id: number;
  type:
    | "intro"
    | "stat"
    | "highlight"
    | "moments"
    | "quote"
    | "season"
    | "final";
  title?: string;
  subtitle?: string;
  highlight?: string;
  items?: string[];
  buttonLabel?: string;
};

export const relationshipSlides: SlideContent[] = [
  {
    id: 1,
    type: "intro",
    title: "Seu Wrapped chegou...",
    subtitle: "Mas dessa vez, e sobre nos.",
    buttonLabel: "Comecar",
  },
  {
    id: 2,
    type: "stat",
    title: "Voce apareceu em 99% dos meus melhores momentos.",
    subtitle: "E nos outros 1%, eu provavelmente estava pensando em voce.",
  },
  {
    id: 3,
    type: "highlight",
    title: "Top assunto do ano",
    highlight: "Nos dois",
    subtitle: "Entre risadas, planos, saudade e mensagens aleatorias.",
  },
  {
    id: 4,
    type: "highlight",
    title: "Pessoa mais ouvida no meu coracao",
    highlight: "Voce",
    subtitle: "Replay infinito, sem pular faixa.",
  },
  {
    id: 5,
    type: "moments",
    title: "Top 5 momentos",
  },
  {
    id: 6,
    type: "quote",
    title: "Voce virou meu lugar favorito no mundo.",
  },
  {
    id: 7,
    type: "season",
    title: "Proxima temporada",
    items: [
      "Mais risadas",
      "Mais planos",
      "Mais abracos",
      "Mais historias nossas",
    ],
  },
  {
    id: 8,
    type: "final",
    title: "Obrigado por ser minha pessoa favorita.",
    buttonLabel: "Abrir carta",
  },
];

export const topMoments: MomentItem[] = [
  {
    id: "momento-1",
    title: "Onde tudo começou",
    description:
      "Demorou pra sair a primeira foto, mas o que não demorou foi a certeza de que teremos muitos anos pela frente.",
    image: "/images/momento-1.jpg",
  },
  {
    id: "momento-2",
    title: "Muito diferentes",
    description: "Responsável por 99% da minha felicidade.",
    image: "/images/momento-2.jpg",
  },
  {
    id: "momento-3",
    title: "Nossos rolês",
    description:
      "Não importa qual o rolê. Quando estamos juntos, qualquer rolê se torna especial.",
    image: "/images/momento-3.jpg",
  },
  {
    id: "momento-4",
    title: "Meu lugar favorito.",
    description: "A vida nunca mais foi sem graça sem ti.",
    image: "/images/momento-4.jpg",
  },
  {
    id: "momento-5",
    title: "E ainda estamos só começando",
    description:
      "Depois de tudo que vivemos, continuo ansioso pelos próximos capítulos, sempre vai ser nós contra o mundo.",
    image: "/images/momento-5.jpg",
  },
];

export const letterPlaceholder = `Meu amor,

Obrigado por transformar dias sem graça em dias incriveis, essa é uma pequena surpresa comparado a todas que sempre temos no nosso relacionamento.

Quero muito viver cada novo momento ao teu lado celebrando nossas vitórias, conquistas e superando qualquer dificuldade o que importa é estarmos juntos.

Sei que demorou, mas esse presente não é só sobre agora, é sobre esses 6 anos que foram absurdamente bons, não te acostuma muito que logo ela vai ser substituída.

Com todo meu amor,
xuxu <3`;
