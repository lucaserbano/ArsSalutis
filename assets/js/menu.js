/* MENU — menu mobile, header que se esconde ao rolar, barra de CTA inferior */
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');

  // Menu mobile
  if (toggle && menu) {
    const setOpen = (open) => {
      root.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      menu.toggleAttribute('inert', !open);
    };
    menu.setAttribute('inert', '');
    menu.querySelectorAll('.mobile-menu__links a').forEach((a, i) => a.style.setProperty('--i', i));
    toggle.addEventListener('click', () => setOpen(!root.classList.contains('menu-open')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  // Header: some ao descer, volta ao subir
  const header = document.querySelector('.site-header');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header && !root.classList.contains('menu-open')) {
      header.classList.toggle('is-hidden', y > lastY && y > 120);
    }
    lastY = y;
  }, { passive: true });

  // Barra de CTA: aparece depois do hero, some quando #contato entra na tela
  const bar = document.querySelector('.cta-bar');
  const hero = document.querySelector('[data-cta-hide-start]');
  const end = document.querySelector('[data-cta-hide-end]');
  if (bar) {
    document.body.classList.add('has-ctabar');
    let pastHero = !hero, atEnd = false;
    const update = () => bar.classList.toggle('is-visible', pastHero && !atEnd);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.target === hero) pastHero = !en.isIntersecting;
        if (en.target === end) atEnd = en.isIntersecting;
      });
      update();
    });
    hero && io.observe(hero);
    end && io.observe(end);
    update();
  }
})();
