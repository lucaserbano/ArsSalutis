/* MOTION — lê os atributos data-motion do HTML.
   Tipos: reveal · reveal-lines · draw · clip  (disparam uma vez ao entrar na tela)
          meander · parallax · spin-scroll    (acompanham a rolagem)
          steps                               (preenche a linha do método e acende etapas) */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal-lines: separa o título em linhas pelos <br>
  document.querySelectorAll('[data-motion="reveal-lines"]').forEach((el) => {
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map((p, i) => `<span class="line"><span style="--i:${i}">${p.trim()}</span></span>`).join('');
  });

  // Gatilhos de entrada (uma vez)
  const once = document.querySelectorAll('[data-motion="reveal"],[data-motion="reveal-lines"],[data-motion="draw"],[data-motion="clip"]');
  if (reduce || !('IntersectionObserver' in window)) {
    once.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    once.forEach((el) => io.observe(el));
  }

  // Animações ligadas à rolagem
  const meanders = [...document.querySelectorAll('[data-motion="meander"]')];
  const parallax = [...document.querySelectorAll('[data-motion="parallax"]')];
  const spins = [...document.querySelectorAll('[data-motion="spin-scroll"]')];
  const steps = document.querySelector('[data-motion="steps"]');
  if (reduce) { meanders.forEach((m) => m.style.setProperty('--p', 1)); return; }

  const vh = () => window.innerHeight;
  // progresso 0→1 enquanto o elemento atravessa a tela
  const progress = (el) => {
    const r = el.getBoundingClientRect();
    return Math.min(1, Math.max(0, (vh() - r.top) / (vh() + r.height)));
  };

  let ticking = false;
  const frame = () => {
    meanders.forEach((m) => m.style.setProperty('--p', Math.min(1, progress(m) * 2).toFixed(3)));
    parallax.forEach((el) => {
      const amt = parseFloat(el.dataset.amount || '0.12'); // máx. ~12% da altura
      el.style.setProperty('--y', `${((progress(el) - 0.5) * -amt * el.offsetHeight).toFixed(1)}px`);
    });
    spins.forEach((el) => el.style.setProperty('--r', `${(window.scrollY * 0.08).toFixed(1)}deg`));
    if (steps) {
      const r = steps.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh() * 0.6 - r.top) / r.height));
      steps.style.setProperty('--progress', p.toFixed(3));
      steps.querySelectorAll('.step').forEach((s) => {
        s.classList.toggle('is-active', s.getBoundingClientRect().top < vh() * 0.6);
      });
    }
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frame();
})();
