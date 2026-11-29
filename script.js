/**
 * KHRUSTALEV PRODUCTION // EDITORIAL CINEMA SCRIPTS
 * Interactions: Portfolio Tabs, Inline Kinescope 4K Players, Chip Selector, Multi-Channel Lead Dispatcher
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initTabs();
  initVideoPlayers();
  initProjectTypeSelector();
  initFormSubmission();
  initMobileNav();
});

/* 1. HEADER SCROLL STATE */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* 2. PORTFOLIO TABS */
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const caseCards = document.querySelectorAll('.case-card');

  if (!tabButtons.length || !caseCards.length) return;

  function filterCategory(filter) {
    tabButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    caseCards.forEach(card => {
      const cardCategory = card.dataset.category;
      if (filter === 'all' || cardCategory === filter) {
        card.classList.remove('hidden');
        card.style.opacity = '0';
        card.style.transform = 'translateY(8px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 20);
      } else {
        card.classList.add('hidden');
      }
    });
  }

  tabButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      filterCategory(button.dataset.filter);
    });
  });

  document.querySelectorAll('[data-switch-tab]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetTab = link.dataset.switchTab;
      if (targetTab) {
        filterCategory(targetTab);
        const portfolioSection = document.getElementById('portfolio');
        if (portfolioSection) {
          portfolioSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

/* 3. VIDEO PLAYERS (KINESCOPE 4K) */
const KINESCOPE_EMBEDS = {
  "1190482799": "https://kinescope.io/embed/68rZff6TqVSFsfMvUNLxaF",
  "1190482836": "https://kinescope.io/embed/hLY6BvPLs93j6DJvPzqdvr",
  "1190482870": "https://kinescope.io/embed/sk58psJUT8dVmZEfb6P93e",
  "1190482932": "https://kinescope.io/embed/524m5NjrD5FmpQdJwGE4FY",
  "1190482143": "https://kinescope.io/embed/5SUxUQEHow3GxxGRnsqEbG",
  "1190486414": "https://kinescope.io/embed/wzztr568kPRfoJWrXGFH4N",
  "1249162291": "https://kinescope.io/embed/nGoA97g9vA28vX6sgXXNmV",
  "1190482600": "https://kinescope.io/embed/fzgwQvHCwNfwwmsxwaTWgq",
  "1190482719": "https://kinescope.io/embed/ooHeBKS5LxMsX8Mc2VBvkk",
  "1173756846": "https://kinescope.io/embed/f5y3ufhJjZp3ypTakmsdmR",
  "syberia":    "https://kinescope.io/embed/os8ned5EGw8NhqTr3m88c7",
  "sber_conf":  "https://kinescope.io/embed/wLx78ZYbaCFTpGaqUYn9Pq"
};

function initVideoPlayers() {
  // Featured Case
  const featuredMedia = document.querySelector('.featured-media[data-vimeo-id]');
  if (featuredMedia) {
    featuredMedia.addEventListener('click', () => {
      const id = featuredMedia.dataset.vimeoId;
      const container = featuredMedia.querySelector('.media-player-container');
      if (container && !featuredMedia.classList.contains('is-playing')) {
        container.innerHTML = `<iframe src="${KINESCOPE_EMBEDS[id] || ('https://kinescope.io/embed/' + id)}?autoplay=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
        featuredMedia.classList.add('is-playing');
      }
    });
  }

  // Portfolio & Reels Cards
  document.querySelectorAll('.case-card-media[data-vimeo-id], .reel-card[data-vimeo-id]').forEach(mediaBox => {
    mediaBox.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = mediaBox.dataset.vimeoId;
      const playerContainer = mediaBox.querySelector('.card-player');
      if (playerContainer) {
        document.querySelectorAll('.card-player iframe').forEach(frame => frame.remove());
        document.querySelectorAll('.case-card-media.is-playing, .reel-card.is-playing').forEach(m => m.classList.remove('is-playing'));

        playerContainer.innerHTML = `<iframe src="${KINESCOPE_EMBEDS[id] || ('https://kinescope.io/embed/' + id)}?autoplay=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;z-index:15;"></iframe>`;
        mediaBox.classList.add('is-playing');
      }
    });
  });

  // External links
  document.querySelectorAll('[data-external-url]').forEach(box => {
    box.addEventListener('click', (e) => {
      e.preventDefault();
      const url = box.dataset.externalUrl;
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

/* 4. CHIPS PROJECT SELECTOR */
let selectedProjectType = 'Фильм о бизнесе / производстве';

function initProjectTypeSelector() {
  const chips = document.querySelectorAll('.type-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      selectedProjectType = chip.dataset.type || chip.textContent.trim();
    });
  });
}

/* 5. FORM SUBMISSION (OFFICE PC + MOBILE SAFE) */
function initFormSubmission() {
  const form = document.getElementById('projectForm');
  const successBox = document.getElementById('formSuccessBox');
  const tgBtn = document.getElementById('successTgBtn');
  const waBtn = document.getElementById('successWaBtn');
  const mailBtn = document.getElementById('successMailBtn');
  const resetBtn = document.getElementById('resetFormBtn');
  const submitBtn = document.getElementById('formSubmitBtn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('formName');
    const contactInput = document.getElementById('formContact');
    const descInput = document.getElementById('formDesc');

    const name = nameInput ? nameInput.value.trim() : '';
    const contact = contactInput ? contactInput.value.trim() : '';
    const desc = descInput ? descInput.value.trim() : '';

    if (!name || !contact) {
      alert('Пожалуйста, укажите имя и телефон, Telegram или почту для связи.');
      if (!name && nameInput) nameInput.focus();
      else if (!contact && contactInput) contactInput.focus();
      return;
    }

    const message =
      `Здравствуйте, Денис! Запрос на 15-минутный разбор с сайта khrustalevprod.ru:\n\n` +
      `- Формат: ${selectedProjectType}\n` +
      `- Имя / компания: ${name}\n` +
      `- Контакт: ${contact}\n` +
      (desc ? `- Задача: ${desc}\n` : '');

    const telegramUrl = `https://t.me/ygscors?text=${encodeURIComponent(message)}`;
    const whatsappUrl = `https://wa.me/79990956954?text=${encodeURIComponent(message)}`;
    const mailtoUrl = `mailto:khrustalev69@gmail.com?subject=${encodeURIComponent('Заявка с сайта: ' + name)}&body=${encodeURIComponent(message)}`;

    if (tgBtn) tgBtn.href = telegramUrl;
    if (waBtn) waBtn.href = whatsappUrl;
    if (mailBtn) mailBtn.href = mailtoUrl;

    if (submitBtn) submitBtn.disabled = true;

    // Non-blocking background delivery to producer email so zero office-PC leads are lost
    fetch('https://formsubmit.co/ajax/khrustalev69@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        _subject: `Новая заявка khrustalevprod.ru: ${name}`,
        Формат: selectedProjectType,
        Компания_Имя: name,
        Контакт: contact,
        Задача: desc || 'Без комментария'
      })
    }).catch(() => {}).finally(() => {
      if (submitBtn) submitBtn.disabled = false;
    });

    // Show instant multi-channel confirmation card on page
    form.hidden = true;
    if (successBox) {
      successBox.hidden = false;
    }

    // Also open Telegram on devices where it is installed
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.open(telegramUrl, '_blank');
    }
  });

  if (resetBtn && successBox) {
    resetBtn.addEventListener('click', () => {
      successBox.hidden = true;
      form.hidden = false;
    });
  }
}

/* 6. MOBILE NAV */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const drawer = document.getElementById('mobileDrawer');
  const body = document.body;
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta');

  if (!toggleBtn || !drawer) return;

  function openMenu() {
    body.classList.add('mobile-nav-open');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    body.classList.remove('mobile-nav-open');
    body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (body.classList.contains('mobile-nav-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      closeMenu();
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          setTimeout(() => {
            target.scrollIntoView({ behavior: 'smooth' });
          }, 120);
        }
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('mobile-nav-open')) {
      closeMenu();
    }
  });
}
