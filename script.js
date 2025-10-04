// script.js
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('siteNav');
  const menu = document.getElementById('navMenu');
  const links = Array.from(document.querySelectorAll('[data-link]'));
  const hamburger = document.getElementById('hamburger');

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('show');
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !hamburger.contains(e.target) && menu.classList.contains('show')) {
      menu.classList.remove('show');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Scroll handling: add scrolled class and update active link
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    updateActiveLinkByScroll();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll and active-link management
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      // close mobile menu if open
      if (menu.classList.contains('show')) {
        menu.classList.remove('show');
        hamburger.setAttribute('aria-expanded', 'false');
      }

      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - (nav.offsetHeight + 8),
        behavior: 'smooth'
      });

      links.forEach(x => x.classList.remove('active'));
      a.classList.add('active');

      links.forEach(x => x.removeAttribute('data-section-active'));
      a.setAttribute('data-section-active', 'true');
    });

    // keyboard support: Enter or Space triggers click
    a.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); a.click(); } });
  });

  // Detect which section is in view and highlight menu
  function updateActiveLinkByScroll() {
    const fromTop = window.scrollY + (nav.offsetHeight + 20);
    let current = null;
    links.forEach(link => {
      const id = link.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.offsetTop;
      const bottom = top + el.offsetHeight;
      if (fromTop >= top && fromTop < bottom) current = link;
    });

    if (current) {
      links.forEach(x => x.classList.remove('active'));
      links.forEach(x => x.removeAttribute('data-section-active'));
      current.classList.add('active');
      current.setAttribute('data-section-active', 'true');
    } else {
      links.forEach(x => x.removeAttribute('data-section-active'));
    }
  }

  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Respect reduced motion preference
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mq.matches) {
    links.forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        window.scrollTo(0, target.offsetTop - (nav.offsetHeight + 8));
      });
    });
  }
});
