/**
 * ============================================================
 *  LA FORNO — PIZZARIA TEMPLATE
 *  Main JavaScript — Comportamentos, animações e interações
 * ============================================================
 */

'use strict';

// ── Aguardar CONFIG estar disponível ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const C = window.PIZZERIA_CONFIG;
  if (!C) {
    console.error('config.js não encontrado!');
    return;
  }

  // ── Inicializar todos os módulos ────────────────────────────
  initNavbar(C);
  applyConfig(C);       // primeiro: aplica textos e configurações
  renderMenu(C);
  renderTestimonials(C);
  renderFAQ(C);
  renderContactInfo(C);
  renderFooter(C);
  initWhatsAppFloat(C);
  initAllWhatsAppLinks(C); // aplica links WhatsApp em toda a página
  initScrollAnimations();
  initGalleryLightbox();
  initActiveNavLink();
});

/* ═══════════════════════════════════════════════════════════
   APLICAR CONFIG — substitui textos dinâmicos
   ═══════════════════════════════════════════════════════════ */
function applyConfig(C) {
  // Nome da pizzaria
  document.querySelectorAll('[data-config="name"]').forEach(el => {
    el.textContent = C.pizzeria.name;
  });
  document.querySelectorAll('[data-config="tagline"]').forEach(el => {
    el.textContent = C.pizzeria.tagline;
  });
  document.querySelectorAll('[data-config="slogan"]').forEach(el => {
    el.textContent = C.pizzeria.slogan;
  });
  document.querySelectorAll('[data-config="phone"]').forEach(el => {
    el.textContent = C.pizzeria.phone;
    if (el.tagName === 'A') el.href = `tel:${C.pizzeria.phone.replace(/\D/g, '')}`;
  });
  document.querySelectorAll('[data-config="email"]').forEach(el => {
    el.textContent = C.pizzeria.email;
    if (el.tagName === 'A') el.href = `mailto:${C.pizzeria.email}`;
  });
  document.querySelectorAll('[data-config="address"]').forEach(el => {
    el.innerHTML = `${C.pizzeria.address.street}, ${C.pizzeria.address.neighborhood}<br>${C.pizzeria.address.city} — ${C.pizzeria.address.state}, ${C.pizzeria.address.zip}`;
  });
  document.querySelectorAll('[data-config="founded"]').forEach(el => {
    el.textContent = C.pizzeria.founded;
  });
  document.querySelectorAll('[data-config="year"]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Hero texts
  const heroTitle = document.querySelector('[data-config="hero-title"]');
  if (heroTitle) heroTitle.innerHTML = C.texts.hero.headline;

  const heroSub = document.querySelector('[data-config="hero-subtitle"]');
  if (heroSub) heroSub.textContent = C.texts.hero.subheadline;

  // About texts
  const aboutTexts = document.querySelectorAll('[data-config="about-text"]');
  C.texts.about.body.forEach((text, i) => {
    if (aboutTexts[i]) aboutTexts[i].textContent = text;
  });

  // Promo
  const promoTitle = document.querySelector('[data-config="promo-title"]');
  if (promoTitle) promoTitle.textContent = C.promo.title;

  const promoDesc = document.querySelector('[data-config="promo-desc"]');
  if (promoDesc) promoDesc.textContent = C.promo.description;

  const promoOrig = document.querySelector('[data-config="promo-original"]');
  if (promoOrig) promoOrig.textContent = C.promo.originalPrice;

  const promoCurr = document.querySelector('[data-config="promo-current"]');
  if (promoCurr) promoCurr.textContent = C.promo.promoPrice;

  // Stats
  const statsEls = document.querySelectorAll('[data-stat]');
  C.texts.stats.forEach(stat => {
    statsEls.forEach(el => {
      if (el.dataset.stat === 'number') {/* handled in HTML */}
    });
  });

  // Instagram link
  const igLinks = document.querySelectorAll('[data-config="instagram"]');
  igLinks.forEach(el => { el.href = C.social.instagram; });

  const fbLinks = document.querySelectorAll('[data-config="facebook"]');
  fbLinks.forEach(el => { el.href = C.social.facebook; });

  // Render features
  renderFeatures(C);
  renderHowItWorks(C);
  renderStats(C);
  renderHours(C);
  renderPromo(C);
}

/* ═══════════════════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════════════════ */
function initNavbar(C) {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('nav-overlay');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.navbar__mobile-link');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // Open/close mobile menu
  function openMobile() {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobile() {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMobile() : openMobile();
  });

  overlay.addEventListener('click', closeMobile);
  mobileClose.addEventListener('click', closeMobile);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobile));

  // Keyboard close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobile();
  });
}

/* ═══════════════════════════════════════════════════════════
   ATIVO: LINK DE NAVEGAÇÃO
   ═══════════════════════════════════════════════════════════ */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(section => observer.observe(section));
}

/* ═══════════════════════════════════════════════════════════
   WHATSAPP — link builder
   ═══════════════════════════════════════════════════════════ */
function buildWhatsAppLink(number, message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

function initWhatsAppFloat(C) {
  const btn = document.getElementById('whatsapp-float-btn');
  if (btn) {
    const link = buildWhatsAppLink(C.whatsapp.number, C.whatsapp.defaultMessage);
    btn.href = link;
  }
}

/* ═══════════════════════════════════════════════════════════
   RENDER FEATURES
   ═══════════════════════════════════════════════════════════ */
function renderFeatures(C) {
  const container = document.getElementById('features-grid');
  if (!container) return;

  container.innerHTML = C.texts.features.map((f, i) => `
    <div class="feature-card animate-on-scroll" data-delay="${i + 1}" role="article">
      <div class="feature-card__icon" aria-hidden="true">${f.icon}</div>
      <h3 class="feature-card__title">${f.title}</h3>
      <p class="feature-card__desc">${f.description}</p>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   RENDER HOW IT WORKS
   ═══════════════════════════════════════════════════════════ */
function renderHowItWorks(C) {
  const container = document.getElementById('how-it-works-grid');
  if (!container) return;

  container.innerHTML = C.texts.howItWorks.map((step, i) => `
    <div class="step-card animate-on-scroll" data-delay="${i + 1}" role="article">
      <div class="step-card__number-wrap">
        <div class="step-card__icon-wrap" aria-hidden="true">
          <span>${step.icon}</span>
        </div>
        <span class="step-card__number">${step.step}</span>
      </div>
      <h3 class="step-card__title">${step.title}</h3>
      <p class="step-card__desc">${step.description}</p>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   RENDER STATS
   ═══════════════════════════════════════════════════════════ */
function renderStats(C) {
  const container = document.getElementById('about-stats');
  if (!container) return;

  container.innerHTML = C.texts.stats.map(stat => `
    <div class="about__stat animate-on-scroll">
      <span class="about__stat-number">${stat.number}</span>
      <span class="about__stat-label">${stat.label}</span>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   RENDER HOURS
   ═══════════════════════════════════════════════════════════ */
function renderHours(C) {
  // Contact hours
  const contactHours = document.getElementById('contact-hours-list');
  if (contactHours) {
    contactHours.innerHTML = C.pizzeria.hours.map(h => `
      <div class="contact__hours-row">
        <span class="contact__hours-day">${h.day}</span>
        <span class="contact__hours-time">${h.time}</span>
      </div>
    `).join('');
  }

  // Footer hours
  const footerHours = document.getElementById('footer-hours-list');
  if (footerHours) {
    footerHours.innerHTML = C.pizzeria.hours.map(h => `
      <div class="footer__hours-item">
        <span class="footer__hours-day">${h.day}</span>
        <span class="footer__hours-time">${h.time}</span>
      </div>
    `).join('');
  }
}

/* ═══════════════════════════════════════════════════════════
   RENDER PROMO
   ═══════════════════════════════════════════════════════════ */
function renderPromo(C) {
  const promoBtn = document.getElementById('promo-btn');
  if (promoBtn) {
    const link = buildWhatsAppLink(C.whatsapp.number, C.promo.whatsappMessage);
    promoBtn.href = link;
  }

  const savings = document.getElementById('promo-savings');
  if (savings && C.promo.promoPrice && C.promo.originalPrice) {
    const orig = parseFloat(C.promo.originalPrice.replace(/[^\d,]/g, '').replace(',', '.'));
    const curr = parseFloat(C.promo.promoPrice.replace(/[^\d,]/g, '').replace(',', '.'));
    if (!isNaN(orig) && !isNaN(curr)) {
      const saved = (orig - curr).toFixed(2).replace('.', ',');
      savings.textContent = `Economia de R$ ${saved}`;
    }
  }
}

/* ═══════════════════════════════════════════════════════════
   RENDER MENU
   ═══════════════════════════════════════════════════════════ */
function renderMenu(C) {
  const tabsContainer = document.getElementById('menu-tabs');
  const gridContainer = document.getElementById('menu-grid');
  if (!tabsContainer || !gridContainer) return;

  let currentCategory = C.menu.categories[0].id;

  // Render tabs
  tabsContainer.innerHTML = C.menu.categories.map((cat, i) => `
    <button
      class="menu__tab${i === 0 ? ' active' : ''}"
      data-category="${cat.id}"
      aria-pressed="${i === 0 ? 'true' : 'false'}"
      role="tab"
      aria-controls="menu-grid"
    >
      ${cat.label}
    </button>
  `).join('');

  function renderItems(categoryId) {
    const items = C.menu.items.filter(item => item.category === categoryId);
    gridContainer.innerHTML = items.map(item => renderProductCard(item, C)).join('');

    // Animate items
    const cards = gridContainer.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
      card.style.animationDelay = `${i * 0.08}s`;
      card.classList.add('card-appear');
      requestAnimationFrame(() => {
        card.classList.add('animated');
      });
    });

    // Attach order buttons
    gridContainer.querySelectorAll('.btn[data-item-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = C.menu.items.find(i => i.id == btn.dataset.itemId);
        if (item) {
          const msg = `Olá! Gostaria de pedir uma ${item.name}. 🍕`;
          const link = buildWhatsAppLink(C.whatsapp.number, msg);
          window.open(link, '_blank');
        }
      });
    });
  }

  // Tab clicks
  tabsContainer.addEventListener('click', (e) => {
    const tab = e.target.closest('.menu__tab');
    if (!tab) return;

    tabsContainer.querySelectorAll('.menu__tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-pressed', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-pressed', 'true');

    currentCategory = tab.dataset.category;

    // Fade out / in
    gridContainer.style.opacity = '0';
    gridContainer.style.transform = 'translateY(10px)';
    setTimeout(() => {
      renderItems(currentCategory);
      gridContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      gridContainer.style.opacity = '1';
      gridContainer.style.transform = 'translateY(0)';
    }, 200);
  });

  // Initial render
  gridContainer.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  renderItems(currentCategory);
}

function renderProductCard(item, C) {
  const firstSize = Object.entries(item.sizes)[0];
  const allSizes = Object.entries(item.sizes);
  const mainPrice = firstSize[1];

  const sizesHtml = allSizes.length > 1
    ? allSizes.map(([label, price]) => `
        <div class="product-card__price-row">
          <span class="product-card__size-label">${capitalizeFirst(label)}</span>
          <span class="product-card__price">${price}</span>
        </div>
      `).join('')
    : `<div class="product-card__price-row">
         <span class="product-card__price">${mainPrice}</span>
       </div>`;

  const tagHtml = item.tag ? `<span class="badge badge--gold product-card__tag">${item.tag}</span>` : '';
  const veggieHtml = item.vegetarian ? `<span class="product-card__veggie">🌱 Vegetariano</span>` : '';

  const ingredientsHtml = item.ingredients.length > 0
    ? `<div class="product-card__ingredients">
        ${item.ingredients.map(ing => `<span class="product-card__ingredient">${ing}</span>`).join('')}
      </div>`
    : '';

  return `
    <article class="product-card" aria-label="${item.name}">
      <div class="product-card__image-wrap">
        <img
          src="${item.image}"
          alt="Pizza ${item.name}"
          class="product-card__image"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop&auto=format'"
        >
        ${tagHtml}
        ${veggieHtml}
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${item.name}</h3>
        <p class="product-card__desc">${item.description}</p>
        ${ingredientsHtml}
        <div class="product-card__footer">
          <div class="product-card__sizes">${sizesHtml}</div>
          <button class="btn btn--primary btn--sm product-card__order-btn" data-item-id="${item.id}" aria-label="Pedir ${item.name}">
            🛒 Pedir
          </button>
        </div>
      </div>
    </article>
  `;
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* ═══════════════════════════════════════════════════════════
   RENDER TESTIMONIALS
   ═══════════════════════════════════════════════════════════ */
function renderTestimonials(C) {
  const container = document.getElementById('testimonials-grid');
  if (!container) return;

  container.innerHTML = C.testimonials.map((t, i) => `
    <article class="testimonial-card animate-on-scroll" data-delay="${(i % 3) + 1}" aria-label="Depoimento de ${t.name}">
      <div class="testimonial-card__header">
        <div class="testimonial-card__avatar" aria-hidden="true">${t.avatar}</div>
        <div>
          <div class="testimonial-card__name">${t.name}</div>
          <div class="testimonial-card__city">${t.city}</div>
        </div>
      </div>
      <div class="testimonial-card__stars stars" aria-label="${t.stars} estrelas">
        ${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}
      </div>
      <p class="testimonial-card__text">"${t.text}"</p>
    </article>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════
   RENDER FAQ
   ═══════════════════════════════════════════════════════════ */
function renderFAQ(C) {
  const container = document.getElementById('faq-list');
  if (!container) return;

  container.innerHTML = C.faq.map((item, i) => `
    <div class="faq__item" role="listitem">
      <button
        class="faq__question"
        aria-expanded="false"
        aria-controls="faq-answer-${i}"
        id="faq-question-${i}"
      >
        <span class="faq__question-text">${item.question}</span>
        <span class="faq__icon" aria-hidden="true">+</span>
      </button>
      <div
        class="faq__answer"
        id="faq-answer-${i}"
        role="region"
        aria-labelledby="faq-question-${i}"
      >
        <p class="faq__answer-inner">${item.answer}</p>
      </div>
    </div>
  `).join('');

  // Accordion behavior
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.faq__question');
    if (!btn) return;

    const item = btn.closest('.faq__item');
    const isOpen = item.classList.contains('open');

    // Close all
    container.querySelectorAll('.faq__item.open').forEach(openItem => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
    });

    // Open clicked (if it was closed)
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   RENDER CONTACT INFO
   ═══════════════════════════════════════════════════════════ */
function renderContactInfo(C) {
  // WhatsApp link in contact
  const waLinks = document.querySelectorAll('[data-whatsapp-link]');
  waLinks.forEach(el => {
    const msg = el.dataset.whatsappLink || C.whatsapp.defaultMessage;
    el.href = buildWhatsAppLink(C.whatsapp.number, msg);
    if (el.dataset.target === 'blank') el.target = '_blank';
  });

  // WhatsApp display number
  document.querySelectorAll('[data-config="whatsapp-display"]').forEach(el => {
    el.textContent = C.pizzeria.phone;
  });
}

/* ═══════════════════════════════════════════════════════════
   RENDER FOOTER
   ═══════════════════════════════════════════════════════════ */
function renderFooter(C) {
  // Rendered in HTML, just fill dynamic parts
  // Footer WhatsApp
  const footerWaBtn = document.getElementById('footer-wa-btn');
  if (footerWaBtn) {
    footerWaBtn.href = buildWhatsAppLink(C.whatsapp.number, C.whatsapp.defaultMessage);
  }
}

/* ═══════════════════════════════════════════════════════════
   GALLERY LIGHTBOX
   ═══════════════════════════════════════════════════════════ */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');

  if (!lightbox) return;

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      lightboxImg.src = '';
    }, 300);
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery__item-image');
      if (img) openLightbox(img.src, img.alt);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const img = item.querySelector('.gallery__item-image');
        if (img) openLightbox(img.src, img.alt);
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   SCROLL ANIMATIONS
   ═══════════════════════════════════════════════════════════ */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));

  // Re-observe dynamically added elements
  const mutationObs = new MutationObserver(() => {
    document.querySelectorAll('.animate-on-scroll:not(.animated)').forEach(el => {
      observer.observe(el);
    });
  });

  mutationObs.observe(document.body, { childList: true, subtree: true });
}

/* ═══════════════════════════════════════════════════════════
   SMOOTH SCROLL para links internos
   ═══════════════════════════════════════════════════════════ */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  const targetId = link.getAttribute('href').slice(1);
  if (!targetId) return;

  const target = document.getElementById(targetId);
  if (!target) return;

  e.preventDefault();

  const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;

  window.scrollTo({ top: targetTop, behavior: 'smooth' });
});

/* ═══════════════════════════════════════════════════════════
   LAZY LOADING — fallback para navegadores antigos
   ═══════════════════════════════════════════════════════════ */
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
        }
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  lazyImages.forEach(img => imgObserver.observe(img));
}

/* ═══════════════════════════════════════════════════════════
   UTILITÁRIOS
   ═══════════════════════════════════════════════════════════ */
// Detectar se é mobile
function isMobile() {
  return window.innerWidth <= 640;
}

// Debounce
function debounce(fn, delay = 100) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Ajustar grid do menu em resize
window.addEventListener('resize', debounce(() => {
  // Re-avaliar layout se necessário
}, 200), { passive: true });

/* ═══════════════════════════════════════════════════════════
   INICIALIZAR TODOS OS LINKS DE WHATSAPP
   ═══════════════════════════════════════════════════════════ */
function initAllWhatsAppLinks(C) {
  // Todos os elementos com data-whatsapp-link (exceto os botões de produto, já tratados)
  document.querySelectorAll('[data-whatsapp-link]').forEach(el => {
    const msg = el.dataset.whatsappLink || C.whatsapp.defaultMessage;
    const link = buildWhatsAppLink(C.whatsapp.number, msg);

    if (el.tagName === 'A') {
      el.href = link;
      if (!el.hasAttribute('target')) {
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      }
    } else {
      el.addEventListener('click', () => window.open(link, '_blank'));
    }
  });

  // Navbar WhatsApp
  const navbarWa = document.getElementById('navbar-wa-btn');
  if (navbarWa) {
    navbarWa.href = buildWhatsAppLink(C.whatsapp.number, C.whatsapp.defaultMessage);
  }

  // Mobile WhatsApp
  const mobileWa = document.getElementById('mobile-wa-btn');
  if (mobileWa) {
    mobileWa.href = buildWhatsAppLink(C.whatsapp.number, C.whatsapp.defaultMessage);
  }
}

