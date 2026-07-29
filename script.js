// Dados dos carros do estoque — usado por index.html, estoque.html e oferta.html
const CARS = [
  {
    id: 0,
    badge: 'Volkswagen',
    title: 'Golf GTI 2019',
    price: 'R$ 98.900',
    meta: ['2019', '62.000 km', 'Automático', 'Gasolina'],
    desc: 'Único dono, revisões feitas na concessionária, bancos de couro e rodas originais de fábrica.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Volkswagen%20Golf%20GTI%20(ABA-AUCHH)%20front.jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Volkswagen%20Golf%20GTI%20(ABA-AUCHH)%20rear.jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Volkswagen%20Golf%20GTI%20(ABA-AUCHH)%20interior.jpg?width=1200'
    ],
    wa: 'https://wa.me/5519989372469?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20Golf%20GTI%202019%20que%20vi%20no%20site.'
  },
  {
    id: 1,
    badge: 'Chevrolet',
    title: 'Onix Plus 2021',
    price: 'R$ 68.500',
    meta: ['2021', '34.000 km', 'Manual', 'Flex'],
    desc: 'Completo, ar-condicionado, central multimídia com Android Auto e Apple CarPlay.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/2022%20Chevrolet%20Onix%20Plus%201.0%20Premier%20(front).jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2022%20Chevrolet%20Onix%20Plus%201.0%20Premier%20(rear).jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2022%20Chevrolet%20Onix%20Plus%201.0%20Premier%20(side).jpg?width=1200'
    ],
    wa: 'https://wa.me/5519989372469?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20Onix%20Plus%202021%20que%20vi%20no%20site.'
  },
  {
    id: 2,
    badge: 'Toyota',
    title: 'Corolla XEi 2018',
    price: 'R$ 89.900',
    meta: ['2018', '78.000 km', 'Automático', 'Flex'],
    desc: 'Motor 2.0, câmbio automático CVT, revisões em dia com nota fiscal de todas as trocas.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/2018%20Toyota%20Corolla%20Altis%20(E170)%201.8%20V%20(front)%2C%20East%20Surabaya.jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2018%20Toyota%20Corolla%20Altis%20(E170)%201.8%20V%20(rear)%2C%20East%20Surabaya.jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Toyota%20Corolla%20Altis%20ESport%20%272016%20side.jpg?width=1200'
    ],
    wa: 'https://wa.me/5519989372469?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20Corolla%20XEi%202018%20que%20vi%20no%20site.'
  },
  {
    id: 3,
    badge: 'Honda',
    title: 'HR-V EX 2020',
    price: 'R$ 112.900',
    meta: ['2020', '41.000 km', 'Automático', 'Flex'],
    desc: 'SUV completo, teto solar, sensor de estacionamento dianteiro e traseiro.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/2020%20Honda%20HR-V%20EX%201.8L%20AWD%2C%201.4.20.jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2022%20Honda%20HR-V%201.8%20EX%20(Brazil).jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2019%20Honda%20HR-V%20Sport%20Turbo%20facelift%201.5%20Interior.jpg?width=1200'
    ],
    wa: 'https://wa.me/5519989372469?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20HR-V%20EX%202020%20que%20vi%20no%20site.'
  },
  {
    id: 4,
    badge: 'Hyundai',
    title: 'HB20 Comfort 2022',
    price: 'R$ 74.900',
    meta: ['2022', '18.000 km', 'Manual', 'Flex'],
    desc: 'Baixa quilometragem, ainda dentro da garantia de fábrica, primeiro dono.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/2023%20Hyundai%20HB20%201.0%20T-GDi%20Platinum%20Plus%20(Brazil)%20front%20view.png?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2023%20Hyundai%20HB20%201.0%20T-GDi%20Platinum%20Plus%20(Brazil)%20rear%20view.png?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/2023%20Hyundai%20HB20%201.0%20T-GDi%20Platinum%20Plus%20(Brazil)%20interior%2001.png?width=1200'
    ],
    wa: 'https://wa.me/5519989372469?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20HB20%20Comfort%202022%20que%20vi%20no%20site.'
  },
  {
    id: 5,
    badge: 'Jeep',
    title: 'Renegade Sport 2019',
    price: 'R$ 96.500',
    meta: ['2019', '55.000 km', 'Manual', 'Flex'],
    desc: '4x2, central multimídia com câmera de ré, pneus trocados há menos de 6 meses.',
    images: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jeep%20Renegade%201.8%20Sport%202018%20(43134425314).jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jeep%20Renegade%201.8%20Sport%202017%20(27736182807).jpg?width=1200',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Jeep%20Renegade%20-%20wn%C4%99trze%20(MSP16).jpg?width=1200'
    ],
    wa: 'https://wa.me/5519989372469?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20Renegade%20Sport%202019%20que%20vi%20no%20site.'
  }
];

// ============ ÍCONES INLINE REUTILIZADOS ============
const ICON_CAMERA = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg>';
const ICON_CHEVRON_LEFT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
const ICON_CHEVRON_RIGHT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';
const ICON_MOON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>';
const ICON_SUN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

// ============ MODO ESCURO ============
(function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeToggleIcon');
  const label = document.getElementById('themeToggleLabel');
  if (!toggle) return;

  function getStored() {
    try { return localStorage.getItem('rosaveiculos-tema'); } catch (e) { return null; }
  }
  function store(value) {
    try { localStorage.setItem('rosaveiculos-tema', value); } catch (e) { /* modo privado ou bloqueado, ignora */ }
  }

  function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo escuro');
    if (icon) icon.innerHTML = isDark ? ICON_SUN : ICON_MOON;
    if (label) label.textContent = isDark ? 'Modo claro' : 'Modo escuro';
  }

  const stored = getStored();
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(stored ? stored === 'dark' : systemPrefersDark);

  toggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    applyTheme(isDark);
    store(isDark ? 'dark' : 'light');
  });
})();

// ============ NAVEGAÇÃO ENTRE "PÁGINAS" (views) DENTRO DO MESMO ARQUIVO ============
function showView(name) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById('view-' + name);
  if (target) target.classList.add('active');
  window.scrollTo(0, 0);
  updateHeaderState();
}

function updateHeaderState() {
  const header = document.getElementById('siteHeader');
  const home = document.getElementById('view-home');
  if (!header || !home) return;
  const isHome = home.classList.contains('active');
  if (isHome && window.scrollY <= 40) header.classList.add('is-transparent');
  else header.classList.remove('is-transparent');
}
window.addEventListener('scroll', updateHeaderState, { passive: true });

// Links que trocam de "página" (ex.: Estoque, Solicitar oferta -> voltar)
document.querySelectorAll('[data-view]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    showView(el.dataset.view);
  });
});

// Links que levam a uma seção dentro da página inicial (Diferenciais, Localização, Vender, Cadastro)
document.querySelectorAll('[data-home-anchor]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const id = el.getAttribute('href').slice(1);
    const home = document.getElementById('view-home');
    const wasHome = home.classList.contains('active');
    if (!wasHome) showView('home');
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: wasHome ? 'smooth' : 'auto', block: 'start' });
    });
  });
});

updateHeaderState();

// ============ MENU MOBILE ============
(function initMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (!navToggle || !mainNav) return;

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ============ RENDERIZAÇÃO DOS CARDS DE CARRO ============
function renderCarCard(car) {
  const metaHtml = car.meta.map((m) => `<span>${m}</span>`).join('');
  return `
    <article class="car-card" data-car-id="${car.id}" tabindex="0" role="button" aria-haspopup="dialog">
      <div class="car-media">
        <span class="car-badge">${car.badge}</span>
        <span class="car-photos-badge">${ICON_CAMERA} ${car.images.length}</span>
        <img src="${car.images[0]}" alt="${car.badge} ${car.title}" loading="lazy">
      </div>
      <div class="car-body">
        <h3 class="car-title">${car.title}</h3>
        <div class="price-block">
          <span class="price-label">A partir de</span>
          <span class="car-price">${car.price}</span>
        </div>
        <div class="car-meta">${metaHtml}</div>
        <p class="car-desc">${car.desc}</p>
        <button type="button" class="btn btn-outline btn-block car-info-btn">Ver informações</button>
      </div>
    </article>
  `;
}

function mountCarGrid(containerId, carsSubset) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = carsSubset.map(renderCarCard).join('');

  el.addEventListener('click', (e) => {
    const card = e.target.closest('.car-card');
    if (!card) return;
    openCarModal(Number(card.dataset.carId));
  });

  el.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.car-card');
    if (!card) return;
    e.preventDefault();
    openCarModal(Number(card.dataset.carId));
  });
}

// ============ MODAL DE DETALHES + SLIDESHOW ============
let modalImages = [];
let modalSlideIndex = 0;
let modalSlideTimer = null;
let modalLastFocusedEl = null;
let currentModalCarId = null;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderModalSlides() {
  const track = document.getElementById('modalSlides');
  if (!track) return;

  const slidesHtml = modalImages
    .map((src, i) => `<img class="modal-slide${i === 0 ? ' active' : ''}" src="${src}" alt="">`)
    .join('');

  const dotsHtml = modalImages.length > 1
    ? `<div class="modal-dots">${modalImages.map((_, i) => `<button type="button" class="modal-dot${i === 0 ? ' active' : ''}" data-slide="${i}" aria-label="Foto ${i + 1}"></button>`).join('')}</div>`
    : '';

  const arrowsHtml = modalImages.length > 1
    ? `<button type="button" class="modal-arrow modal-arrow-prev" id="modalPrev" aria-label="Foto anterior">${ICON_CHEVRON_LEFT}</button>
       <button type="button" class="modal-arrow modal-arrow-next" id="modalNext" aria-label="Próxima foto">${ICON_CHEVRON_RIGHT}</button>`
    : '';

  track.innerHTML = slidesHtml + arrowsHtml + dotsHtml;

  const prevBtn = document.getElementById('modalPrev');
  const nextBtn = document.getElementById('modalNext');
  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(modalSlideIndex - 1, true));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(modalSlideIndex + 1, true));

  track.querySelectorAll('.modal-dot').forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide), true));
  });
}

function goToSlide(index, manual) {
  if (!modalImages.length) return;
  modalSlideIndex = (index + modalImages.length) % modalImages.length;

  const track = document.getElementById('modalSlides');
  if (!track) return;
  track.querySelectorAll('.modal-slide').forEach((img, i) => img.classList.toggle('active', i === modalSlideIndex));
  track.querySelectorAll('.modal-dot').forEach((dot, i) => dot.classList.toggle('active', i === modalSlideIndex));

  if (manual) restartAutoplay();
}

function startAutoplay() {
  stopAutoplay();
  if (prefersReducedMotion || modalImages.length <= 1) return;
  modalSlideTimer = setInterval(() => goToSlide(modalSlideIndex + 1, false), 3200);
}
function stopAutoplay() {
  if (modalSlideTimer) clearInterval(modalSlideTimer);
  modalSlideTimer = null;
}
function restartAutoplay() { startAutoplay(); }

function openCarModal(id) {
  const car = CARS[id];
  if (!car) return;

  const carModal = document.getElementById('carModal');
  const modalClose = document.getElementById('modalClose');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalMeta = document.getElementById('modalMeta');
  const modalDesc = document.getElementById('modalDesc');
  const modalWhatsBtn = document.getElementById('modalWhatsBtn');
  if (!carModal) return;

  currentModalCarId = car.id;
  modalLastFocusedEl = document.activeElement;

  modalImages = car.images;
  modalSlideIndex = 0;
  renderModalSlides();
  startAutoplay();

  if (modalBadge) modalBadge.textContent = car.badge;
  if (modalTitle) modalTitle.textContent = car.title;
  if (modalPrice) modalPrice.textContent = car.price;
  if (modalDesc) modalDesc.textContent = car.desc;
  if (modalWhatsBtn) modalWhatsBtn.href = car.wa;

  if (modalMeta) {
    modalMeta.innerHTML = '';
    car.meta.forEach((item) => {
      const span = document.createElement('span');
      span.textContent = item;
      modalMeta.appendChild(span);
    });
  }

  carModal.classList.add('open');
  carModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  if (modalClose) modalClose.focus();
}

function closeCarModal() {
  const carModal = document.getElementById('carModal');
  if (!carModal) return;
  stopAutoplay();
  carModal.classList.remove('open');
  carModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (modalLastFocusedEl) modalLastFocusedEl.focus();
}

(function initModal() {
  const carModal = document.getElementById('carModal');
  const modalClose = document.getElementById('modalClose');
  const modalOfferBtn = document.getElementById('modalOfferBtn');
  if (!carModal) return;

  if (modalClose) modalClose.addEventListener('click', closeCarModal);

  if (modalOfferBtn) {
    modalOfferBtn.addEventListener('click', () => {
      stopAutoplay();
      carModal.classList.remove('open');
      carModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      openOfertaView(currentModalCarId);
    });
  }

  carModal.addEventListener('click', (e) => {
    if (e.target === carModal) closeCarModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && carModal.classList.contains('open')) closeCarModal();
  });
})();

// ============ FORMULÁRIO DE CADASTRO (NEWSLETTER) ============
(function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.classList.add('show');
    form.reset();
  });
})();

// ============ PÁGINA DE OFERTA ============
const ofertaCarroSelect = document.getElementById('ofertaCarroSelect');

function renderOfertaSummary(id) {
  const car = CARS[id] || CARS[0];
  document.getElementById('ofertaCarImg').src = car.images[0];
  document.getElementById('ofertaCarImg').alt = car.badge + ' ' + car.title;
  document.getElementById('ofertaCarBadge').textContent = car.badge;
  document.getElementById('ofertaCarTitle').textContent = car.title;
  document.getElementById('ofertaCarPrice').textContent = car.price;
  document.getElementById('ofertaCarDesc').textContent = car.desc;
  const metaEl = document.getElementById('ofertaCarMeta');
  metaEl.innerHTML = '';
  car.meta.forEach((item) => {
    const span = document.createElement('span');
    span.textContent = item;
    metaEl.appendChild(span);
  });
}

function openOfertaView(carId) {
  const validId = CARS[carId] ? carId : 0;
  if (ofertaCarroSelect) ofertaCarroSelect.value = String(validId);
  renderOfertaSummary(validId);
  showView('oferta');
}

if (ofertaCarroSelect) {
  ofertaCarroSelect.innerHTML = CARS.map((c) => `<option value="${c.id}">${c.badge} — ${c.title}</option>`).join('');
  ofertaCarroSelect.addEventListener('change', () => renderOfertaSummary(Number(ofertaCarroSelect.value)));
  renderOfertaSummary(0);
}

function buildOfertaMessage() {
  const car = CARS[Number(ofertaCarroSelect.value)] || CARS[0];
  const nome = document.getElementById('ofertaNome').value.trim();
  const telefone = document.getElementById('ofertaTelefone').value.trim();
  const email = document.getElementById('ofertaEmail').value.trim();
  const mensagem = document.getElementById('ofertaMensagem').value.trim();

  if (!nome || (!telefone && !email)) return null;

  const linhas = [
    `Nome: ${nome}`,
    `Telefone: ${telefone || '—'}`,
    `E-mail: ${email || '—'}`,
    `Carro: ${car.badge} ${car.title}`,
    `Valor anunciado: ${car.price}`,
    `Oferta / mensagem: ${mensagem || '—'}`
  ];
  return { car, texto: linhas.join('\n') };
}

(function initOfertaButtons() {
  const errorBox = document.getElementById('ofertaError');
  const btnGmail = document.getElementById('btnEnviarGmail');
  const btnWhats = document.getElementById('btnEnviarWhats');

  function showError() { if (errorBox) errorBox.classList.add('show'); }
  function hideError() { if (errorBox) errorBox.classList.remove('show'); }

  if (btnGmail) {
    btnGmail.addEventListener('click', () => {
      const dados = buildOfertaMessage();
      if (!dados) { showError(); return; }
      hideError();
      const assunto = encodeURIComponent(`Proposta de oferta — ${dados.car.badge} ${dados.car.title}`);
      const corpo = encodeURIComponent(dados.texto);
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=contato@rosaveiculos.com.br&su=${assunto}&body=${corpo}`;
      window.open(url, '_blank');
    });
  }

  if (btnWhats) {
    btnWhats.addEventListener('click', () => {
      const dados = buildOfertaMessage();
      if (!dados) { showError(); return; }
      hideError();
      const texto = encodeURIComponent(dados.texto);
      const url = `https://wa.me/5519989372469?text=${texto}`;
      window.open(url, '_blank');
    });
  }
})();

// ============ MONTAGEM INICIAL DOS GRIDS DE CARROS ============
mountCarGrid('estoqueDestaques', CARS.slice(0, 3));
mountCarGrid('estoqueCompleto', CARS);
