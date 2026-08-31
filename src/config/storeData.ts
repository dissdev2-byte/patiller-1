import { Product, StoreConfig, StoreDifferential, InstagramPost } from '../types';

/**
 * =========================================================================
 * ⚙️ CONFIGURAÇÕES PRINCIPAIS DA LOJA PATILLER
 * =========================================================================
 * Você pode alterar facilmente aqui os dados de contato, redes sociais,
 * endereço, produtos, fotos e valores da sua loja.
 */

// =========================================================================
// 📱 CONTATO, REDES SOCIAIS E ENDEREÇO (ALTERE AQUI)
// =========================================================================
export const storeConfig: StoreConfig = {
  name: 'PATILLER',
  tagline: 'Seu estilo começa pelos pés.',
  subtagline: 'Encontre na PATILLER os calçados que combinam com você.',
  
  // 👉 NÚMERO DE WHATSAPP DA LOJA (apenas dígitos: código do país + DDD + número)
  whatsappNumber: '5551985662105',
  whatsappFormatted: '+55 51 98566-2105',
  whatsappBaseUrl: 'https://wa.me/5551985662105',
  
  // 👉 INSTAGRAM DA LOJA
  instagramHandle: '@patiller.calçados',
  instagramUrl: 'https://www.instagram.com/patiller.calcados/',

  // 👉 ENDEREÇO E LOCALIZAÇÃO (ALTERE AQUI)
  address: {
    title: 'Loja Física PATILLER',
    // Texto solicitado: claramente identificável
    placeholderLabel: 'ENDEREÇO DA LOJA - ADICIONAR AQUI',
    street: 'Av. Principal da Moda, 1020 - Centro Comercial',
    city: 'Porto Alegre / Região Metropolitana',
    state: 'RS - Brasil',
    hours: 'Segunda a Sábado: 09h às 19h | Domingo: Fechado',
    phone: '(51) 98566-2105',
    // Embed do Google Maps (pronto para substituir com seu iframe embed oficial)
    googleMapsEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.2764953934336!2d-51.2300!3d-30.0330!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9519790000000000%3A0x0!2zMzDCsDAxJzU4LjgiUyA1McKwMTMnNDguMCJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr',
    // Link direto do Google Maps para o botão "Como Chegar"
    googleMapsDirectionsUrl: 'https://maps.google.com/?q=Porto+Alegre+RS',
  },

  // 👉 SOBRE A LOJA (TEXTOS E DESTAQUES)
  about: {
    title: 'SOBRE A PATILLER',
    paragraph1: 'A PATILLER nasceu para quem acredita que um bom calçado vai muito além do conforto. É estilo, personalidade e atitude em cada passo.',
    paragraph2: 'Nossa curadoria é pensada exclusivamente para pessoas que valorizam durabilidade, design de ponta e uma experiência de compra ágil e atenciosa do início ao fim.',
    highlights: [
      'Estilo',
      'Qualidade',
      'Conforto',
      'Atendimento personalizado'
    ],
    stats: [
      { label: 'Modelos Exclusivos', value: '150+' },
      { label: 'Clientes Satisfeitos', value: '5.000+' },
      { label: 'Envio Rápido & Seguro', value: '100%' },
      { label: 'Satisfação Garantida', value: '4.9 ★' },
    ]
  }
};

/**
 * Função utilitária para gerar o link direto do WhatsApp com mensagem automática
 * @param productName Nome do produto (opcional)
 */
export function getWhatsAppUrl(productName?: string): string {
  if (!productName) {
    const defaultMsg = encodeURIComponent('Olá! Estava navegando no site da PATILLER e gostaria de mais informações.');
    return `${storeConfig.whatsappBaseUrl}?text=${defaultMsg}`;
  }
  
  // Mensagem solicitada: "Olá! Tenho interesse no [Nome] que vi no site da PATILLER."
  const productMsg = encodeURIComponent(`Olá! Tenho interesse no ${productName} que vi no site da PATILLER.`);
  return `${storeConfig.whatsappBaseUrl}?text=${productMsg}`;
}

// =========================================================================
// 👟 DIFERENCIAIS DA PATILLER
// =========================================================================
export const storeDifferentials: StoreDifferential[] = [
  {
    id: 'diff-1',
    iconName: 'Truck',
    title: 'Atendimento Rápido',
    description: 'Fale conosco e tire suas dúvidas com agilidade diretamente no WhatsApp.'
  },
  {
    id: 'diff-2',
    iconName: 'Footprints',
    title: 'Produtos Selecionados',
    description: 'Calçados escolhidos a dedo para combinar com diferentes estilos e ocasiões.'
  },
  {
    id: 'diff-3',
    iconName: 'MessageSquare',
    title: 'Atendimento Personalizado',
    description: 'Conte com a nossa equipe especializada para encontrar o modelo e a numeração ideal.'
  },
  {
    id: 'diff-4',
    iconName: 'Sparkles',
    title: 'Estilo e Qualidade',
    description: 'Materiais premium e acabamento impecável para você caminhar com confiança.'
  }
];

// =========================================================================
// 📦 ESTOQUE E PRODUTOS (ADICIONE, EDITE OU REMOVA PRODUTOS AQUI)
// =========================================================================
export const storeProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Nike Air Max Pulse',
    category: 'casual',
    categoryLabel: 'Tênis Casual',
    price: 399.90,
    originalPrice: 489.90,
    badge: 'Mais Vendido',
    description: 'Amortecimento icônico Air Max com visual urbano moderno e respirabilidade superior para o seu dia a dia.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    sizes: [38, 39, 40, 41, 42, 43],
    inStock: true
  },
  {
    id: 'prod-2',
    name: 'Adidas Ultraboost Light',
    category: 'esportivo',
    categoryLabel: 'Tênis Esportivo',
    price: 549.90,
    originalPrice: 620.00,
    badge: 'Alta Performance',
    description: 'Tecnologia de retorno de energia com cabedal elástico que se adapta aos pés com precisão cirúrgica.',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80',
    sizes: [37, 38, 39, 40, 41, 42],
    inStock: true
  },
  {
    id: 'prod-3',
    name: 'Air Jordan 1 Retro High',
    category: 'tenis',
    categoryLabel: 'Tênis Streetwear',
    price: 799.90,
    badge: 'Destaque',
    description: 'O clássico do basquete e da cultura streetwear com acabamento em couro nobre e sola de alta tração.',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80',
    sizes: [39, 40, 41, 42, 43, 44],
    inStock: true
  },
  {
    id: 'prod-4',
    name: 'Bota Chelsea Urban Couro',
    category: 'botas',
    categoryLabel: 'Botas',
    price: 389.90,
    originalPrice: 440.00,
    badge: 'Premium',
    description: 'Confeccionada em couro legítimo com elásticos laterais flexíveis e solado tratorado antiderrapante.',
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=80',
    sizes: [38, 39, 40, 41, 42, 43],
    inStock: true
  },
  {
    id: 'prod-5',
    name: 'Puma RS-X Triple White',
    category: 'tenis',
    categoryLabel: 'Tênis Chunky',
    price: 369.90,
    originalPrice: 429.90,
    badge: 'Tendência',
    description: 'Silhueta volumosa no estilo retrô-futurista com palmilha anatômica de alto conforto.',
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=900&q=80',
    sizes: [36, 37, 38, 39, 40, 41],
    inStock: true
  },
  {
    id: 'prod-6',
    name: 'New Balance 574 Legacy',
    category: 'casual',
    categoryLabel: 'Tênis Casual',
    price: 429.90,
    badge: 'Conforto',
    description: 'Design atemporal com camurça premium e entressola ENCAP para estabilidade durante todo o dia.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80',
    sizes: [38, 39, 40, 41, 42],
    inStock: true
  },
  {
    id: 'prod-7',
    name: 'Bota Coturno Militar Nobuk',
    category: 'botas',
    categoryLabel: 'Botas',
    price: 349.90,
    badge: 'Robusto',
    description: 'Estilo militar contemporâneo com passadores reforçados, forro acolchoado e costuras duplas.',
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=900&q=80',
    sizes: [39, 40, 41, 42, 43, 44],
    inStock: true
  },
  {
    id: 'prod-8',
    name: 'Nike Zoom Pegasus Pro',
    category: 'esportivo',
    categoryLabel: 'Tênis Esportivo',
    price: 499.90,
    originalPrice: 579.90,
    badge: 'Lançamento',
    description: 'Espuma Nike React leve e durável projetada para corridas, caminhadas e treinos intensos.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
    sizes: [37, 38, 39, 40, 41, 42, 43],
    inStock: true
  },
  {
    id: 'prod-9',
    name: 'Vans Old Skool Suede Black',
    category: 'casual',
    categoryLabel: 'Tênis Casual',
    price: 319.90,
    badge: 'Clássico',
    description: 'O tradicional tênis de skate com a icônica Sidestripe, solado waffle de borracha vulcanizada.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
    inStock: true
  }
];

// =========================================================================
// 📸 POSTS SIMULADOS DO INSTAGRAM (FEED DA PATILLER)
// =========================================================================
export const instagramPosts: InstagramPost[] = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=600&q=80',
    alt: 'Sneakers azuis e brancos na coleção Patiller',
    likes: 342,
    caption: 'Detalhes que transformam qualquer look. Disponível no estoque!'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=600&q=80',
    alt: 'Tênis esportivo moderno',
    likes: 518,
    caption: 'Conforto inigualável para o dia todo. Peça pelo WhatsApp.'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
    alt: 'Linha casual streetwear Patiller',
    likes: 429,
    caption: 'Qual o seu modelo favorito para o final de semana? 🔥'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1512374382149-233c42b6613c?auto=format&fit=crop&w=600&q=80',
    alt: 'Sneaker em fundo escuro com iluminação',
    likes: 671,
    caption: 'Novo drop disponível! Edição limitada na PATILLER.'
  },
  {
    id: 'ig-5',
    image: 'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=600&q=80',
    alt: 'Calçado premium com sola destacada',
    likes: 289,
    caption: 'Aquele estilo que você só encontra aqui. Chama no Whats!'
  },
  {
    id: 'ig-6',
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80',
    alt: 'Tênis estilo lifestyle com detalhes exclusivos',
    likes: 605,
    caption: 'Pronto para elevar o nível do seu visual? Conheça a PATILLER.'
  }
];
