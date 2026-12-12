// Post do Diário sobre o Portfólio Brasil (/roteiros-brasil).
import type { DiaryPost } from "./diaryPosts";
import capaAsset from "@/assets/portfolio-brasil-ia/hero-chapada.webp.asset.json";

export const diaryPostsBrasil: DiaryPost[] = [
  {
    slug: "portfolio-brasil-roteiros-natureza-create-travel",
    title: "Roteiros pelo Brasil: o portfólio de natureza Create Travel",
    h1: "Roteiros pelo Brasil: mais de 300 viagens de natureza escolhidas a dedo, do Jalapão à Amazônia",
    metaDescription:
      "Conheça o Portfólio Brasil da Create Travel: mais de 300 roteiros e pacotes de natureza em 66 destinos — Lençóis Maranhenses, Chapada Diamantina, Jalapão, Bonito, Pantanal, Amazônia e Serra Gaúcha — com hospedagens selecionadas.",
    keywords:
      "roteiros pelo brasil, pacotes de natureza brasil, viagem chapada diamantina, roteiro jalapão, roteiro lençóis maranhenses, bonito pantanal roteiro, lodge amazônia, viagem de natureza com conforto, ecoturismo brasil premium, create travel brasil",
    intro:
      "Há quem atravesse o oceano para ver cachoeiras, dunas e florestas sem saber que o Brasil guarda algumas das paisagens mais impressionantes do planeta a poucas horas de voo. Foi pensando nesse viajante — que quer natureza de verdade sem abrir mão de conforto, logística bem resolvida e hospedagem bem escolhida — que reunimos o Portfólio Brasil da Create Travel: mais de 300 roteiros em 66 destinos, organizados em quatro grandes regiões, para você escolher pela paisagem, pelo ritmo e pelo estilo de hospedagem.",
    sections: [
      {
        heading: "Como o portfólio funciona",
        paragraphs: [
          "Cada destino tem uma página própria com a descrição do lugar, os roteiros disponíveis, as hospedagens previstas e o que está incluído. Os roteiros aparecem em lista, com nome, hospedagem e valor de referência; um clique abre o programa completo, dia a dia.",
          "O portfólio é o ponto de partida, não um pacote fechado. A partir dele a Create Travel ajusta datas, combina destinos, sobe a categoria da hospedagem e resolve voos e traslados com logística inteligente — o mesmo cuidado que aplicamos às viagens internacionais.",
        ],
      },
      {
        heading: "Nordeste: dunas, chapadas e ilhas sem carros",
        paragraphs: [
          "Os Lençóis Maranhenses, com suas lagoas de água doce entre dunas brancas, são o cartão-postal mais pedido — melhor entre junho e setembro, quando as lagoas estão cheias. A Chapada Diamantina, no coração da Bahia, reúne o Vale do Pati, a Cachoeira da Fumaça e os poços azuis em vilas de pedra como Lençóis, Mucugê e Igatu.",
          "No litoral, o leque vai de Jericoacoara e a Rota das Emoções a Pipa, Milagres, Península de Maraú, Boipeba e Trancoso. Fernando de Noronha completa a região, ao lado do sertão arqueológico da Serra da Capivara e dos cânions da Chapada das Mesas.",
        ],
      },
      {
        heading: "Norte e Amazônia: a floresta pela água",
        paragraphs: [
          "A Amazônia se conhece pelos rios. O portfólio reúne lodges de selva no Rio Negro e no arquipélago de Anavilhanas, a reserva de Mamirauá, expedições em barco-hotel e os rios de água clara de Alter do Chão, no Pará.",
          "Para quem procura aventura com outra escala, há o Monte Roraima, com seus tepuis milenares, e as lagoas do Parque do Cantão, no Tocantins.",
        ],
      },
      {
        heading: "Centro-Oeste: águas transparentes e o Pantanal",
        paragraphs: [
          "Bonito é sinônimo de flutuação em rios de calcário cristalinos, grutas e cachoeiras — com passeios de vagas controladas, que pedem reserva antecipada. O Pantanal, no Mato Grosso do Sul e no Mato Grosso, é a maior planície alagada do planeta e um dos melhores lugares do mundo para observar a fauna em seu ambiente.",
          "O Jalapão traz dunas douradas e fervedouros onde não se afunda; a Chapada dos Veadeiros, cerrado de altitude, cânions e cachoeiras; e a Chapada dos Guimarães, mirantes sobre o centro geodésico da América do Sul.",
        ],
      },
      {
        heading: "Sudeste e Sul: serras, cidades históricas e cânions",
        paragraphs: [
          "A Serra da Mantiqueira, a Estrada Real e Diamantina unem montanha, gastronomia e o Brasil colonial; Inhotim é o encontro raro de arte contemporânea e jardim botânico. No mar, Paraty, Ilhabela e Ubatuba.",
          "Mais ao sul, as Cataratas do Iguaçu, os campos de altitude de Urubici e os cânions dos Aparados da Serra, onde a serra termina em paredões de centenas de metros.",
        ],
      },
      {
        heading: "Como escolher seu roteiro",
        paragraphs: [
          "Comece pela paisagem que mais chama você e pela época do ano: há destinos que dependem de chuvas, cheias ou estações. Depois, escolha o ritmo — contemplativo, com trilhas leves e boa mesa, ou ativo, com travessias e expedições.",
          "Se a dúvida for entre dois lugares, fale com a Create Travel: combinamos destinos próximos, como Bonito e Pantanal ou Lençóis Maranhenses e Jericoacoara, numa só viagem bem desenhada.",
        ],
      },
    ],
    faq: [
      { q: "Quantos roteiros há no Portfólio Brasil?", a: "Mais de 300 roteiros em 66 destinos, divididos em Nordeste, Norte e Amazônia, Centro-Oeste, e Sudeste e Sul." },
      { q: "Os roteiros podem ser personalizados?", a: "Sim. Os roteiros são a base; a Create Travel ajusta datas, hospedagens, combinações de destinos, voos e traslados conforme cada viajante." },
      { q: "Qual a melhor época para os Lençóis Maranhenses?", a: "De junho a setembro, quando as lagoas entre as dunas estão mais cheias." },
      { q: "Dá para combinar Bonito e Pantanal na mesma viagem?", a: "Sim, é uma das combinações mais pedidas no Mato Grosso do Sul, unindo águas cristalinas e observação de fauna." },
      { q: "Os roteiros servem para quem não faz trilhas pesadas?", a: "Sim. Muitos destinos têm programas contemplativos, com passeios leves e hospedagens confortáveis; cada página indica o estilo do roteiro." },
    ],
    relatedDestinations: [
      { label: "Portfólio Brasil completo", href: "/roteiros-brasil" },
      { label: "Lençóis Maranhenses", href: "/roteiros-brasil/lencois-maranhenses" },
      { label: "Chapada Diamantina", href: "/roteiros-brasil/chapada-diamantina" },
      { label: "Jalapão", href: "/roteiros-brasil/jalapao" },
      { label: "Bonito", href: "/roteiros-brasil/bonito" },
      { label: "Anavilhanas", href: "/roteiros-brasil/anavilhanas" },
      { label: "Chapada dos Veadeiros", href: "/roteiros-brasil/chapada-dos-veadeiros" },
    ],
    imageAiPrompt: "Paisagem da Chapada Diamantina ao entardecer, natureza brasileira",
    imageOverrideUrl: capaAsset.url,
    publishedAt: "2026-12-12",
    readingMinutes: 6,
    category: "Natureza",
    whatsappName: "Portfólio Brasil · roteiros de natureza",
  },
];
