const hero = document.querySelector<HTMLElement>('[data-hero-slider]');

if (hero) {
  const slides = [...hero.querySelectorAll<HTMLElement>('[data-hero-slide]')];
  const indicators = [...hero.querySelectorAll<HTMLButtonElement>('[data-hero-go]')];
  const controls = hero.querySelector<HTMLElement>('[data-hero-controls]')!;
  const toggle = hero.querySelector<HTMLButtonElement>('[data-hero-toggle]')!;
  const pauseIcon = hero.querySelector<HTMLElement>('[data-hero-pause-icon]')!;
  const playIcon = hero.querySelector<HTMLElement>('[data-hero-play-icon]')!;
  const currentLabel = hero.querySelector<HTMLElement>('[data-hero-current]')!;
  const status = hero.querySelector<HTMLElement>('[data-hero-status]')!;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 7000;
  let active = 0;
  let requestedPlayback = !reducedMotion.matches;
  let hovered = false;
  let inViewport = true;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let startedAt = 0;
  let remaining = duration;

  function pauseTimer() {
    if (timer !== undefined) {
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
      clearTimeout(timer);
      timer = undefined;
    }
  }

  function syncPlayback() {
    pauseTimer();
    const playing = requestedPlayback && !hovered && inViewport && !document.hidden && !document.querySelector('dialog[open]');
    hero!.dataset.playing = String(playing);
    toggle.setAttribute('aria-label', requestedPlayback ? 'Pausar carrusel' : 'Reproducir carrusel');
    pauseIcon.hidden = !requestedPlayback;
    playIcon.hidden = requestedPlayback;
    if (playing) {
      startedAt = performance.now();
      timer = setTimeout(() => {
        timer = undefined;
        goTo(active + 1);
      }, remaining);
    }
  }

  function goTo(index: number, userInitiated = false) {
    const next = (index + slides.length) % slides.length;
    if (userInitiated) requestedPlayback = false;
    if (next !== active) {
      pauseTimer();
      active = next;
      remaining = duration;
      slides.forEach((slide, slideIndex) => {
        const selected = slideIndex === active;
        slide.classList.toggle('is-active', selected);
        slide.setAttribute('aria-hidden', String(!selected));
        slide.inert = !selected;
      });
      indicators.forEach((indicator, indicatorIndex) => {
        const selected = indicatorIndex === active;
        indicator.classList.toggle('is-active', selected);
        if (selected) indicator.setAttribute('aria-current', 'true');
        else indicator.removeAttribute('aria-current');
      });
      currentLabel.textContent = String(active + 1).padStart(2, '0');
      hero!.dataset.activeSlide = String(active);
    }
    if (userInitiated) status.textContent = `Diapositiva ${active + 1} de ${slides.length}: ${slides[active].dataset.slideLabel}`;
    syncPlayback();
  }

  indicators.forEach((indicator, index) => indicator.addEventListener('click', () => goTo(index, true)));
  hero.querySelector('[data-hero-prev]')?.addEventListener('click', () => goTo(active - 1, true));
  hero.querySelector('[data-hero-next]')?.addEventListener('click', () => goTo(active + 1, true));
  toggle.addEventListener('click', () => { requestedPlayback = !requestedPlayback; syncPlayback(); });
  hero.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; syncPlayback(); } });
  hero.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { hovered = false; syncPlayback(); } });
  hero.addEventListener('focusin', event => {
    if (!(event.target as Element).closest('[data-hero-toggle]')) {
      requestedPlayback = false;
      syncPlayback();
    }
  });
  hero.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : active + (event.key === 'ArrowRight' ? 1 : -1);
    goTo(next, true);
    // Keep keyboard focus on a visible element when the current slide becomes inert.
    if ((event.target as Element).closest('[data-hero-slide]')) indicators[active].focus();
  });

  let touchStart: { x: number; y: number } | undefined;
  hero.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch') touchStart = { x: event.clientX, y: event.clientY };
  });
  hero.addEventListener('pointerup', event => {
    if (!touchStart || event.pointerType !== 'touch') return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.25) goTo(active + (dx < 0 ? 1 : -1), true);
  });
  hero.addEventListener('pointercancel', () => { touchStart = undefined; });
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', event => { if (event.matches) requestedPlayback = false; syncPlayback(); });
  const intersection = new IntersectionObserver(([entry]) => { inViewport = entry.isIntersecting; syncPlayback(); }, { threshold: .1 });
  intersection.observe(hero);
  const dialogObserver = new MutationObserver(syncPlayback);
  document.querySelectorAll('dialog').forEach(dialog => dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  controls.hidden = false;
  syncPlayback();
}
