export type ScreenId = 'inicio' | 'hero-imersivo' | 'portfolio' | 'conversao';

export type ServiceCategory = 'all' | 'estetica' | 'som';

export interface ScreenOption {
  id: ScreenId;
  label: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  shortDescription: string;
  horizontalDescription: string;
  portfolioDescription: string;
  conversionDescription: string;
  category: Exclude<ServiceCategory, 'all'>;
  quoteOption: string;
  image: string;
  alt: string;
}

export interface ComplementaryService {
  id: string;
  title: string;
  tag: string;
  description: string;
  icon: 'palette' | 'bolt';
  quoteOption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  modalTitle: string;
  shortTitle: string;
  category: string;
  shortCategory: string;
  description: string;
  shortDescription: string;
  image: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
  quoteOption: string;
}

export interface UnitItem {
  id: string;
  zone: string;
  name: string;
  shortName: string;
  address: string;
  addressShort: string;
  phone: string;
  phoneHref: string;
  mapsUrl: string;
  hours: string;
}

export interface QuoteSubmission {
  id: string;
  nome: string;
  telefone: string;
  servico: string;
  unidade?: string;
  mensagem?: string;
  createdAt: string;
}

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrB--J7t8wycdeqk6dF10yfBKucvU3No3CHJ0NhW2c2MNgzREkp3Q7g5tFV9COHDqgIRtNT7LYTrhNTKbDYU3Q5ZtlyVO-JFme6OYHMpZHlKtAzJ9AA3rFtzYqABaQPlasHSywbKbB8oWy1KrGXN55HfEmguEnd4yWFL1_s7Y9d7F3i68Sg6p-64QNaPMZu0MgYsaEBwnPQKJnFwquJYtxZHTpc77QIKrD8Z-vx3CLQpBHicJY25Wlo9jFhs',
  heroCar:
    'https://lh3.googleusercontent.com/aida/ALJJyrCMDYvyGRo3cyuiD3JIUZvK2h7o-Ke0qw4Xdoh1sr41HPDx6N8JJzO4MN1JT2U_50fWuQJoH-0SnY2h2_gZpequL_q8YzD0qpOCRbJt8CfmaJqDazMqXeWpxuHyy_FjFY-_y9o0k4NDALy5NQ5Nm_uVkwhnW2w5h1ry1oe9tZIh8MoM_rD_5Ynqoagzo2rN9jhVw3SYVPZS_0Jwf_ttkgMWsiVr-kRgySLI74FhfIsSBa-qhvOIkm0vTdc',
  envelopamento:
    'https://lh3.googleusercontent.com/aida/ALJJyrDhF2mH5UGWiNnHPtQxcWahp29FIKKGX52pS3wzdtJlGdgrI1VLOp9BEIff4c0YY0v6RCuQlrQoSF8kCZ-NT71TIeiQoyDmLOQNT1KgNBxuuOUDxzrOecqZQGR9sBQQ9em2gv85g7E8ck6XduKMYYd5I9unsdSJBu31Ru6D6SeMychj3Xfl0Sa5QCzwmlUh_CoYsTj-IO1XNpHFwh1Wpti8uyAQbYKpqefEwXCZY9RAHm0g9av88fZqhiScR8WEiuw',
  ppf: 'https://lh3.googleusercontent.com/aida/ALJJyrD5DS7MsxjeCnp28dFWm4Nkw3i3pZ5hVbngTq3aQfC2Y8b6UcuDnH_eGbuVVc9ANG7Q21Rjg70H7tLCjhgxNHvD0PPYEiL77ZDc2BSC6qPvQiV4baVEOv7Z8qjOG10T09piwV3h4RW6vd3iAE0j-ZqlMIO25WaBDcymS7WIQ5jvcuyBH_7pfmxqFCDkDW1v_KjplvJ3fPElXvoYeyGE2EXCePuFIkQQKj3b92eIJJOZ99hJ5nx3',
  pelicula:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7QP99QXabqF3m8gjwjGs1QGpu_zafoDwyskgUw0nYqWNd24O3bOaq3xvwG-bklHLbIIy9XlEDvOd7PHndqcfAv6gtHT_lCO9yA8EDDxTYz1yOPP5iKtYY8Atqw86yuAIbhzQzmNY00FMLBkW1kQAKyXOPzR4xYcD2P3qCdtMRekD3Z2oo-HCFzpOD1ije9wZ3V-iZ5wTp_qnbuInvDdit4unPQTT-QWqvpR79vthb8WyWM0e4sysidol6',
  somVideo:
    'https://lh3.googleusercontent.com/aida/ALJJyrBoQ6_YiqTmscsKA47CpyGZuqYGIaKSTu0ljJ_FM6rxYv1H5VzYmlBHo-8SY2vho9tolCMvr6s38dkovj8YWH19O5JqGqBH8YZfZRURZW35QuX98-jD0P2A3Xz-ZyEzy_IYE1CFyNkviQ9C9a7YWkVItYMNs_zAKI6_M3JjfdOXaCxQtzjAWfnc-FrikUcym4WpD5dgUe3dxFEj3s9G3tKO37Xdi-7u8ykKMb87LimybOw1VvYjvWeeRovhJQ',
  multimidia:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_QQmZ4jniNWprQxDNxjD9dgbt3q25QDbigzWwkubchNhKeSJS9tTTce4qq78991DaFR3-J2XRQ2h4yQgB9VTlTj5pFwzkzQ66rxIPP3cKcNnXlivZqKQvxoLlyMH9ZMBOEeiRqIydLs9Gx2KvNf4WZcsMwBJs_ze6TfzFBPwFwcbcrHFOEETu12io6v8JeSjcniLn0ajMK_B0cOq8GCAV1Zs-NautDpvAUeEXJ8ssjb65LSR6VnKEZNOSRtY',
  rodasPincas:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFZgpMMriGlz0LOfGk4arwZOAOdbIijHl9VLzer9JJ1xOclVCPVKaMaFuSdXJvBuh1-Rl3T7dLpQ4PH2rEVm2g1uUfWfvcObM_R58LhmoH3NOB8V-ULNDHeiU7VKAaKwqJyR2vUM29qDupyQapasRWlXykS_nAwXmHII3QamaSWBXVq5llEYKmVQMwlEkTfcWRcjZfjSG_mfDJmYQTXbxZ3wAdsL45N8AzRlvQmRwLiAWoRGsJFIZp1QPLSc96',
  aboutWorkshop:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-4uaP3JE6Sw5FL5Y7GXNMMI99huokvs70SMUDrOCk11VzBSku6Oc2DHgPBJvmVbQDO6vMro7UIMBzApKtbI2BGLRqejHY5PkZ5M0-qSbaCaiD9pxn6f5D72yTUhZHWTEkYOJc9zAQLwsGXuaxL5EKi6JTIycy6gHi0g_5Tqtq0_5lNc5WKLrxqoMNk5ow1YRvb9741X-QhbLi5JU-hR3wXYFkn-tBkYn5ab-8Yh37NqeTIfJP0hGAHw',
  galleryBmw:
    'https://lh3.googleusercontent.com/aida/ALJJyrDYyFsqW-PkSQD07gC-JB-qD8HWBk5ub5-d-5aHkzkB9vb2VrDVZl3grqhUJBfimdDGn67dp1sgdmih796UoYue5Z9K9wP5zaC-HyRx5kMFxALKnus7ouFxytbYxYHlb5iwl4_OihYfN1TW6P-wyRqn3B1SzYqyr7bAvhMHBtBs4bIdB6cJ23WJXRZn2eKJp2gE9DB0bpZwmpla-vw2c0BrLgt8p1lk0L34pexGzs8veowuyODBNLzrJw',
  galleryPorsche:
    'https://lh3.googleusercontent.com/aida/ALJJyrBIKaUXqMihYD_1Aegm6myWZyPPfQsJ-0enuBGb9__5fVRaDh5FIuzx1sAoHHk-P69dI1ChT_nsHW0tt-FN4M9be7OxgdB9DxTPHa6XYlN7uKGj8YR-z5vLnh7RyDxOZXn4BtsG4-rLxzYI7wr86DSVvWd6AAL5r3x80ItKexu9JVIPFVRHroglmqpWZqHwJoEz_XfEBwv-H9zjw3U5eb8y3w0OOZ4l2jKbwBkT4t90DXKvnFnxR2JnKZphjnc',
  galleryInterior:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-5lo064kg6R6hkJSYDpwd8ZcmAtPddeGfA8b9sk2ct7B3Vf3YH7gQR1g0Oogwj4RXpyqwAXew4ItLQ0rrA5fgBbv3XXajtz4AVVhf7_iDzIAk_1qcAciBBBlUmv7dYGqRlFYeIUO5UavL74k8FuuG71Y34Eo1Qd-WvNDhmZZTDkLYnt2hWMb0yBs6gRIAQ51CWkLPbOHldsnzGCUKPfugEiHFFVisgsmpw6no-VrkA9yW_-SvyTg_WBlsAIIszWk',
} as const;

export const SCREEN_OPTIONS: ScreenOption[] = [
  { id: 'inicio', label: 'Página Inicial', description: 'Versão completa principal' },
  { id: 'hero-imersivo', label: 'Hero Imersivo', description: 'Capa full-bleed e cards horizontais' },
  { id: 'portfolio', label: 'Foco em Portfólio', description: 'Galeria em destaque e filtros' },
  { id: 'conversao', label: 'Conversão Direta', description: 'Orçamento rápido no topo' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'envelopamento',
    badge: 'Envelopamento',
    title: 'Envelopamento total e parcial',
    description:
      'Mudança de cor, acabamento fosco, acetinado ou teto black piano com películas alemãs de alta durabilidade.',
    shortDescription: 'Mudança de cor, acabamento fosco, acetinado ou teto black piano com películas alemãs.',
    horizontalDescription: 'Mudança de cor, acabamento fosco, acetinado ou teto black piano com películas alemãs.',
    portfolioDescription: 'Mudança de cor, acabamento fosco, acetinado ou teto black piano.',
    conversionDescription: 'Acabamento fosco, acetinado ou black piano com películas alemãs.',
    category: 'estetica',
    quoteOption: 'Envelopamento total ou parcial',
    image: IMAGES.envelopamento,
    alt: 'Aplicação de envelopamento automotivo preto fosco de alta precisão',
  },
  {
    id: 'ppf',
    badge: 'PPF',
    title: 'PPF e proteção de pintura',
    description:
      'Película termoplástica brilhante ou fosca, hidrofóbica e autorregenerativa contra pedras, riscos e sol.',
    shortDescription: 'Película termoplástica brilhante ou fosca, hidrofóbica e autorregenerativa contra impactos.',
    horizontalDescription: 'Película termoplástica brilhante ou fosca, hidrofóbica e autorregenerativa contra impactos.',
    portfolioDescription: 'Película termoplástica brilhante ou fosca contra riscos e impactos.',
    conversionDescription: 'Película termoplástica autorregenerativa contra riscos e pedras.',
    category: 'estetica',
    quoteOption: 'PPF e proteção de pintura',
    image: IMAGES.ppf,
    alt: 'Instalação de película de proteção de pintura PPF transparente em capô escuro',
  },
  {
    id: 'pelicula',
    badge: 'Película',
    title: 'Películas automotivas e antivandalismo',
    description:
      'Insulfilm 3M com alta rejeição térmica, proteção UV e segurança reforçada sem comprometer a visibilidade.',
    shortDescription: 'Insulfilm 3M com rejeição térmica, proteção UV e segurança reforçada nos vidros.',
    horizontalDescription: 'Insulfilm 3M com rejeição térmica, proteção UV e segurança reforçada nos vidros.',
    portfolioDescription: 'Insulfilm 3M com rejeição térmica e proteção UV reforçada.',
    conversionDescription: 'Rejeição térmica, proteção UV e segurança reforçada.',
    category: 'estetica',
    quoteOption: 'Películas 3M e antivandalismo',
    image: IMAGES.pelicula,
    alt: 'Película automotiva 3M e antivandalismo aplicada em vidros laterais',
  },
  {
    id: 'som-video',
    badge: 'Som & Vídeo',
    title: 'Projeto de som e vídeo',
    description:
      'Sistemas acústicos sob medida, caixas personalizadas, tratamento acústico e fidelidade sonora de estúdio.',
    shortDescription: 'Sistemas acústicos sob medida, tratamento de portas e fidelidade sonora de estúdio.',
    horizontalDescription: 'Sistemas acústicos sob medida, tratamento de portas e fidelidade sonora de estúdio.',
    portfolioDescription: 'Sistemas acústicos sob medida e tratamento acústico completo.',
    conversionDescription: 'Sistemas acústicos sob medida e fidelidade sonora de estúdio.',
    category: 'som',
    quoteOption: 'Projeto de som e vídeo',
    image: IMAGES.somVideo,
    alt: 'Projeto de som automotivo sob medida em porta-malas com acabamento em grafite',
  },
  {
    id: 'multimidia',
    badge: 'Multimídia',
    title: 'Multimídia, CarPlay e câmera de ré',
    description:
      'Integração original sem corte de chicote, Apple CarPlay, Android Auto, câmera HD e sensores de estacionamento.',
    shortDescription: 'Integração original sem corte de chicote, Apple CarPlay, Android Auto e sensores HD.',
    horizontalDescription: 'Integração original sem corte de chicote, Apple CarPlay, Android Auto e sensores HD.',
    portfolioDescription: 'Integração original com Apple CarPlay, Android Auto e câmera HD.',
    conversionDescription: 'Integração original sem corte de chicote e câmera HD.',
    category: 'som',
    quoteOption: 'Multimídia, CarPlay e câmera de ré',
    image: IMAGES.multimidia,
    alt: 'Central multimídia com CarPlay integrada ao painel de carro esportivo',
  },
  {
    id: 'rodas-pincas',
    badge: 'Rodas & Pinças',
    title: 'Pintura de rodas e pinças',
    description:
      'Acabamento exclusivo em alta temperatura para pinças de freio e pintura personalizada de rodas de liga leve.',
    shortDescription: 'Acabamento em alta temperatura para pinças de freio, Kit Black e acessórios esportivos.',
    horizontalDescription: 'Acabamento em alta temperatura para pinças de freio, Kit Black e acessórios esportivos.',
    portfolioDescription: 'Acabamento esportivo em alta temperatura, Kit Black e acessórios.',
    conversionDescription: 'Acabamento esportivo, Kit Black, LED, engate e chip de potência.',
    category: 'estetica',
    quoteOption: 'Pintura de rodas e pinças',
    image: IMAGES.rodasPincas,
    alt: 'Roda esportiva preta acetinada com pinça de freio pintada em amarelo dourado',
  },
];

export const COMPLEMENTARY_SERVICES: ComplementaryService[] = [
  {
    id: 'kit-black',
    title: 'Kit Black / Black Chrome Delete',
    tag: 'Visual Esportivo',
    description:
      'Substituição de frisos, grades e molduras cromadas por preto brilhante ou acetinado com acabamento original.',
    icon: 'palette',
    quoteOption: 'Kit Black / Black Chrome Delete',
  },
  {
    id: 'acessorios',
    title: 'Acessórios, LED, engate e chip de potência',
    tag: 'Performance',
    description:
      'Iluminação em LED homologada, aerofólios, engates homologados e módulos de potência para resposta imediata.',
    icon: 'bolt',
    quoteOption: 'Acessórios, LED, engate ou chip',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bmw-x6',
    title: 'BMW X6 — Preto Fosco',
    modalTitle: 'BMW X6 — Envelopamento Preto Fosco e Kit Black',
    shortTitle: 'BMW X6 Fosco',
    category: 'Envelopamento + Kit Black',
    shortCategory: 'Envelopamento',
    description:
      'Mudança completa de cor com material alemão preto fosco, remoção de cromados em black piano e pintura esportiva de pinças.',
    shortDescription: 'Mudança completa de cor com material alemão preto fosco e pintura de pinças.',
    image: IMAGES.galleryBmw,
    alt: 'BMW X6 com envelopamento preto fosco, Kit Black e pinças amarelas',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
    quoteOption: 'Envelopamento total ou parcial',
  },
  {
    id: 'porsche-ppf',
    title: 'Proteção Integral de Pintura',
    modalTitle: 'Cupê Esportivo — Proteção PPF Full Body',
    shortTitle: 'Proteção Full Body',
    category: 'PPF Brilhante',
    shortCategory: 'PPF Brilhante',
    description:
      'Aplicação integral de Paint Protection Film transparente de alta resistência, preservando o brilho profundo da pintura original.',
    shortDescription: 'Aplicação integral de Paint Protection Film transparente de alta resistência.',
    image: IMAGES.galleryPorsche,
    alt: 'Cupê esportivo preto com película de proteção de pintura PPF brilhante',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto',
    quoteOption: 'PPF e proteção de pintura',
  },
  {
    id: 'interior-sound',
    title: 'Projeto Acústico & Cockpit',
    modalTitle: 'Cabine Premium — Som Acústico e Multimídia',
    shortTitle: 'Cockpit & Áudio',
    category: 'Som & Multimídia',
    shortCategory: 'Som & Multimídia',
    description:
      'Integração de central multimídia com CarPlay sem fio, tratamento acústico de portas e sistema de áudio de alta definição.',
    shortDescription: 'Central multimídia com CarPlay sem fio e tratamento acústico de portas.',
    image: IMAGES.galleryInterior,
    alt: 'Interior de SUV de luxo com acabamento acústico e sistema multimídia integrado',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
    quoteOption: 'Projeto de som e vídeo',
  },
  {
    id: 'rodas-pincas',
    title: 'Acabamento Esportivo de Freios e Rodas',
    modalTitle: 'Rodas Forjadas & Pinças Amarelo Krocokar',
    shortTitle: 'Freios Esportivos',
    category: 'Rodas & Pinças',
    shortCategory: 'Rodas & Pinças',
    description:
      'Pintura eletrostática em preto acetinado nas rodas e acabamento em amarelo dourado de alta temperatura nas pinças de freio.',
    shortDescription: 'Pintura eletrostática em preto acetinado e pinças em amarelo Krocokar.',
    image: IMAGES.rodasPincas,
    alt: 'Detalhe de roda preta com pinça de freio personalizada em amarelo dourado',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10] md:aspect-auto',
    quoteOption: 'Pintura de rodas e pinças',
  },
];

export const UNITS: UnitItem[] = [
  {
    id: 'itaim',
    zone: 'Zona Sul',
    name: 'Krocokar Itaim',
    shortName: 'Itaim',
    address: 'R. Min. Jesuíno Cardoso, 41 — Vila Nova Conceição, São Paulo — SP, 04544-050',
    addressShort: 'R. Min. Jesuíno Cardoso, 41 — Vila Nova Conceição, São Paulo — SP',
    phone: '(11) 3073-0001',
    phoneHref: 'tel:+551130730001',
    mapsUrl: 'https://maps.google.com/?q=R.+Min.+Jesuino+Cardoso,+41+Vila+Nova+Conceicao+Sao+Paulo+SP',
    hours: 'Seg. a sex., 8h às 18h · Sáb., 8h às 14h · Dom. fechado',
  },
  {
    id: 'santana',
    zone: 'Zona Norte',
    name: 'Krocokar Santana',
    shortName: 'Santana',
    address: 'R. Maria Cândida, 134 — Santana, São Paulo — SP, 02071-000',
    addressShort: 'R. Maria Cândida, 134 — Santana, São Paulo — SP',
    phone: '(11) 2978-8500',
    phoneHref: 'tel:+551129788500',
    mapsUrl: 'https://maps.google.com/?q=R.+Maria+Candida,+134+Santana+Sao+Paulo+SP',
    hours: 'Seg. a sex., 8h às 18h · Sáb., 8h às 14h · Dom. fechado',
  },
];

export const QUOTE_SERVICE_OPTIONS = [
  'Envelopamento total ou parcial',
  'PPF e proteção de pintura',
  'Películas 3M e antivandalismo',
  'Projeto de som e vídeo',
  'Multimídia, CarPlay e câmera de ré',
  'Pintura de rodas e pinças',
  'Kit Black / Black Chrome Delete',
  'Acessórios, LED, engate ou chip',
];

export const QUICK_QUOTE_SERVICE_OPTIONS = [
  'Envelopamento',
  'PPF',
  'Película 3M',
  'Som & Multimídia',
  'Rodas & Pinças',
];
