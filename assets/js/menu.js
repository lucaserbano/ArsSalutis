/* MENU — header que se esconde ao rolar e barra de CTA inferior (mobile) */
(() => {
  // Header: some ao descer, volta ao subir
  const header = document.querySelector('.site-header');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-hidden', y > lastY && y > 120);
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
