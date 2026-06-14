const plans = [
  { id: 'bronze', name: 'Bronze', subtitle: 'Seu primeiro passo na cidade', price: 30, color: '#b86b3d', features: ['Salário inicial de R$ 500.000', 'Mochila exclusiva', 'R$ 1.200 a cada 30 minutos', 'Tag exclusiva VIP Bronze'], callout: 'Garanta seu VIP Bronze e aproveite benefícios exclusivos dentro da cidade!', ticket: 'Abra um ticket na loja para realizar sua compra.' },
  { id: 'prata', name: 'Prata', subtitle: 'Mais mobilidade e exclusividade', price: 45, color: '#aeb6c4', features: ['Salário inicial de R$ 1.000.000', '1 carro à escolha da concessionária', 'R$ 1.400 a cada 30 minutos', 'Tag exclusiva VIP Prata'], callout: 'Tenha mais vantagens, mobilidade e exclusividade dentro da cidade!', ticket: 'Abra um ticket na loja para garantir o seu VIP Prata.' },
  { id: 'platina', name: 'Platina', subtitle: 'O favorito da comunidade', price: 69.99, color: '#4a86e8', featured: true, features: ['Salário inicial de R$ 3.000.000', 'Mochila exclusiva', '1 Carro VIP: Lancer VIP', 'R$ 2.200 a cada 30 minutos', 'Tag exclusiva VIP Platina'], callout: 'Tenha benefícios exclusivos e um veículo diferenciado para se destacar na cidade!', ticket: 'Abra um ticket na loja para adquirir o seu VIP Platina.' },
  { id: 'rubi', name: 'Rubi', subtitle: 'Uma experiência premium', price: 150, color: '#d32745', features: ['Salário inicial de R$ 4.000.000', 'Porsche 718 + R34 Dragon', '1 Moto XJ6', 'R$ 6.900 a cada 30 minutos', 'Sistema de som exclusivo', 'Tag exclusiva VIP Rubi', 'Atendimento VIP imediato'], callout: 'Veículos exclusivos, benefícios diferenciados e suporte prioritário!', ticket: 'Abra um ticket na loja e garanta já o seu VIP Rubi.' },
  { id: 'esmeralda', name: 'Esmeralda', subtitle: 'O nível máximo do Paraná RP', price: 400, color: '#16a66a', features: ['Salário inicial de R$ 5.000.000', 'R34 Anime + R35 Sakura + Jetta GLI', 'Moto R1 200 ou S1000', '1 Jeep de Patrão', 'Mochila exclusiva', 'R$ 8.000 a cada 30 minutos', 'Baú de 5.000 slots', 'Blip de garagem exclusivo', 'Tag exclusiva VIP Patrão', 'Atendimento VIP imediato'], callout: 'O pacote mais exclusivo da cidade, com benefícios únicos e tratamento prioritário!', ticket: 'Abra um ticket na loja e garanta já o seu VIP Patrão (Esmeralda).' }
];

// Produtos cadastrados aqui aparecem abaixo dos VIPs principais.
const vipExtras = [
  { id: 'vip-extra', name: 'Extra', subtitle: 'Benefícios especiais para sua experiência', price: null, comingSoon: true, color: '#9b48ff', image: 'images/vip-extra.png', features: ['Benefícios em definição', 'Conteúdo exclusivo', 'Mais informações em breve'], callout: 'Os benefícios oficiais deste VIP serão anunciados em breve.', ticket: 'Preço e condições em definição.' },
  { id: 'vip-lenda', name: 'Lenda', subtitle: 'Uma categoria criada para quem se destaca', price: null, comingSoon: true, color: '#d7a84c', image: 'images/vip-lenda.png', features: ['Benefícios em definição', 'Experiência premium', 'Mais informações em breve'], callout: 'Os benefícios oficiais deste VIP serão anunciados em breve.', ticket: 'Preço e condições em definição.' },
  { id: 'vip-misterioso-fuzil', name: 'Misterioso Fuzil', subtitle: 'Uma recompensa surpresa de categoria fuzil', price: null, comingSoon: true, color: '#8f36ff', image: 'images/vip-misterioso-fuzil.png', features: ['Conteúdo misterioso', 'Categoria: Fuzil', 'Mais informações em breve'], callout: 'O conteúdo deste pacote permanecerá misterioso até a divulgação oficial.', ticket: 'Preço e condições em definição.' },
  { id: 'vip-misterioso-pistola', name: 'Misterioso Pistola', subtitle: 'Uma recompensa surpresa de categoria pistola', price: null, comingSoon: true, color: '#f044d0', image: 'images/vip-misterioso-pistola.png', features: ['Conteúdo misterioso', 'Categoria: Pistola', 'Mais informações em breve'], callout: 'O conteúdo deste pacote permanecerá misterioso até a divulgação oficial.', ticket: 'Preço e condições em definição.' },
  { id: 'vip-kids', name: 'Kids', subtitle: 'Um pacote especial, leve e divertido', price: null, comingSoon: true, color: '#35c9ff', image: 'images/vip-kids.png', features: ['Benefícios em definição', 'Identidade visual exclusiva', 'Mais informações em breve'], callout: 'Os benefícios oficiais deste VIP serão anunciados em breve.', ticket: 'Preço e condições em definição.' },
  { id: 'vip-faccao-gold', name: 'Facção Gold', subtitle: 'Estrutura, mobilidade e poder para sua organização', price: null, comingSoon: true, color: '#d4a64d', image: 'images/vip-faccao-gold.png', features: ['Heli Trovão Blindado + BMW X7 Blindada', 'Dinghy 3 + Nere 1200', 'Blip de Roupa e Blip de Heliponto', 'Líder: R$ 4.000.000', 'Cada membro: R$ 2.000.000', '3.000 munições', 'Baú exclusivo para a organização'], callout: 'O pacote definitivo para facções que desejam dominar a cidade com estrutura, mobilidade e poder de fogo.', ticket: 'Preço em definição. Abra um ticket na loja para mais informações.' },
  { id: 'vip-corporacao-gold', name: 'Corporação Gold', subtitle: 'Pacote especial para corporações policiais', price: null, comingSoon: true, color: '#d7ad55', image: 'images/vip-corporacao-gold.png', features: ['Estrutura policial em definição', 'Benefícios equilibrados para operações', 'Mais informações em breve'], callout: 'Estamos preparando um pacote realista e equilibrado para corporações policiais.', ticket: 'Preço e condições em definição.' }
];

const mansionRule = 'Ao ficar mais de 30 dias sem entrar na cidade, a mansão poderá ser disponibilizada novamente para donate.';
const mansions = [
  { id: 'mansao-cunha', type: 'Mansão', name: 'Cunhã', subtitle: 'Propriedade exclusiva até o wipe', price: 1800, color: '#8b3dff', features: ['Televisão', 'Mesas de jogos', 'Baú', 'Blip de roupas'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-gutierrez', type: 'Mansão', name: 'Gutierrez', subtitle: 'Estrutura completa e heliponto', price: 2199, color: '#c79a52', features: ['Loja de roupas', 'Loja de tatuagens', 'Barbearia', 'Baú de 5 mil quilos', 'Blip de helicóptero'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-leo-dias', type: 'Mansão', name: 'Léo Dias', subtitle: 'Comércios e acesso aéreo', price: 1500, color: '#d6658f', features: ['Loja de roupas', 'Loja de tatuagens', 'Barbearia', 'Baú de 5 mil quilos', 'Blip de helicóptero'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-vip-3', type: 'Mansão', name: 'VIP 3', subtitle: 'Lazer, heliponto e garagem', price: 1800, color: '#4d7dd8', features: ['Televisão', 'Mesas de jogos', 'Baú', 'Blip de roupas', 'Heliponto', 'Garagem'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-vip-2', type: 'Mansão', name: 'VIP 2', subtitle: 'Conforto com piscina e garagem', price: 600, color: '#4d9eb0', features: ['Televisão', 'Mesas de jogos', 'Blip de roupas', 'Sala de estar', 'Piscina', 'Garagem'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-vip-4', type: 'Mansão', name: 'VIP 4', subtitle: 'Lazer completo para seu RP', price: 800, color: '#8757c7', features: ['Televisão', 'Mesas de jogos', 'Baú', 'Blip de roupas', 'Sala de estar', 'Piscina', 'Garagem'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-vip-5', type: 'Mansão', name: 'VIP 5', subtitle: 'Piscina, heliponto e garagem', price: 1200, color: '#bd526f', features: ['Televisão', 'Mesas de jogos', 'Baú', 'Blip de roupas', 'Sala de estar', 'Piscina', 'Heliponto', 'Garagem'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-vip-8', type: 'Mansão', name: 'VIP 8', subtitle: 'Sua propriedade na cidade', price: 399.99, color: '#5a9c61', features: ['Televisão', 'Jogos', 'Baú', 'Garagem'], callout: mansionRule, ticket: 'Duração: até o wipe.' },
  { id: 'mansao-vip-10', type: 'Mansão', name: 'VIP 10', subtitle: 'Conforto com piscina e garagem', price: 600, color: '#4d8caa', features: ['Televisão', 'Mesas de jogos', 'Blip de roupas', 'Sala de estar', 'Piscina', 'Garagem'], callout: mansionRule, ticket: 'Duração: até o wipe.' }
];

const extras = [
  { id: 'remover-advertencia-faccao', type: 'Extra', name: 'Remover Advertência Facção', subtitle: 'Serviço para organizações', price: 150, color: '#d32745', features: ['Remoção de uma advertência da facção', 'Atendimento realizado via ticket no Discord'], callout: 'Após a doação, abra um ticket em nosso Discord para solicitar a remoção da advertência da sua facção.', ticket: 'Tenha os dados da facção em mãos para agilizar o atendimento.' }
];

const cars = [
  { id: 'bmw-neon', type: 'Carro', name: 'BMW Neon', subtitle: 'Visual neon e alto desempenho', price: 120, color: '#8b3dff', image: 'images/car-bmw-neon.png', features: ['Veículo exclusivo', 'Efeito visual neon diferenciado', 'Design moderno e esportivo', 'Alto desempenho e estilo único'], callout: 'Destaque garantido pelas ruas da cidade. Entrega imediata após a confirmação do pagamento!', ticket: 'Abra um ticket na loja e garanta já sua BMW Neon.' },
  { id: 'combo-rei', type: 'Combo', name: 'Rei', subtitle: '6 veículos de alto padrão', price: 1800, color: '#d7a62c', featured: true, features: ['McLaren P1 LPWK Blindada', 'Mercedes X-Class Blindada (16 tiros)', 'BNR34', 'Mercedes Blindagem', 'Mercedes AMG Light Blindada (16 tiros)', 'BMW X7 Blindada (32 tiros)'], callout: 'Pacote exclusivo para dominar as ruas com estilo, potência e proteção. Entrega imediata após a confirmação do pagamento!', ticket: 'Abra um ticket na loja e garanta já o seu Combo Rei.' },
  { id: 'escalade-prime', type: 'Carro', name: 'Escalade Prime', subtitle: 'SUV totalmente blindada', price: 100, color: '#536073', features: ['Veículo exclusivo', 'Totalmente blindada', 'Design moderno e esportivo', 'Alto desempenho e estilo único'], callout: 'Segurança e destaque garantidos pelas ruas da cidade. Entrega imediata após a confirmação do pagamento!', ticket: 'Abra um ticket na loja e garanta já sua Escalade Prime blindada.' },
  { id: 'mercedes-x-class', type: 'Carro', name: 'Mercedes X-Class Blindada', subtitle: 'Luxo e proteção para operações', price: 150, color: '#a6abb4', features: ['Blindagem resistente a até 16 tiros', 'Mais segurança para operações e deslocamentos', 'Design luxuoso'], callout: 'Entrega imediata após a confirmação do pagamento!', ticket: 'Abra um ticket na loja e garanta já sua Mercedes X-Class Blindada.' },
  { id: 'mercedes-amg', type: 'Carro', name: 'Mercedes AMG Blindada', subtitle: 'Desempenho esportivo com proteção', price: 120, color: '#bd3c4d', features: ['Blindagem resistente a até 16 tiros', 'Veículo exclusivo de alto desempenho', 'Design esportivo e luxuoso', 'Segurança e estilo nas ruas da cidade'], callout: 'Entrega imediata após a confirmação do pagamento!', ticket: 'Abra um ticket na loja e garanta já sua Mercedes AMG Light Blindada.' },
  { id: 'r34-blue', type: 'Carro', name: 'R34 Blue', subtitle: 'Uma lenda das pistas na cidade', price: 100, color: '#3176d8', features: ['Veículo exclusivo', 'Design esportivo inspirado em uma lenda', 'Visual único e marcante', 'Alto desempenho'], callout: 'Domine as ruas da cidade. Entrega imediata após a confirmação do pagamento!', ticket: 'Abra um ticket na loja e garanta já sua R34 Blue.' },
  { id: 'saveiro-g', type: 'Carro', name: 'Saveiro G', subtitle: 'Estilo e exclusividade', price: 100, color: '#2d9b73', features: ['Veículo exclusivo', 'Estilo diferenciado', 'Entrega imediata após a confirmação da compra'], callout: 'Garanta sua Saveiro G e destaque-se pelas ruas da Paraná Roleplay!', ticket: 'Abra um ticket na loja para realizar a compra.' }
];

plans.forEach(plan => { plan.type = 'VIP'; plan.billing = '/mês'; });
vipExtras.forEach(plan => { plan.type = 'VIP'; plan.billing = plan.billing || ''; });
let customProducts = loadData('parana-rp-custom-products', []);
let products = [...plans, ...vipExtras, ...mansions, ...extras, ...cars, ...customProducts];
const defaultStock = Object.fromEntries(products.map(product => [product.id,
  product.comingSoon ? 0 : product.type === 'Mansão' ? 1 : product.type === 'Carro' || product.type === 'Combo' ? 3 : 10
]));
let stock = loadStock();
let coupons = loadData('parana-rp-coupons', {});
let promotions = loadData('parana-rp-promotions', {});
let sales = loadData('parana-rp-sales', []);
let appliedCoupon = null;
let heroPromoIndex = 0;
let couponShowcaseIndex = 0;
let promotionShowcaseIndex = 0;

let cart = [];
let activeCategory = 'vips';
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

function loadData(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch { return fallback; }
}
function saveData(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function couponEntries() { return Object.entries(coupons).filter(([, coupon]) => coupon.remainingUses === undefined || coupon.remainingUses > 0); }
function couponScopeText(coupon) {
  if (!coupon.scope || coupon.scope === 'global') return 'EM TODA A LOJA';
  if (coupon.scope === 'category') return `NA CATEGORIA ${coupon.category.toUpperCase()}`;
  const product = products.find(item => item.id === coupon.productId);
  return product ? `SOMENTE EM ${product.type.toUpperCase()} ${product.name.toUpperCase()}` : 'PRODUTO ESPECÍFICO';
}
function renderCouponShowcase() {
  const showcase = document.querySelector('#couponShowcase');
  const entries = couponEntries();
  if (!entries.length) { showcase.classList.remove('visible'); return; }
  couponShowcaseIndex = ((couponShowcaseIndex % entries.length) + entries.length) % entries.length;
  const [code, coupon] = entries[couponShowcaseIndex];
  showcase.classList.add('visible');
  document.querySelector('#couponShowcaseDiscount').textContent = `${coupon.discount}%`;
  document.querySelector('#couponShowcaseScope').textContent = couponScopeText(coupon);
  document.querySelector('#couponShowcaseCode').textContent = code;
  document.querySelector('#couponShowcaseUses').textContent = coupon.remainingUses === undefined ? 'Sem limite de usos' : `${coupon.remainingUses} utilizações restantes`;
  document.querySelector('#couponShowcasePosition').textContent = `${couponShowcaseIndex + 1}/${entries.length}`;
}
function renderPromotionShowcase() {
  const showcase = document.querySelector('#promotionShowcase');
  const entries = activePromotions();
  if (!entries.length) { showcase.classList.remove('visible'); return; }
  promotionShowcaseIndex = ((promotionShowcaseIndex % entries.length) + entries.length) % entries.length;
  const { product, promo } = entries[promotionShowcaseIndex];
  const image = product.image || (product.type === 'VIP' ? `images/vip-${product.id}.png` : '');
  showcase.classList.add('visible');
  const imageElement = document.querySelector('#promotionShowcaseImage');
  imageElement.src = image;
  imageElement.style.display = image ? 'block' : 'none';
  document.querySelector('#promotionShowcaseDiscount').textContent = `-${promo.discount}%`;
  document.querySelector('#promotionShowcaseType').textContent = `${product.type.toUpperCase()} EM PROMOÇÃO`;
  document.querySelector('#promotionShowcaseName').textContent = `${product.type} ${product.name}`;
  document.querySelector('#promotionShowcaseOldPrice').textContent = money(product.price);
  document.querySelector('#promotionShowcasePrice').textContent = money(productPrice(product));
  document.querySelector('#promotionShowcasePosition').textContent = `${promotionShowcaseIndex + 1}/${entries.length}`;
  document.querySelector('#promotionShowcaseLink').dataset.category = productCategory(product);
}
function activePromotion(product) {
  const promo = promotions[product.id];
  if (!promo) return null;
  if (promo.endsAt <= Date.now()) { delete promotions[product.id]; saveData('parana-rp-promotions', promotions); return null; }
  return promo;
}
function productPrice(product) {
  const promo = activePromotion(product);
  return promo ? product.price * (1 - promo.discount / 100) : product.price;
}
function promotionLabel(product) {
  const promo = activePromotion(product);
  if (!promo) return '';
  return `<span class="promo-badge">-${promo.discount}%</span><span class="promo-countdown" data-promo-id="${product.id}"></span>`;
}
function activePromotions() {
  return products
    .map(product => ({ product, promo: activePromotion(product) }))
    .filter(item => item.promo)
    .sort((a, b) => b.promo.discount - a.promo.discount || a.promo.endsAt - b.promo.endsAt);
}
function featuredPromotion() {
  const list = activePromotions();
  if (!list.length) return null;
  heroPromoIndex = ((heroPromoIndex % list.length) + list.length) % list.length;
  return list[heroPromoIndex];
}
function renderHeroPromotion() {
  const container = document.querySelector('#heroPromo');
  const featured = featuredPromotion();
  if (!featured) { container.classList.remove('visible'); return; }
  const { product, promo } = featured;
  container.classList.add('visible');
  document.querySelector('#heroPromoDiscount').textContent = `-${promo.discount}%`;
  const image = product.image || (product.type === 'VIP' ? `images/vip-${product.id}.png` : '');
  const imageElement = document.querySelector('#heroPromoImage');
  imageElement.src = image;
  imageElement.alt = `Arte de ${product.type} ${product.name}`;
  document.querySelector('.hero-promo-art').classList.toggle('no-image', !image);
  document.querySelector('#heroPromoType').textContent = `${product.type.toUpperCase()} EM PROMOÇÃO`;
  document.querySelector('#heroPromoName').textContent = `${product.type} ${product.name}`;
  document.querySelector('#heroPromoOldPrice').textContent = money(product.price);
  document.querySelector('#heroPromoPrice').textContent = money(productPrice(product));
  document.querySelector('#heroPromoLink').dataset.category = productCategory(product);
  document.querySelector('#promoPosition').textContent = `${heroPromoIndex + 1}/${activePromotions().length}`;
}
function priceTemplate(product) {
  if (product.comingSoon || product.price === null) return '<strong class="coming-soon-price">Em breve</strong>';
  const promo = activePromotion(product);
  if (!promo) return `${money(product.price)}${product.billing ? `<small>${product.billing}</small>` : ''}`;
  return `<del>${money(product.price)}</del><strong>${money(productPrice(product))}</strong>${product.billing ? `<small>${product.billing}</small>` : ''}`;
}

function loadStock() {
  try { return { ...defaultStock, ...JSON.parse(localStorage.getItem('parana-rp-stock') || '{}') }; }
  catch { return { ...defaultStock }; }
}
function saveStock() { localStorage.setItem('parana-rp-stock', JSON.stringify(stock)); }
function productCategory(product) {
  if (product.category) return product.category === 'vip-extras' ? 'vips' : product.category;
  if (product.type === 'VIP') return 'vips';
  if (product.type === 'Mansão') return 'mansoes';
  if (product.type === 'Extra') return 'extras';
  return 'carros';
}
function couponApplies(coupon, product) {
  if (!coupon || !product) return false;
  if (coupon.remainingUses !== undefined && coupon.remainingUses <= 0) return false;
  if (!coupon.scope || coupon.scope === 'global') return true;
  if (coupon.scope === 'product') return coupon.productId === product.id;
  if (coupon.scope === 'category') return coupon.category === productCategory(product);
  return false;
}
function couponCalculation(items, coupon) {
  const eligibleSubtotal = coupon ? items.filter(item => couponApplies(coupon, item)).reduce((sum, item) => sum + productPrice(item), 0) : 0;
  return { eligibleSubtotal, discount: coupon ? eligibleSubtotal * coupon.discount / 100 : 0 };
}
function stockLabel(product) {
  if (product.comingSoon) return '<span class="stock-badge coming-soon-stock">Em breve</span>';
  const quantity = stock[product.id] ?? 0;
  if (quantity <= 0) return '<span class="stock-badge sold-out">Esgotado</span>';
  if (quantity <= 3) return `<span class="stock-badge low-stock">Últimas ${quantity} unidades</span>`;
  return `<span class="stock-badge in-stock">${quantity} disponíveis</span>`;
}

const categoryContent = {
  mansoes: { title: 'Mansões', icon: '▣', text: 'Casas e propriedades exclusivas serão exibidas aqui.' },
  vips: { title: 'VIPs', icon: '♛', text: '' },
  extras: { title: 'Extras', icon: '▰', text: 'Itens, serviços e vantagens adicionais serão exibidos aqui.' },
  carros: { title: 'Carros', icon: '▱', text: 'O catálogo de veículos exclusivos será exibido aqui.' }
};

function planTemplate(plan) {
  const visual = plan.image
    ? `<div class="plan-visual product-art"><img src="${plan.image}" alt="Arte do produto ${plan.name}"></div>`
    : plan.type === 'VIP'
      ? `<div class="plan-visual vip-visual"><img src="images/vip-${plan.id}.png" alt="Arte da pulseira VIP ${plan.name}"></div>`
      : `<div class="plan-visual"><div class="mini-card">PARANÁ<strong>${plan.type === 'Mansão' ? 'MANSÃO' : plan.name.toUpperCase()}</strong></div></div>`;
  return `
  <article class="plan-card ${plan.featured ? 'featured' : ''} ${plan.launch ? 'is-launch' : ''} ${plan.comingSoon ? 'is-coming-soon' : (stock[plan.id] ?? 0) <= 0 ? 'is-sold-out' : ''}" style="--plan-color:${plan.color}">
    ${plan.featured ? '<span class="popular">MAIS ESCOLHIDO</span>' : ''}
    ${plan.launch ? '<span class="launch-badge">LANÇAMENTO</span>' : ''}
    ${promotionLabel(plan)}
    ${visual}
    <div class="plan-body">
      ${stockLabel(plan)}
      <div class="plan-title"><div><h3>${plan.type} ${plan.name}</h3><small>${plan.subtitle}</small></div><div class="price">${priceTemplate(plan)}</div></div>
      <ul>${plan.features.slice(0, 3).map(item => `<li>${item}</li>`).join('')}</ul>
      <button class="details-button" data-details="${plan.id}">Ver benefícios completos</button>
      <button class="primary-button add-plan" data-id="${plan.id}" ${plan.comingSoon || (stock[plan.id] ?? 0) <= 0 ? 'disabled' : ''}>${plan.comingSoon ? 'Disponível em breve' : (stock[plan.id] ?? 0) <= 0 ? 'Produto esgotado' : 'Adicionar ao carrinho'} <span>→</span></button>
    </div>
  </article>
`;
}

function renderCatalog() {
  const search = document.querySelector('#catalogSearch').value.trim().toLocaleLowerCase('pt-BR');
  const grid = document.querySelector('#planGrid');
  const vipExtrasSection = document.querySelector('#vipExtrasSection');
  const vipExtrasGrid = document.querySelector('#vipExtrasGrid');
  const vipExtrasEmpty = document.querySelector('#vipExtrasEmpty');
  const empty = document.querySelector('#categoryEmpty');
  const category = categoryContent[activeCategory];
  document.querySelector('#categoryTitle').textContent = category.title;
  document.querySelector('#emptyIcon').textContent = category.icon;
  document.querySelector('#emptyText').textContent = category.text;
  document.querySelectorAll('.category-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.category === activeCategory));

  if (!['vips', 'mansoes', 'extras', 'carros'].includes(activeCategory)) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    vipExtrasSection.style.display = 'none';
    empty.style.display = 'grid';
    document.querySelector('#emptyTitle').textContent = `${category.title} em breve`;
    document.querySelector('#resultCount').textContent = 'Categoria preparada';
    return;
  }

  const customCategoryProducts = customProducts.filter(product => product.category === activeCategory);
  const source = activeCategory === 'mansoes' ? [...mansions, ...customCategoryProducts] : activeCategory === 'extras' ? [...extras, ...customCategoryProducts] : activeCategory === 'carros' ? [...cars, ...customCategoryProducts] : [...plans, ...customCategoryProducts];
  const filtered = source.filter(plan => `${plan.type} ${plan.name}`.toLocaleLowerCase('pt-BR').includes(search));
  grid.innerHTML = filtered.map(planTemplate).join('');
  const filteredVipExtras = activeCategory === 'vips'
    ? [...vipExtras, ...customProducts.filter(product => product.category === 'vip-extras')].filter(plan => `${plan.type} ${plan.name}`.toLocaleLowerCase('pt-BR').includes(search))
    : [];
  vipExtrasSection.style.display = activeCategory === 'vips' ? 'block' : 'none';
  vipExtrasGrid.innerHTML = filteredVipExtras.map(planTemplate).join('');
  vipExtrasGrid.style.display = filteredVipExtras.length ? 'grid' : 'none';
  vipExtrasEmpty.style.display = filteredVipExtras.length ? 'none' : 'flex';
  vipExtrasEmpty.querySelector('strong').textContent = search ? 'Nenhum VIP Extra encontrado' : 'VIPs Extras em preparação';
  vipExtrasEmpty.querySelector('p').textContent = search ? 'Tente usar outro nome na busca.' : 'Os novos pacotes especiais aparecerão aqui.';
  document.querySelector('#vipExtrasCount').textContent = `${filteredVipExtras.length} ${filteredVipExtras.length === 1 ? 'produto' : 'produtos'}`;
  const totalResults = filtered.length + filteredVipExtras.length;
  grid.style.display = filtered.length ? 'grid' : 'none';
  empty.style.display = totalResults ? 'none' : search ? 'grid' : 'none';
  const emptyLabel = activeCategory === 'mansoes' ? 'mansão' : activeCategory === 'extras' ? 'opção extra' : activeCategory === 'carros' ? 'veículo' : 'opção VIP';
  document.querySelector('#emptyTitle').textContent = `Nenhuma ${emptyLabel} encontrada`;
  document.querySelector('#emptyText').textContent = 'Tente usar outro nome na busca.';
  document.querySelector('#resultCount').textContent = `${totalResults} ${totalResults === 1 ? 'produto' : 'produtos'}`;
  updatePromotionTimers();
  renderHeroPromotion();
}

const body = document.body;
const cartPanel = document.querySelector('#cartPanel');

function toggleCart(open) {
  body.classList.toggle('cart-open', open);
  cartPanel.setAttribute('aria-hidden', String(!open));
}

function renderCart() {
  const items = document.querySelector('#cartItems');
  const empty = document.querySelector('#cartEmpty');
  const footer = document.querySelector('#cartFooter');
  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-color" style="--item-color:${item.color}"></div>
      <div><h4>${item.type} ${item.name}</h4><small>${money(productPrice(item))}</small></div>
      <button class="remove-item" data-id="${item.id}" aria-label="Remover ${item.type} ${item.name}">×</button>
    </div>
  `).join('');
  const subtotal = cart.reduce((sum, item) => sum + productPrice(item), 0);
  let coupon = appliedCoupon ? coupons[appliedCoupon] : null;
  if (coupon && cart.length && !cart.some(item => couponApplies(coupon, item))) {
    appliedCoupon = null;
    coupon = null;
    const message = document.querySelector('#couponMessage');
    message.textContent = 'O cupom anterior não se aplica a este produto.';
    message.className = 'coupon-message error';
  }
  const { discount } = couponCalculation(cart, coupon);
  document.querySelector('#cartCount').textContent = cart.length;
  document.querySelector('#cartSubtotal').textContent = money(subtotal);
  document.querySelector('#cartDiscount').textContent = `- ${money(discount)}`;
  document.querySelector('#cartDiscountRow').style.display = discount ? 'flex' : 'none';
  document.querySelector('#cartSubtotalRow').style.display = discount ? 'flex' : 'none';
  document.querySelector('#cartTotal').textContent = money(subtotal - discount);
  empty.style.display = cart.length ? 'none' : 'block';
  footer.style.display = cart.length ? 'block' : 'none';
}

document.addEventListener('click', event => {
  const addButton = event.target.closest('.add-plan');
  const removeButton = event.target.closest('.remove-item');
  const detailsButton = event.target.closest('.details-button');
  if (detailsButton) openDetails(products.find(item => item.id === detailsButton.dataset.details));
  if (addButton) {
    const plan = products.find(item => item.id === addButton.dataset.id);
    if (!plan || plan.comingSoon || (stock[plan.id] ?? 0) <= 0) return;
    cart = [plan];
    renderCart();
    const toast = document.querySelector('#toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  }
  if (removeButton) {
    cart = cart.filter(item => item.id !== removeButton.dataset.id);
    renderCart();
  }
});

document.querySelector('#cartButton').addEventListener('click', () => toggleCart(true));
document.querySelector('#closeCart').addEventListener('click', () => toggleCart(false));
document.querySelector('#cartOverlay').addEventListener('click', () => toggleCart(false));
document.querySelector('#adminButton').addEventListener('click', openAdmin);
document.querySelector('#closeAdmin').addEventListener('click', closeAdmin);
document.querySelector('#adminOverlay').addEventListener('click', closeAdmin);
document.querySelector('#closeDetails').addEventListener('click', closeDetails);
document.querySelector('#detailsOverlay').addEventListener('click', closeDetails);
document.querySelector('#menuButton').addEventListener('click', event => {
  const nav = document.querySelector('.nav');
  nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(nav.classList.contains('open')));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.nav').classList.remove('open');
  document.querySelector('#menuButton').setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('.category-tab').forEach(tab => tab.addEventListener('click', () => {
  activeCategory = tab.dataset.category;
  document.querySelector('#catalogSearch').value = '';
  renderCatalog();
}));
document.querySelector('#catalogSearch').addEventListener('input', renderCatalog);
document.querySelector('#heroPromoLink').addEventListener('click', event => {
  activeCategory = event.currentTarget.dataset.category || 'vips';
  document.querySelector('#catalogSearch').value = '';
  renderCatalog();
});
document.querySelector('#promoPrev').addEventListener('click', () => changeHeroPromotion(-1));
document.querySelector('#promoNext').addEventListener('click', () => changeHeroPromotion(1));
document.querySelector('#couponPrev').addEventListener('click', () => changeCouponShowcase(-1));
document.querySelector('#couponNext').addEventListener('click', () => changeCouponShowcase(1));
document.querySelector('#promotionPrev').addEventListener('click', () => changePromotionShowcase(-1));
document.querySelector('#promotionNext').addEventListener('click', () => changePromotionShowcase(1));
document.querySelector('#promotionShowcaseLink').addEventListener('click', event => {
  activeCategory = event.currentTarget.dataset.category || 'vips';
  document.querySelector('#catalogSearch').value = '';
  renderCatalog();
});
document.querySelector('#copyCoupon').addEventListener('click', async event => {
  const code = document.querySelector('#couponShowcaseCode').textContent;
  try { await navigator.clipboard.writeText(code); event.currentTarget.textContent = 'Copiado!'; }
  catch { document.querySelector('#couponInput').value = code; event.currentTarget.textContent = 'Cupom preenchido'; }
  setTimeout(() => event.currentTarget.textContent = 'Copiar cupom', 1600);
});
document.querySelector('.checkout').addEventListener('click', completeDemoSale);
document.querySelector('#couponForm').addEventListener('submit', event => {
  event.preventDefault();
  const code = document.querySelector('#couponInput').value.trim().toUpperCase();
  const message = document.querySelector('#couponMessage');
  if (!coupons[code]) {
    appliedCoupon = null;
    message.textContent = 'Cupom inválido.';
    message.className = 'coupon-message error';
  } else if (!cart.some(item => couponApplies(coupons[code], item))) {
    appliedCoupon = null;
    message.textContent = 'Este cupom não se aplica ao produto escolhido.';
    message.className = 'coupon-message error';
  } else {
    appliedCoupon = code;
    const limitText = coupons[code].remainingUses === undefined ? '' : ` Restam ${coupons[code].remainingUses} utilizações.`;
    message.textContent = `${code}: ${coupons[code].discount}% de desconto aplicado.${limitText}`;
    message.className = 'coupon-message success';
  }
  renderCart();
});
document.querySelector('#adminLoginForm').addEventListener('submit', event => {
  event.preventDefault();
  const password = document.querySelector('#adminPassword').value;
  if (password !== 'parana123') {
    document.querySelector('#loginError').textContent = 'Senha incorreta.';
    return;
  }
  sessionStorage.setItem('parana-rp-admin', 'true');
  document.querySelector('#loginError').textContent = '';
  document.querySelector('#adminPassword').value = '';
  updateAdminAuth();
});
document.querySelector('#clearSales').addEventListener('click', () => {
  sales = [];
  saveData('parana-rp-sales', sales);
  renderSales();
  updateAdminSummary();
});
document.querySelectorAll('.easy-tab').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.easy-tab').forEach(tab => tab.classList.toggle('active', tab === button));
  document.querySelectorAll('.easy-form').forEach(panel => panel.classList.toggle('active', panel.dataset.easyPanel === button.dataset.easyTab));
}));
document.querySelector('#easyStockAction').addEventListener('change', event => {
  document.querySelector('#easyStockQuantityLabel').classList.toggle('hidden', event.target.value === 'esgotar');
});
document.querySelector('#easyCouponScope').addEventListener('change', updateCouponTarget);
document.querySelector('#easyStockForm').addEventListener('submit', event => {
  event.preventDefault();
  const productId = document.querySelector('#easyStockProduct').value;
  const product = products.find(item => item.id === productId);
  const action = document.querySelector('#easyStockAction').value;
  const quantity = document.querySelector('#easyStockQuantity').value;
  if (productId === 'all') {
    runCommand(action === 'esgotar' ? '/estoque esgotar todos' : `/estoque ${action} todos ${quantity}`);
    return;
  }
  runCommand(action === 'esgotar' ? `/estoque esgotar "${product.type} ${product.name}"` : `/estoque ${action} "${product.type} ${product.name}" ${quantity}`);
});
document.querySelector('#easyProductForm').addEventListener('submit', async event => {
  event.preventDefault();
  const name = document.querySelector('#newProductName').value.trim();
  const category = document.querySelector('#newProductCategory').value;
  const price = Number(document.querySelector('#newProductPrice').value);
  const initialStock = Number(document.querySelector('#newProductStock').value);
  const subtitle = document.querySelector('#newProductSubtitle').value.trim();
  const features = document.querySelector('#newProductFeatures').value.split('\n').map(item => item.trim()).filter(Boolean);
  const imageFile = document.querySelector('#newProductImage').files[0];
  const message = document.querySelector('#newProductMessage');
  if (!name || !Number.isFinite(price) || price < 0 || !features.length) {
    message.textContent = 'Preencha nome, preço e pelo menos um benefício.';
    message.className = 'product-form-message error';
    return;
  }
  let image = '';
  try { image = imageFile ? await fileToDataUrl(imageFile) : ''; }
  catch { message.textContent = 'Não foi possível carregar a arte escolhida.'; message.className = 'product-form-message error'; return; }
  const typeByCategory = { vips: 'VIP', 'vip-extras': 'VIP', mansoes: 'Mansão', extras: 'Extra', carros: 'Carro' };
  const idBase = normalize(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'produto';
  let id = `custom-${idBase}`;
  let suffix = 2;
  while (products.some(product => product.id === id)) id = `custom-${idBase}-${suffix++}`;
  const cleanName = category.startsWith('vip') ? name.replace(/^vip\s+/i, '') : name;
  const product = { id, name: cleanName, type: typeByCategory[category], category, subtitle, price, color: '#9b48ff', image, features, callout: subtitle, ticket: 'Abra um ticket na loja após a compra para receber o produto.', launch: true, custom: true };
  customProducts.unshift(product);
  products = [...plans, ...vipExtras, ...mansions, ...extras, ...cars, ...customProducts];
  stock[id] = Math.max(0, initialStock || 0);
  try {
    saveData('parana-rp-custom-products', customProducts);
    saveStock();
  } catch {
    customProducts = customProducts.filter(item => item.id !== id);
    products = [...plans, ...vipExtras, ...mansions, ...extras, ...cars, ...customProducts];
    delete stock[id];
    message.textContent = 'A arte é muito pesada para o navegador. Escolha uma imagem menor.';
    message.className = 'product-form-message error';
    return;
  }
  activeCategory = category === 'vip-extras' ? 'vips' : category;
  document.querySelector('#catalogSearch').value = '';
  event.currentTarget.reset();
  document.querySelector('#newProductStock').value = '1';
  message.textContent = `${product.type} ${product.name} adicionado como lançamento.`;
  message.className = 'product-form-message success';
  populateEasyAdmin();
  renderCatalog();
  renderCart();
  updateAdminSummary();
});
document.querySelector('#easyCouponForm').addEventListener('submit', event => {
  event.preventDefault();
  const code = document.querySelector('#easyCouponCode').value.trim().toUpperCase();
  const discount = document.querySelector('#easyCouponDiscount').value;
  const scope = document.querySelector('#easyCouponScope').value;
  const uses = document.querySelector('#easyCouponUses').value;
  let target = 'global';
  if (scope === 'product') {
    const product = products.find(item => item.id === document.querySelector('#easyCouponTarget').value);
    target = `produto "${product.type} ${product.name}"`;
  }
  if (scope === 'category') target = `categoria ${document.querySelector('#easyCouponTarget').value}`;
  runCommand(`/cupom criar ${code} ${discount} ${target}${uses ? ` usos ${uses}` : ''}`);
  document.querySelector('#easyCouponCode').value = '';
});
document.querySelector('#easyPromoForm').addEventListener('submit', event => {
  event.preventDefault();
  const product = products.find(item => item.id === document.querySelector('#easyPromoProduct').value);
  runCommand(`/promocao criar "${product.type} ${product.name}" ${document.querySelector('#easyPromoDiscount').value} ${document.querySelector('#easyPromoDuration').value}`);
});
document.querySelector('#removeAllStock').addEventListener('click', () => runCommand('/estoque zerar todos'));
document.querySelector('#removeAllCoupons').addEventListener('click', () => runCommand('/cupom remover todos'));
document.querySelector('#removeAllPromos').addEventListener('click', () => runCommand('/promocao remover todas'));
document.querySelector('#terminalForm').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#commandInput');
  runCommand(input.value);
  input.value = '';
});
document.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => runCommand(button.dataset.command)));

renderCart();
renderCatalog();
renderSales();
populateEasyAdmin();
renderCouponShowcase();
renderPromotionShowcase();

function openDetails(plan) {
  document.querySelector('#detailsAccent').style.background = plan.color;
  document.querySelector('#detailsName').textContent = `${plan.type} ${plan.name}`;
  document.querySelector('#detailsPrice').innerHTML = plan.comingSoon || plan.price === null ? 'Em breve' : activePromotion(plan) ? `<del>${money(plan.price)}</del> ${money(productPrice(plan))}` : money(plan.price);
  document.querySelector('#detailsFeatures').innerHTML = plan.features.map(item => `<li>${item}</li>`).join('');
  document.querySelector('#detailsCallout').textContent = plan.callout;
  document.querySelector('#detailsTicket').textContent = plan.ticket;
  document.querySelector('#detailsAdd').dataset.id = plan.id;
  const available = !plan.comingSoon && (stock[plan.id] ?? 0) > 0;
  document.querySelector('#detailsAdd').disabled = !available;
  document.querySelector('#detailsAdd').childNodes[0].textContent = available ? 'Adicionar ao carrinho ' : plan.comingSoon ? 'Disponível em breve ' : 'Produto esgotado ';
  body.classList.add('details-open');
}

function closeDetails() {
  body.classList.remove('details-open');
}

function openAdmin() {
  body.classList.add('admin-open');
  updateAdminAuth();
  updateAdminSummary();
  renderSales();
  setTimeout(() => (sessionStorage.getItem('parana-rp-admin') === 'true' ? document.querySelector('#commandInput') : document.querySelector('#adminPassword')).focus(), 100);
}
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSize = 900;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', .84));
      };
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function populateEasyAdmin() {
  const options = products.map(product => `<option value="${product.id}">${product.type} ${product.name}</option>`).join('');
  document.querySelector('#easyStockProduct').innerHTML = `<option value="all">Todos os produtos</option>${options}`;
  document.querySelector('#easyPromoProduct').innerHTML = options;
  updateCouponTarget();
}
function updateCouponTarget() {
  const scope = document.querySelector('#easyCouponScope').value;
  const label = document.querySelector('#easyCouponTargetLabel');
  const select = document.querySelector('#easyCouponTarget');
  label.classList.toggle('hidden', scope === 'global');
  if (scope === 'product') {
    document.querySelector('#easyCouponTargetTitle').textContent = 'Produto';
    select.innerHTML = products.map(product => `<option value="${product.id}">${product.type} ${product.name}</option>`).join('');
  }
  if (scope === 'category') {
    document.querySelector('#easyCouponTargetTitle').textContent = 'Categoria';
    select.innerHTML = '<option value="vips">VIPs</option><option value="mansoes">Mansões</option><option value="extras">Extras</option><option value="carros">Carros</option>';
  }
}
function closeAdmin() { body.classList.remove('admin-open'); }
function updateAdminAuth() {
  document.querySelector('#adminPanel').classList.toggle('authenticated', sessionStorage.getItem('parana-rp-admin') === 'true');
}
function normalize(value) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
function findProduct(name) {
  const query = normalize(name);
  return products.find(product => normalize(`${product.type} ${product.name}`) === query)
    || products.find(product => normalize(product.name) === query)
    || products.find(product => normalize(`${product.type} ${product.name}`).includes(query));
}
function normalizeCategory(value) {
  const category = normalize(value);
  const aliases = { vip: 'vips', vips: 'vips', mansao: 'mansoes', mansoes: 'mansoes', extra: 'extras', extras: 'extras', carro: 'carros', carros: 'carros', combo: 'carros' };
  return aliases[category] || null;
}
function terminalLine(command, message, type = 'success') {
  const output = document.querySelector('#terminalOutput');
  output.insertAdjacentHTML('beforeend', `<div class="terminal-line"><code>› ${command}</code><p class="${type}">${message}</p></div>`);
  output.scrollTop = output.scrollHeight;
}
function updateAdminSummary() {
  const quantities = products.map(product => stock[product.id] ?? 0);
  document.querySelector('#adminProductCount').textContent = products.length;
  document.querySelector('#adminStockCount').textContent = quantities.reduce((sum, value) => sum + value, 0);
  document.querySelector('#adminSoldOutCount').textContent = quantities.filter(value => value <= 0).length;
  document.querySelector('#adminSalesCount').textContent = sales.length;
}
function refreshStockUI() {
  saveStock();
  cart = cart.filter(item => (stock[item.id] ?? 0) > 0);
  renderCatalog();
  renderCart();
  updateAdminSummary();
}
function renderSales() {
  const list = document.querySelector('#salesList');
  if (!sales.length) { list.innerHTML = '<p class="sales-empty">Nenhuma venda simulada ainda.</p>'; return; }
  list.innerHTML = sales.slice(0, 8).map(sale => `<div class="sale-row"><div><strong>${sale.product}</strong><small>${sale.date}${sale.coupon ? ` · Cupom ${sale.coupon}` : ''}</small></div><b>${money(sale.total)}</b></div>`).join('');
}
function completeDemoSale() {
  if (!cart.length) return;
  const subtotal = cart.reduce((sum, item) => sum + productPrice(item), 0);
  const coupon = appliedCoupon ? coupons[appliedCoupon] : null;
  const { discount } = couponCalculation(cart, coupon);
  const total = subtotal - discount;
  cart.forEach(item => {
    stock[item.id] = Math.max(0, (stock[item.id] ?? 0) - 1);
    sales.unshift({ product: `${item.type} ${item.name}`, total, coupon: appliedCoupon, date: new Date().toLocaleString('pt-BR') });
  });
  if (coupon && coupon.remainingUses !== undefined) {
    coupon.remainingUses = Math.max(0, coupon.remainingUses - 1);
    if (coupon.remainingUses <= 0) delete coupons[appliedCoupon];
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
  }
  saveData('parana-rp-sales', sales);
  appliedCoupon = null;
  cart = [];
  document.querySelector('#couponInput').value = '';
  document.querySelector('#couponMessage').textContent = '';
  refreshStockUI();
  toggleCart(false);
  const toast = document.querySelector('#toast');
  toast.textContent = 'Venda simulada registrada com sucesso';
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); toast.textContent = 'Plano adicionado ao carrinho'; }, 2200);
}
function updatePromotionTimers() {
  document.querySelectorAll('[data-promo-id]').forEach(element => {
    const promo = promotions[element.dataset.promoId];
    if (!promo) return;
    const remaining = promo.endsAt - Date.now();
    if (remaining <= 0) {
      delete promotions[element.dataset.promoId];
      saveData('parana-rp-promotions', promotions);
      renderCatalog();
      renderCart();
      renderHeroPromotion();
      renderPromotionShowcase();
      return;
    }
    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    element.textContent = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
  });
  const featured = featuredPromotion();
  const heroTimer = document.querySelector('#heroPromoTimer');
  if (!featured) {
    document.querySelector('#heroPromo').classList.remove('visible');
    document.querySelector('#promotionShowcase').classList.remove('visible');
    return;
  }
  const remaining = Math.max(0, featured.promo.endsAt - Date.now());
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  heroTimer.textContent = `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
  const entries = activePromotions();
  if (entries.length) {
    promotionShowcaseIndex = ((promotionShowcaseIndex % entries.length) + entries.length) % entries.length;
    const remainingTicket = Math.max(0, entries[promotionShowcaseIndex].promo.endsAt - Date.now());
    const th = Math.floor(remainingTicket / 3600000), tm = Math.floor((remainingTicket % 3600000) / 60000), ts = Math.floor((remainingTicket % 60000) / 1000);
    document.querySelector('#promotionShowcaseTimer').textContent = `${String(th).padStart(2,'0')}:${String(tm).padStart(2,'0')}:${String(ts).padStart(2,'0')}`;
  }
}
function changeHeroPromotion(direction) {
  const list = activePromotions();
  if (list.length < 2) return;
  heroPromoIndex = (heroPromoIndex + direction + list.length) % list.length;
  renderHeroPromotion();
  updatePromotionTimers();
}
function changeCouponShowcase(direction) {
  const entries = couponEntries();
  if (entries.length < 2) return;
  couponShowcaseIndex = (couponShowcaseIndex + direction + entries.length) % entries.length;
  renderCouponShowcase();
}
function changePromotionShowcase(direction) {
  const entries = activePromotions();
  if (entries.length < 2) return;
  promotionShowcaseIndex = (promotionShowcaseIndex + direction + entries.length) % entries.length;
  renderPromotionShowcase();
  updatePromotionTimers();
}
setInterval(updatePromotionTimers, 1000);
setInterval(() => {
  if (activePromotions().length > 1) changeHeroPromotion(1);
}, 7000);
setInterval(() => {
  if (couponEntries().length > 1) changeCouponShowcase(1);
}, 6000);
setInterval(() => {
  if (activePromotions().length > 1) changePromotionShowcase(1);
}, 6500);
function standardizeCommand(rawCommand) {
  const command = rawCommand.trim();
  let match;
  if ((match = command.match(/^\/estoque\s+(definir|adicionar|remover)\s+todos\s+(\d+)$/i))) return `/estoquetodos ${match[1]} ${match[2]}`;
  if (/^\/estoque\s+esgotar\s+todos$/i.test(command)) return '/estoquetodos esgotar 0';
  if (/^\/estoque\s+zerar\s+todos$/i.test(command)) return '/remover todo estoque';
  if ((match = command.match(/^\/estoque\s+(definir|adicionar|remover)\s+(.+)\s+(\d+)$/i))) {
    const aliases = { definir: 'estoque', adicionar: 'adicionar', remover: 'remover' };
    return `/${aliases[match[1].toLowerCase()]} ${match[2]} ${match[3]}`;
  }
  if ((match = command.match(/^\/estoque\s+esgotar\s+(.+)$/i))) return `/esgotar ${match[1]}`;
  if (/^\/estoque\s+listar$/i.test(command)) return '/listar';
  if (/^\/estoque\s+esgotados$/i.test(command)) return '/esgotados';

  if ((match = command.match(/^\/cupom\s+criar\s+([a-z0-9_-]+)\s+(\d{1,2}|100)\s+global(?:\s+usos\s+(\d+))?$/i))) {
    return match[3] ? `/cupomunidades ${match[1]} ${match[2]} ${match[3]}` : `/cupom ${match[1]} ${match[2]}`;
  }
  if ((match = command.match(/^\/cupom\s+criar\s+([a-z0-9_-]+)\s+(\d{1,2}|100)\s+produto\s+(.+?)(?:\s+usos\s+(\d+))?$/i))) {
    return match[4] ? `/cupomprodutounidades ${match[1]} ${match[3]} ${match[2]} ${match[4]}` : `/cupomproduto ${match[1]} ${match[3]} ${match[2]}`;
  }
  if ((match = command.match(/^\/cupom\s+criar\s+([a-z0-9_-]+)\s+(\d{1,2}|100)\s+categoria\s+(\S+)(?:\s+usos\s+(\d+))?$/i))) {
    return match[4] ? `/cupomcategoriaunidades ${match[1]} ${match[3]} ${match[2]} ${match[4]}` : `/cupomcategoria ${match[1]} ${match[3]} ${match[2]}`;
  }
  if (/^\/cupom\s+remover\s+todos$/i.test(command)) return '/remover todos cupons';
  if ((match = command.match(/^\/cupom\s+remover\s+([a-z0-9_-]+)$/i))) return `/removercupom ${match[1]}`;
  if (/^\/cupom\s+listar$/i.test(command)) return '/cupons';

  if ((match = command.match(/^\/promocao\s+criar\s+(.+)\s+(\d{1,2}|100)\s+(\d+)$/i))) return `/promocao ${match[1]} ${match[2]} ${match[3]}`;
  if (/^\/promocao\s+remover\s+todas$/i.test(command)) return '/remover todas promocoes';
  if ((match = command.match(/^\/promocao\s+remover\s+(.+)$/i))) return `/encerrarpromocao ${match[1]}`;
  if (/^\/promocao\s+listar$/i.test(command)) return '/promocoes';
  if (/^\/vendas\s+listar$/i.test(command)) return '/vendas';
  if (/^\/sistema\s+resetar$/i.test(command)) return '/resetar';
  return command;
}
function runCommand(rawCommand) {
  const originalCommand = rawCommand.trim();
  const command = standardizeCommand(originalCommand);
  const reply = (message, type = 'success') => terminalLine(originalCommand, message, type);
  const allStockMatch = command.match(/^\/estoquetodos\s+(definir|adicionar|remover|esgotar)\s+(\d+)$/i);
  if (allStockMatch) {
    const action = allStockMatch[1].toLowerCase();
    const quantity = Number(allStockMatch[2]);
    products.forEach(product => {
      if (action === 'definir') stock[product.id] = quantity;
      if (action === 'adicionar') stock[product.id] = (stock[product.id] ?? 0) + quantity;
      if (action === 'remover') stock[product.id] = Math.max(0, (stock[product.id] ?? 0) - quantity);
      if (action === 'esgotar') stock[product.id] = 0;
    });
    refreshStockUI();
    const messages = {
      definir: `Estoque de todos os produtos definido como ${quantity} unidade(s).`,
      adicionar: `${quantity} unidade(s) adicionada(s) a todos os produtos.`,
      remover: `${quantity} unidade(s) removida(s) de todos os produtos.`,
      esgotar: 'Todos os produtos foram marcados como esgotados.'
    };
    return reply(messages[action]);
  }
  if (/^\/remover todo estoque$/i.test(command)) {
    stock = Object.fromEntries(products.map(product => [product.id, 0]));
    refreshStockUI();
    return reply('Todo o estoque foi removido. Todos os produtos estão esgotados.');
  }
  if (/^\/remover todos cupons$/i.test(command)) {
    coupons = {}; appliedCoupon = null;
    saveData('parana-rp-coupons', coupons);
    document.querySelector('#couponMessage').textContent = '';
    renderCouponShowcase(); renderCart();
    return reply('Todos os cupons foram removidos.');
  }
  if (/^\/remover todas promocoes$/i.test(command)) {
    promotions = {};
    saveData('parana-rp-promotions', promotions);
    renderCatalog(); renderCart(); renderHeroPromotion(); renderPromotionShowcase();
    return reply('Todas as promoções foram removidas.');
  }
  if (!command) return;
  const match = command.match(/^\/(estoque|adicionar|remover)\s+(?:"([^"]+)"|(.+?))\s+(\d+)$/i);
  if (match) {
    const action = match[1].toLowerCase();
    const productName = match[2] || match[3];
    const quantity = Number(match[4]);
    const product = findProduct(productName);
    if (!product) return terminalLine(command, `Produto “${productName}” não encontrado.`, 'error');
    if (action === 'estoque') stock[product.id] = quantity;
    if (action === 'adicionar') stock[product.id] = (stock[product.id] ?? 0) + quantity;
    if (action === 'remover') stock[product.id] = Math.max(0, (stock[product.id] ?? 0) - quantity);
    refreshStockUI();
    return terminalLine(command, `${product.type} ${product.name}: ${stock[product.id]} unidade(s).`);
  }
  const soldOutMatch = command.match(/^\/esgotar\s+(?:"([^"]+)"|(.+))$/i);
  if (soldOutMatch) {
    const productName = soldOutMatch[1] || soldOutMatch[2];
    const product = findProduct(productName);
    if (!product) return terminalLine(command, `Produto “${productName}” não encontrado.`, 'error');
    stock[product.id] = 0;
    refreshStockUI();
    return terminalLine(command, `${product.type} ${product.name} foi marcado como esgotado.`);
  }
  const couponMatch = command.match(/^\/cupom\s+([a-z0-9_-]+)\s+(\d{1,2}|100)$/i);
  if (couponMatch) {
    const code = couponMatch[1].toUpperCase();
    coupons[code] = { discount: Number(couponMatch[2]), scope: 'global', createdAt: Date.now() };
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    return terminalLine(command, `Cupom ${code} criado com ${coupons[code].discount}% de desconto.`);
  }
  const limitedCouponMatch = command.match(/^\/cupomunidades\s+([a-z0-9_-]+)\s+(\d{1,2}|100)\s+(\d+)$/i);
  if (limitedCouponMatch) {
    const code = limitedCouponMatch[1].toUpperCase();
    coupons[code] = { discount: Number(limitedCouponMatch[2]), scope: 'global', remainingUses: Number(limitedCouponMatch[3]), createdAt: Date.now() };
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    return terminalLine(command, `Cupom ${code}: ${coupons[code].discount}% para as próximas ${coupons[code].remainingUses} compras.`);
  }
  const productCouponMatch = command.match(/^\/cupomproduto\s+([a-z0-9_-]+)\s+(?:"([^"]+)"|(.+?))\s+(\d{1,2}|100)$/i);
  if (productCouponMatch) {
    const code = productCouponMatch[1].toUpperCase();
    const productName = productCouponMatch[2] || productCouponMatch[3];
    const product = findProduct(productName);
    if (!product) return terminalLine(command, `Produto “${productName}” não encontrado.`, 'error');
    coupons[code] = { discount: Number(productCouponMatch[4]), scope: 'product', productId: product.id, createdAt: Date.now() };
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    return terminalLine(command, `Cupom ${code}: ${coupons[code].discount}% somente para ${product.type} ${product.name}.`);
  }
  const limitedProductCouponMatch = command.match(/^\/cupomprodutounidades\s+([a-z0-9_-]+)\s+(?:"([^"]+)"|(.+?))\s+(\d{1,2}|100)\s+(\d+)$/i);
  if (limitedProductCouponMatch) {
    const code = limitedProductCouponMatch[1].toUpperCase();
    const productName = limitedProductCouponMatch[2] || limitedProductCouponMatch[3];
    const product = findProduct(productName);
    if (!product) return terminalLine(command, `Produto “${productName}” não encontrado.`, 'error');
    coupons[code] = { discount: Number(limitedProductCouponMatch[4]), scope: 'product', productId: product.id, remainingUses: Number(limitedProductCouponMatch[5]), createdAt: Date.now() };
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    return terminalLine(command, `Cupom ${code}: ${coupons[code].discount}% para ${product.type} ${product.name}, limitado a ${coupons[code].remainingUses} compras.`);
  }
  const categoryCouponMatch = command.match(/^\/cupomcategoria\s+([a-z0-9_-]+)\s+([^\s]+)\s+(\d{1,2}|100)$/i);
  if (categoryCouponMatch) {
    const code = categoryCouponMatch[1].toUpperCase();
    const category = normalizeCategory(categoryCouponMatch[2]);
    if (!category) return terminalLine(command, 'Categoria inválida. Use vips, mansoes, extras ou carros.', 'error');
    coupons[code] = { discount: Number(categoryCouponMatch[3]), scope: 'category', category, createdAt: Date.now() };
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    return terminalLine(command, `Cupom ${code}: ${coupons[code].discount}% para a categoria ${category}.`);
  }
  const limitedCategoryCouponMatch = command.match(/^\/cupomcategoriaunidades\s+([a-z0-9_-]+)\s+([^\s]+)\s+(\d{1,2}|100)\s+(\d+)$/i);
  if (limitedCategoryCouponMatch) {
    const code = limitedCategoryCouponMatch[1].toUpperCase();
    const category = normalizeCategory(limitedCategoryCouponMatch[2]);
    if (!category) return terminalLine(command, 'Categoria inválida. Use vips, mansoes, extras ou carros.', 'error');
    coupons[code] = { discount: Number(limitedCategoryCouponMatch[3]), scope: 'category', category, remainingUses: Number(limitedCategoryCouponMatch[4]), createdAt: Date.now() };
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    return terminalLine(command, `Cupom ${code}: ${coupons[code].discount}% em ${category}, limitado a ${coupons[code].remainingUses} compras.`);
  }
  const removeCouponMatch = command.match(/^\/removercupom\s+([a-z0-9_-]+)$/i);
  if (removeCouponMatch) {
    const code = removeCouponMatch[1].toUpperCase();
    if (!coupons[code]) return terminalLine(command, `Cupom ${code} não encontrado.`, 'error');
    delete coupons[code];
    if (appliedCoupon === code) appliedCoupon = null;
    saveData('parana-rp-coupons', coupons);
    renderCouponShowcase();
    renderCart();
    return terminalLine(command, `Cupom ${code} removido.`);
  }
  const promoMatch = command.match(/^\/promocao\s+(?:"([^"]+)"|(.+?))\s+(\d{1,2}|100)\s+(\d+)$/i);
  if (promoMatch) {
    const productName = promoMatch[1] || promoMatch[2];
    const product = findProduct(productName);
    if (!product) return terminalLine(command, `Produto “${productName}” não encontrado.`, 'error');
    promotions[product.id] = { discount: Number(promoMatch[3]), endsAt: Date.now() + Number(promoMatch[4]) * 60000 };
    saveData('parana-rp-promotions', promotions);
    renderCatalog(); renderCart(); renderPromotionShowcase();
    return terminalLine(command, `${product.type} ${product.name}: ${promoMatch[3]}% de desconto por ${promoMatch[4]} minuto(s).`);
  }
  const endPromoMatch = command.match(/^\/encerrarpromocao\s+(?:"([^"]+)"|(.+))$/i);
  if (endPromoMatch) {
    const productName = endPromoMatch[1] || endPromoMatch[2];
    const product = findProduct(productName);
    if (!product || !promotions[product.id]) return terminalLine(command, 'Promoção ativa não encontrada.', 'error');
    delete promotions[product.id]; saveData('parana-rp-promotions', promotions); renderCatalog(); renderCart(); renderPromotionShowcase();
    return terminalLine(command, `Promoção de ${product.type} ${product.name} encerrada.`);
  }
  if (/^\/listar$/i.test(command)) return terminalLine(command, products.map(product => `${product.type} ${product.name}: <b>${stock[product.id] ?? 0}</b>`).join('<br>'), 'list');
  if (/^\/cupons$/i.test(command)) {
    const list = Object.entries(coupons).map(([code, coupon]) => {
      let scope = 'todos os produtos';
      if (coupon.scope === 'product') {
        const product = products.find(item => item.id === coupon.productId);
        scope = product ? `${product.type} ${product.name}` : 'produto removido';
      }
      if (coupon.scope === 'category') scope = `categoria ${coupon.category}`;
      const uses = coupon.remainingUses === undefined ? 'sem limite' : `${coupon.remainingUses} uso(s) restante(s)`;
      return `${code}: <b>${coupon.discount}%</b> · ${scope} · ${uses}`;
    }).join('<br>');
    return terminalLine(command, list || 'Nenhum cupom cadastrado.', 'list');
  }
  if (/^\/promocoes$/i.test(command)) {
    const list = products.filter(product => activePromotion(product)).map(product => `${product.type} ${product.name}: <b>${promotions[product.id].discount}%</b>`).join('<br>');
    return terminalLine(command, list || 'Nenhuma promoção ativa.', 'list');
  }
  if (/^\/vendas$/i.test(command)) {
    const list = sales.slice(0, 10).map(sale => `${sale.date} · ${sale.product} · <b>${money(sale.total)}</b>`).join('<br>');
    return terminalLine(command, list || 'Nenhuma venda simulada.', 'list');
  }
  if (/^\/esgotados$/i.test(command)) {
    const list = products.filter(product => (stock[product.id] ?? 0) <= 0).map(product => `${product.type} ${product.name}`).join('<br>');
    return terminalLine(command, list || 'Nenhum produto esgotado.', 'list');
  }
  if (/^\/resetar$/i.test(command)) {
    stock = { ...defaultStock };
    coupons = {}; promotions = {}; sales = []; appliedCoupon = null;
    saveData('parana-rp-coupons', coupons); saveData('parana-rp-promotions', promotions); saveData('parana-rp-sales', sales);
    renderCouponShowcase();
    renderPromotionShowcase();
    refreshStockUI();
    renderSales();
    return terminalLine(command, 'Estoque restaurado para os valores de demonstração.');
  }
  if (/^\/ajuda$/i.test(command)) return reply('<b>ESTOQUE</b><br>/estoque definir "Produto" 5<br>/estoque adicionar "Produto" 2<br>/estoque remover "Produto" 1<br>/estoque esgotar "Produto"<br>/estoque listar<br>/estoque esgotados<br><br><b>CUPONS</b><br>/cupom criar CODIGO 10 global<br>/cupom criar CODIGO 10 global usos 20<br>/cupom criar CODIGO 20 produto "VIP Platina"<br>/cupom criar CODIGO 20 produto "VIP Platina" usos 10<br>/cupom criar CODIGO 10 categoria carros<br>/cupom criar CODIGO 10 categoria carros usos 15<br>/cupom remover CODIGO<br>/cupom listar<br><br><b>PROMOÇÕES</b><br>/promocao criar "Produto" 20 60<br>/promocao remover "Produto"<br>/promocao listar<br><br><b>OUTROS</b><br>/vendas listar<br>/sistema resetar', 'list');
  terminalLine(command, 'Comando inválido. Digite /ajuda.', 'error');
}
