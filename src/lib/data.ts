// Dados mock — preparados para serem substituídos por queries Supabase.

export interface Categoria {
  slug: string;
  nome: string;
  icone: string;
  cor: string;
}

export const categorias: Categoria[] = [
  { slug: "limpeza", nome: "Limpeza", icone: "Sparkles", cor: "from-sky-500 to-blue-600" },
  { slug: "eletrica", nome: "Elétrica", icone: "Zap", cor: "from-amber-500 to-orange-600" },
  { slug: "hidraulica", nome: "Hidráulica", icone: "Wrench", cor: "from-cyan-500 to-blue-600" },
  { slug: "pintura", nome: "Pintura", icone: "Paintbrush", cor: "from-rose-500 to-orange-500" },
  { slug: "jardinagem", nome: "Jardinagem", icone: "Leaf", cor: "from-emerald-500 to-green-600" },
  { slug: "reformas", nome: "Reformas", icone: "Hammer", cor: "from-orange-500 to-red-500" },
  { slug: "tecnologia", nome: "Tecnologia", icone: "Laptop", cor: "from-indigo-500 to-blue-600" },
  { slug: "beleza", nome: "Beleza", icone: "Scissors", cor: "from-pink-500 to-rose-500" },
  { slug: "aulas", nome: "Aulas", icone: "GraduationCap", cor: "from-violet-500 to-indigo-600" },
  { slug: "transporte", nome: "Transporte", icone: "Truck", cor: "from-yellow-500 to-orange-500" },
];

export interface Prestador {
  id: string;
  nome: string;
  categoria: string;
  categoriaSlug: string;
  cidade: string;
  estado: string;
  precoBase: number;
  nota: number;
  avaliacoes: number;
  bio: string;
  servicos: string[];
  verificado: boolean;
  disponivel: boolean;
  avatar: string;
}

export const prestadores: Prestador[] = [
  {
    id: "1",
    nome: "Marcos Silva",
    categoria: "Elétrica",
    categoriaSlug: "eletrica",
    cidade: "São Paulo",
    estado: "SP",
    precoBase: 120,
    nota: 4.9,
    avaliacoes: 184,
    bio: "Eletricista predial e residencial com 12 anos de experiência. Atendimento rápido e seguro.",
    servicos: ["Instalação de tomadas", "Troca de disjuntor", "Manutenção elétrica"],
    verificado: true,
    disponivel: true,
    avatar: "MS",
  },
  {
    id: "2",
    nome: "Ana Paula Costa",
    categoria: "Limpeza",
    categoriaSlug: "limpeza",
    cidade: "Rio de Janeiro",
    estado: "RJ",
    precoBase: 90,
    nota: 4.8,
    avaliacoes: 312,
    bio: "Diarista com referências. Limpeza completa, pós-obra e organização.",
    servicos: ["Limpeza padrão", "Limpeza pesada", "Pós-obra"],
    verificado: true,
    disponivel: true,
    avatar: "AC",
  },
  {
    id: "3",
    nome: "João Pereira",
    categoria: "Hidráulica",
    categoriaSlug: "hidraulica",
    cidade: "Belo Horizonte",
    estado: "MG",
    precoBase: 150,
    nota: 4.7,
    avaliacoes: 98,
    bio: "Encanador profissional. Vazamentos, desentupimentos e instalações.",
    servicos: ["Desentupimento", "Conserto de vazamento", "Instalação de caixa d'água"],
    verificado: true,
    disponivel: false,
    avatar: "JP",
  },
  {
    id: "4",
    nome: "Carla Mendes",
    categoria: "Pintura",
    categoriaSlug: "pintura",
    cidade: "Curitiba",
    estado: "PR",
    precoBase: 35,
    nota: 4.9,
    avaliacoes: 76,
    bio: "Pintura residencial e comercial, acabamentos especiais e texturas.",
    servicos: ["Pintura interna", "Pintura externa", "Textura"],
    verificado: true,
    disponivel: true,
    avatar: "CM",
  },
  {
    id: "5",
    nome: "Rafael Souza",
    categoria: "Tecnologia",
    categoriaSlug: "tecnologia",
    cidade: "São Paulo",
    estado: "SP",
    precoBase: 100,
    nota: 5.0,
    avaliacoes: 41,
    bio: "Suporte técnico em computadores, redes e instalação de softwares.",
    servicos: ["Formatação", "Instalação de redes", "Remoção de vírus"],
    verificado: false,
    disponivel: true,
    avatar: "RS",
  },
  {
    id: "6",
    nome: "Beatriz Oliveira",
    categoria: "Beleza",
    categoriaSlug: "beleza",
    cidade: "Porto Alegre",
    estado: "RS",
    precoBase: 60,
    nota: 4.8,
    avaliacoes: 220,
    bio: "Cabeleireira e manicure com atendimento a domicílio.",
    servicos: ["Corte", "Coloração", "Manicure"],
    verificado: true,
    disponivel: true,
    avatar: "BO",
  },
  {
    id: "7",
    nome: "Lucas Almeida",
    categoria: "Jardinagem",
    categoriaSlug: "jardinagem",
    cidade: "Campinas",
    estado: "SP",
    precoBase: 80,
    nota: 4.6,
    avaliacoes: 53,
    bio: "Jardineiro e paisagista. Poda, plantio e manutenção de áreas verdes.",
    servicos: ["Poda", "Plantio", "Limpeza de quintal"],
    verificado: true,
    disponivel: true,
    avatar: "LA",
  },
  {
    id: "8",
    nome: "Patrícia Lima",
    categoria: "Aulas",
    categoriaSlug: "aulas",
    cidade: "Salvador",
    estado: "BA",
    precoBase: 70,
    nota: 4.9,
    avaliacoes: 130,
    bio: "Professora particular de matemática e física para ensino médio e vestibulares.",
    servicos: ["Reforço escolar", "Vestibular", "ENEM"],
    verificado: true,
    disponivel: true,
    avatar: "PL",
  },
  {
    id: "9",
    nome: "Renato Dias",
    categoria: "Reformas",
    categoriaSlug: "reformas",
    cidade: "Fortaleza",
    estado: "CE",
    precoBase: 200,
    nota: 4.7,
    avaliacoes: 64,
    bio: "Empreiteiro com equipe própria. Reformas completas e pequenos reparos.",
    servicos: ["Reforma de banheiro", "Cozinha planejada", "Pequenos reparos"],
    verificado: true,
    disponivel: true,
    avatar: "RD",
  },
  {
    id: "10",
    nome: "Fernanda Rocha",
    categoria: "Transporte",
    categoriaSlug: "transporte",
    cidade: "Brasília",
    estado: "DF",
    precoBase: 110,
    nota: 4.5,
    avaliacoes: 28,
    bio: "Frete e mudanças pequenas. Caminhonete própria e ajudante.",
    servicos: ["Mudança", "Frete", "Entrega"],
    verificado: false,
    disponivel: true,
    avatar: "FR",
  },
];

export const cidades = Array.from(new Set(prestadores.map((p) => p.cidade))).sort();
