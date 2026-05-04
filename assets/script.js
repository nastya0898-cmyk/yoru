const header = document.querySelector('[data-header]');
const toggle = document.querySelector('[data-menu-toggle]');
const floatingReserve = document.querySelector('[data-floating-reserve]');

function syncScrollState() {
  const scrolled = window.scrollY > 24;
  header?.classList.toggle('scrolled', scrolled);
  floatingReserve?.classList.toggle('show', window.scrollY > 600);
}
syncScrollState();
window.addEventListener('scroll', syncScrollState, { passive: true });

toggle?.addEventListener('click', () => {
  const open = !header.classList.contains('open');
  header.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-panel a').forEach((link) => {
  const linkPage = link.getAttribute('href')?.split('#')[0];
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (linkPage === currentPage) link.classList.add('active');
  link.addEventListener('click', () => {
    header?.classList.remove('open');
    document.body.classList.remove('menu-open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16, rootMargin: '0px 0px -80px 0px' });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

document.querySelectorAll('[data-menu-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    const id = button.dataset.menuTab;
    document.querySelectorAll('[data-menu-tab]').forEach((b) => b.classList.toggle('active', b === button));
    document.querySelectorAll('[data-menu-panel]').forEach((panel) => {
      const active = panel.dataset.menuPanel === id;
      panel.classList.toggle('active', active);
      panel.classList.toggle('reveal', active);
      if (active) requestAnimationFrame(() => panel.classList.add('in'));
    });
  });
});

const reserveForm = document.querySelector('[data-reserve-form]');
reserveForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const holder = reserveForm.closest('.reservation-form');
  reserveForm.hidden = true;
  holder?.querySelector('[data-form-success]')?.removeAttribute('hidden');
});

document.querySelectorAll('a[href^="#"], a[href*=".html#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const href = anchor.getAttribute('href');
    if (!href) return;
    const [page, hash] = href.split('#');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    if (hash && (!page || page === current)) {
      const target = document.getElementById(hash);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', `#${hash}`);
      }
    }
  });
});

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});
