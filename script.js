const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const linksMap = window.PORTFOLIO_LINKS || {};

document.querySelectorAll('[data-link]').forEach((link) => {
  const url = linksMap[link.dataset.link];
  if (url && /^https?:\/\//i.test(url)) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
  } else {
    link.href = '#contact';
    link.classList.add('link-pending');
    link.title = 'Project URL will be added';
  }
});

// Mobile navigation toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

if (toggle && nav) {
  const closeNav = () => {
    nav.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('nav-open')) {
      closeNav();
    }
  });
}

// Website project segmented filter
const workButtons = document.querySelectorAll('[data-work-filter]');
const workCards = document.querySelectorAll('#work-grid .project-card');

workButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.workFilter;

    workButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    workCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
      if (card.dataset.projectId === 'shivshakti') {
        card.classList.toggle('project-featured', filter === 'all');
      }
    });
  });
});

// Marketing reports segmented filter
const reportButtons = document.querySelectorAll('[data-report-filter]');
const reportCards = document.querySelectorAll('#reports-grid .report-card');

reportButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.reportFilter;

    reportButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    reportCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.reportCategory === filter;
      card.hidden = !matches;
    });
  });
});

// Project Quick Look modal
const PROJECT_DETAILS = {
  shivshakti: {
    title: 'Shivshakti Furniture',
    meta: 'Custom Furniture · Business Website · Two Prototypes',
    description: 'Two distinct website directions exploring material warmth, clean furniture discovery, and clear showroom inquiry pathways for a custom furniture brand.',
    image: '/src/assets/images/project_shivshakti_furniture_1798014091797.jpg',
    alt: 'Minimalist walnut dining table and curved armchair representing Shivshakti Furniture',
    links: [
      { label: 'Prototype 01', key: 'shivshakti1' },
      { label: 'Prototype 02', key: 'shivshakti2' }
    ]
  },
  hrm: {
    title: 'HRM School',
    meta: 'Quest Center · Course Landing Page',
    description: 'Focused course landing page structured to clarify program highlights, curriculum value, and prospective student inquiry actions.',
    image: '/src/assets/images/project_hrm_school_1798014094019.jpg',
    alt: 'Minimalist executive learning desk representing HRM School',
    links: [{ label: 'View website', key: 'hrm' }]
  },
  beauty: {
    title: 'Beauty Parlour',
    meta: 'Beauty & Wellness · Business Website',
    description: 'A calm, modern service website showcasing makeup and beauty offerings with clean hierarchy and straightforward booking discovery.',
    image: '/src/assets/images/project_beauty_parlour_1798014093528.jpg',
    alt: 'Minimalist skincare glass dropper bottles on pale stone representing Beauty Parlour',
    links: [{ label: 'View website', key: 'beautyWebsite' }]
  },
  sneakerwala: {
    title: 'Sneakerwala',
    meta: 'Footwear · E-commerce Store',
    description: 'Streamlined online footwear concept built around crisp visual merchandising, straightforward navigation, and effortless product browsing.',
    image: '/src/assets/images/project_sneakerwala_1798014093321.jpg',
    alt: 'Minimalist monochrome leather sneaker on concrete block representing Sneakerwala',
    links: [{ label: 'View website', key: 'sneakerwala' }]
  },
  skyline: {
    title: 'Skyline City',
    meta: 'Real Estate · Two Prototypes',
    description: 'Dual real estate website prototypes balancing architectural imagery with clear residential overview details and inquiry prompts.',
    image: '/src/assets/images/project_skyline_city_1798014094862.jpg',
    alt: 'Contemporary minimalist residential architecture representing Skyline City',
    links: [
      { label: 'Prototype 01', key: 'skyline1' },
      { label: 'Prototype 02', key: 'skyline2' }
    ]
  }
};

const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalMeta = document.getElementById('modal-meta');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const modalLinks = document.getElementById('modal-links');
let lastFocused = null;

const closeModal = () => {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
};

const openModal = (projectId) => {
  const details = PROJECT_DETAILS[projectId];
  if (!modal || !details) return;

  lastFocused = document.activeElement;
  modalImage.src = details.image;
  modalImage.alt = details.alt;
  modalMeta.textContent = details.meta;
  modalTitle.textContent = details.title;
  modalDescription.textContent = details.description;

  modalLinks.replaceChildren();
  details.links.forEach((item) => {
    const anchor = document.createElement('a');
    anchor.className = 'text-link';
    const url = linksMap[item.key];
    if (url && /^https?:\/\//i.test(url)) {
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    } else {
      anchor.href = '#contact';
    }
    anchor.textContent = `${item.label} `;
    const chevron = document.createElement('span');
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '›';
    anchor.appendChild(chevron);
    modalLinks.appendChild(anchor);
  });

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
};

document.querySelectorAll('.project-media-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const card = trigger.closest('.project-card');
    if (card && card.dataset.projectId) {
      openModal(card.dataset.projectId);
    }
  });
});

if (modal && modalClose) {
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });
}

// Copy email action with immediate feedback
const copyBtn = document.getElementById('copy-email');
if (copyBtn) {
  let resetTimer = null;
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email || 'ranjitdarade903@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Email copied';
    } catch {
      copyBtn.textContent = email;
    }
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyBtn.textContent = 'Copy email';
    }, 2200);
  });
}
