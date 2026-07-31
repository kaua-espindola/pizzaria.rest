/**
 * ============================================================
 *  ARQUIVO DE CONFIGURAÇÃO — PIZZARIA TEMPLATE
 *  ============================================================
 *  Edite este arquivo para personalizar o site para cada cliente.
 *  Todos os dados da pizzaria estão centralizados aqui.
 * ============================================================
 */

const CONFIG = {

  // ──────────────────────────────────────────────
  //  INFORMAÇÕES DA PIZZARIA
  // ──────────────────────────────────────────────
  pizzeria: {
    name: "La Forno",
    tagline: "Pizzaria Artesanal",
    slogan: "Feita com amor, entregue com sabor.",
    description: "Há mais de 10 anos levando felicidade às mesas e à porta da sua casa com pizzas artesanais, ingredientes selecionados e muito sabor.",
    founded: "2014",
    phone: "(16) 99999-9999",
    email: "contato@laforno.com.br",
    address: {
      street: "Rua das Oliveiras, 247",
      neighborhood: "Centro",
      city: "São Paulo",
      state: "SP",
      zip: "01310-000",
      mapLink: "#mapa" // Substituir pelo link do Google Maps
    },
    hours: [
      { day: "Segunda a Quinta", time: "18h às 23h" },
      { day: "Sexta e Sábado",   time: "18h às 00h" },
      { day: "Domingo",          time: "17h às 23h" },
    ]
  },

  // ──────────────────────────────────────────────
  //  WHATSAPP
  // ──────────────────────────────────────────────
  whatsapp: {
    number: "5516999999999", // Formato: código país + DDD + número (sem espaços ou símbolos)
    defaultMessage: "Olá! Gostaria de fazer um pedido. 🍕",
  },

  // ──────────────────────────────────────────────
  //  REDES SOCIAIS
  // ──────────────────────────────────────────────
  social: {
    instagram: "https://instagram.com/laforno",
    facebook: "https://facebook.com/laforno",
    tiktok: "",      // Deixe em branco para ocultar
    youtube: "",     // Deixe em branco para ocultar
  },

  // ──────────────────────────────────────────────
  //  CORES (sincronizadas com CSS variables)
  // ──────────────────────────────────────────────
  colors: {
    primary:    "#C0392B",
    secondary:  "#8B0000",
    accent:     "#E67E22",
    gold:       "#D4AF37",
    dark:       "#111111",
    light:      "#FAFAF8",
  },

  // ──────────────────────────────────────────────
  //  PROMOÇÃO / COMBO
  // ──────────────────────────────────────────────
  promo: {
    active: true,
    badge: "Combo da Semana",
    title: "Pizza Grande + Refri + Sobremesa",
    description: "Escolha qualquer pizza grande do cardápio, um refri 2L e uma sobremesa especial.",
    originalPrice: "R$ 89,90",
    promoPrice: "R$ 64,90",
    whatsappMessage: "Olá! Quero aproveitar o Combo da Semana! 🍕🥤",
  },

  // ──────────────────────────────────────────────
  //  CARDÁPIO — CATEGORIAS E PRODUTOS
  // ──────────────────────────────────────────────
  menu: {
    categories: [
      { id: "tradicionais",  label: "🍕 Tradicionais" },
      { id: "especiais",     label: "⭐ Especiais" },
      { id: "doces",         label: "🍫 Doces" },
      { id: "bebidas",       label: "🥤 Bebidas" },
      { id: "combos",        label: "🎉 Combos" },
    ],
    items: [
      // ── TRADICIONAIS ──────────────────────────────
      {
        id: 1, category: "tradicionais",
        name: "Margherita Clássica",
        description: "Molho de tomate artesanal, mozzarella de búfala e manjericão fresco.",
        ingredients: ["Molho de tomate", "Mozzarella de búfala", "Manjericão fresco", "Azeite"],
        sizes: { media: "R$ 42,90", grande: "R$ 54,90", gigante: "R$ 66,90" },
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop&auto=format",
        tag: "Mais Pedida",
        vegetarian: true,
      },
      {
        id: 2, category: "tradicionais",
        name: "Calabresa Defumada",
        description: "Calabresa artesanal defumada, cebola roxa caramelizada e azeitonas pretas.",
        ingredients: ["Calabresa defumada", "Cebola roxa", "Azeitonas pretas", "Orégano"],
        sizes: { media: "R$ 44,90", grande: "R$ 56,90", gigante: "R$ 68,90" },
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: false,
      },
      {
        id: 3, category: "tradicionais",
        name: "Quatro Queijos",
        description: "Mozzarella, provolone, gorgonzola e parmesão sobre base de molho branco.",
        ingredients: ["Mozzarella", "Provolone", "Gorgonzola", "Parmesão", "Molho branco"],
        sizes: { media: "R$ 47,90", grande: "R$ 59,90", gigante: "R$ 71,90" },
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: true,
      },
      {
        id: 4, category: "tradicionais",
        name: "Portuguesa",
        description: "Presunto, ovos, cebola, azeitonas e ervilhas sobre molho de tomate.",
        ingredients: ["Presunto", "Ovos", "Cebola", "Azeitonas", "Ervilhas"],
        sizes: { media: "R$ 45,90", grande: "R$ 57,90", gigante: "R$ 69,90" },
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: false,
      },
      // ── ESPECIAIS ─────────────────────────────────
      {
        id: 5, category: "especiais",
        name: "Pepperoni Supremo",
        description: "Generosa camada de pepperoni importado, mozzarella extra e molho arrabiata.",
        ingredients: ["Pepperoni importado", "Mozzarella extra", "Molho arrabiata", "Pimenta calabresa"],
        sizes: { media: "R$ 52,90", grande: "R$ 64,90", gigante: "R$ 76,90" },
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop&auto=format",
        tag: "Chef's Pick",
        vegetarian: false,
      },
      {
        id: 6, category: "especiais",
        name: "Frango com Catupiry",
        description: "Frango desfiado temperado, catupiry cremoso e milho verde.",
        ingredients: ["Frango desfiado", "Catupiry", "Milho verde", "Cebolinha"],
        sizes: { media: "R$ 49,90", grande: "R$ 61,90", gigante: "R$ 73,90" },
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop&auto=format",
        tag: "Favorita",
        vegetarian: false,
      },
      {
        id: 7, category: "especiais",
        name: "Bacon Especial",
        description: "Bacon crocante, cream cheese, cebola roxa e pimenta rosa.",
        ingredients: ["Bacon artesanal", "Cream cheese", "Cebola roxa", "Pimenta rosa"],
        sizes: { media: "R$ 54,90", grande: "R$ 66,90", gigante: "R$ 78,90" },
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: false,
      },
      {
        id: 8, category: "especiais",
        name: "La Forno Supreme",
        description: "Nossa criação exclusiva: carne seca, brie, rúcula, tomate seco e mel de trufa.",
        ingredients: ["Carne seca desfiada", "Queijo brie", "Rúcula", "Tomate seco", "Mel de trufa"],
        sizes: { media: "R$ 64,90", grande: "R$ 78,90", gigante: "R$ 92,90" },
        image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=400&h=300&fit=crop&auto=format",
        tag: "Exclusiva",
        vegetarian: false,
      },
      // ── DOCES ─────────────────────────────────────
      {
        id: 9, category: "doces",
        name: "Chocolate com Morango",
        description: "Nutella generosa, morangos frescos e granulado de chocolate belga.",
        ingredients: ["Nutella", "Morangos frescos", "Granulado belga", "Açúcar de confeiteiro"],
        sizes: { media: "R$ 47,90", grande: "R$ 59,90", gigante: "R$ 71,90" },
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=400&h=300&fit=crop&auto=format",
        tag: "Irresistível",
        vegetarian: true,
      },
      {
        id: 10, category: "doces",
        name: "Romeu e Julieta",
        description: "Doce de leite artesanal, goiabada cremosa e coco ralado.",
        ingredients: ["Doce de leite", "Goiabada", "Coco ralado", "Queijo minas"],
        sizes: { media: "R$ 44,90", grande: "R$ 56,90", gigante: "R$ 68,90" },
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: true,
      },
      // ── BEBIDAS ───────────────────────────────────
      {
        id: 11, category: "bebidas",
        name: "Refrigerante 2L",
        description: "Coca-Cola, Guaraná ou Soda Limonada. Geladinha para acompanhar sua pizza.",
        ingredients: [],
        sizes: { unico: "R$ 12,90" },
        image: "https://images.unsplash.com/photo-1625772452859-1c03d884dcd7?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: true,
      },
      {
        id: 12, category: "bebidas",
        name: "Suco Natural 500ml",
        description: "Laranja, limão siciliano ou maracujá — feitos na hora.",
        ingredients: [],
        sizes: { unico: "R$ 9,90" },
        image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop&auto=format",
        tag: "",
        vegetarian: true,
      },
      // ── COMBOS ────────────────────────────────────
      {
        id: 13, category: "combos",
        name: "Combo Família",
        description: "2 pizzas grandes à sua escolha + 2 refrigerantes 2L.",
        ingredients: [],
        sizes: { unico: "R$ 109,90" },
        image: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=400&h=300&fit=crop&auto=format",
        tag: "Economia",
        vegetarian: false,
      },
      {
        id: 14, category: "combos",
        name: "Combo Casal",
        description: "1 pizza grande + 1 refrigerante 2L + 1 sobremesa.",
        ingredients: [],
        sizes: { unico: "R$ 67,90" },
        image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=400&h=300&fit=crop&auto=format",
        tag: "Romântico",
        vegetarian: false,
      },
    ]
  },

  // ──────────────────────────────────────────────
  //  DEPOIMENTOS / AVALIAÇÕES
  // ──────────────────────────────────────────────
  testimonials: [
    {
      name: "Mariana Costa",
      city: "São Paulo, SP",
      stars: 5,
      text: "Melhor pizza que já pedi na região! A massa é perfeita, crocante por fora e macia por dentro. Chegou super quentinha e o atendimento foi incrível!",
      avatar: "MC",
    },
    {
      name: "Rafael Oliveira",
      city: "Santo André, SP",
      stars: 5,
      text: "Fiz meu pedido pelo WhatsApp e em menos de 40 minutos a pizza estava na minha porta. Nota 10 para a eficiência e para o sabor!",
      avatar: "RO",
    },
    {
      name: "Juliana Ferreira",
      city: "São Paulo, SP",
      stars: 5,
      text: "A pizza de Frango com Catupiry daqui é diferente de tudo que já comi. O catupiry é muito cremoso e o frango temperado com perfeição.",
      avatar: "JF",
    },
    {
      name: "Carlos Mendes",
      city: "Guarulhos, SP",
      stars: 5,
      text: "Pedimos toda semana para a família! O Combo Família vale muito a pena. As crianças adoram e nós também. Recomendo demais!",
      avatar: "CM",
    },
    {
      name: "Fernanda Lima",
      city: "São Paulo, SP",
      stars: 5,
      text: "A pizza La Forno Supreme é uma experiência gastronômica! Nunca imaginei que pizza poderia ser tão sofisticada. Virei fã!",
      avatar: "FL",
    },
    {
      name: "André Santos",
      city: "São Paulo, SP",
      stars: 5,
      text: "Ingredientes frescos e de qualidade que você sente de verdade. A pizza de Calabresa Defumada tem um sabor que não encontrei em lugar nenhum.",
      avatar: "AS",
    },
  ],

  // ──────────────────────────────────────────────
  //  FAQ — PERGUNTAS FREQUENTES
  // ──────────────────────────────────────────────
  faq: [
    {
      question: "Qual é o tempo médio de entrega?",
      answer: "Nosso tempo médio de entrega é de 35 a 50 minutos, dependendo do seu endereço e da demanda do momento. Você receberá uma confirmação via WhatsApp assim que seu pedido sair para entrega.",
    },
    {
      question: "Vocês fazem delivery para todo o município?",
      answer: "Fazemos delivery em toda a cidade e algumas regiões próximas. Envie seu endereço via WhatsApp para confirmarmos a disponibilidade e o prazo de entrega.",
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer: "Aceitamos dinheiro, Pix, cartão de crédito e débito (as principais bandeiras). O pagamento pode ser feito na entrega ou via Pix antecipado.",
    },
    {
      question: "Posso montar minha própria pizza com ingredientes à escolha?",
      answer: "Sim! Temos a opção de pizza personalizada onde você escolhe a massa, o molho e os ingredientes. Entre em contato pelo WhatsApp para montar a pizza dos seus sonhos.",
    },
    {
      question: "Vocês possuem opções vegetarianas?",
      answer: "Sim! Temos diversas opções vegetarianas, como a Margherita Clássica, Quatro Queijos e nossas pizzas doces. Os itens vegetarianos estão identificados no cardápio.",
    },
    {
      question: "Qual é o horário de funcionamento?",
      answer: "Funcionamos de segunda a quinta das 18h às 23h, sexta e sábado das 18h à meia-noite, e domingo das 17h às 23h. Pedidos pelo WhatsApp são aceitos até 30 minutos antes do fechamento.",
    },
    {
      question: "Vocês têm opção de retirada no local?",
      answer: "Sim! Você pode retirar seu pedido direto em nosso estabelecimento e ainda ganhar 10% de desconto. Informe no WhatsApp que deseja retirar no local.",
    },
  ],

  // ──────────────────────────────────────────────
  //  TEXTOS — HERO & SEÇÕES
  // ──────────────────────────────────────────────
  texts: {
    hero: {
      headline: "Pizza artesanal feita para virar seu momento favorito",
      subheadline: "Massa artesanal, ingredientes selecionados e muito sabor. Faça seu pedido e receba sua pizza quentinha em casa.",
      cta_primary: "Pedir pelo WhatsApp",
      cta_secondary: "Ver Cardápio",
    },
    about: {
      title: "Uma história de sabor e tradição",
      subtitle: "Nascemos do amor pela boa gastronomia",
      body: [
        "A La Forno nasceu em 2014 da paixão de um casal apaixonado pela culinária italiana. O que começou como uma pequena pizzaria de bairro se tornou referência na região, conquistando prêmios e, principalmente, o coração dos clientes.",
        "Cada pizza é uma obra feita com dedicação. Nossa massa fermenta por 48 horas, nossos molhos são preparados diariamente com tomates italianos e nossos ingredientes são cuidadosamente selecionados dos melhores fornecedores.",
        "Acreditamos que uma boa pizza tem o poder de reunir pessoas, criar memórias e transformar momentos simples em celebrações. É essa filosofia que guia cada pizza que sai do nosso forno.",
      ],
    },
    stats: [
      { number: "10+", label: "Anos de experiência" },
      { number: "2.000+", label: "Clientes satisfeitos" },
      { number: "30+", label: "Sabores no cardápio" },
      { number: "⭐ 4.9", label: "Avaliação média" },
    ],
    howItWorks: [
      { step: "01", icon: "🍕", title: "Escolha sua pizza", description: "Explore nosso cardápio e escolha a pizza que mais te agrada. São mais de 30 sabores!" },
      { step: "02", icon: "📱", title: "Faça seu pedido", description: "Clique em qualquer botão de pedido e seja direcionado direto para o nosso WhatsApp." },
      { step: "03", icon: "✅", title: "Confirme o pedido", description: "Nossa equipe confirma seu pedido, endereço e forma de pagamento rapidinho." },
      { step: "04", icon: "🛵", title: "Receba quentinha!", description: "Em até 50 minutos sua pizza chega quentinha e crocante na sua porta." },
    ],
    features: [
      { icon: "🌾", title: "Massa Artesanal", description: "Fermentação natural de 48h para uma massa perfeita, leve e crocante." },
      { icon: "🍅", title: "Ingredientes Frescos", description: "Selecionamos os melhores ingredientes diariamente para garantir sabor e qualidade." },
      { icon: "🔥", title: "Forno de Alta Temperatura", description: "Forno a lenha que atinge 400°C para uma pizza assada na perfeição." },
      { icon: "🛵", title: "Entrega Rápida", description: "Delivery em até 50 minutos. Sua pizza sempre quentinha e crocante." },
    ],
  },

};

// Exportar para uso no script.js
window.PIZZERIA_CONFIG = CONFIG;
