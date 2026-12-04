(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * Mobile navigation
   * ------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const nav = header && header.querySelector('[data-nav]');
  const navOpen = header && header.querySelector('[data-nav-open]');
  const navClose = header && header.querySelector('[data-nav-close]');

  function setNav(open) {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('nav-open', open);
    if (navOpen) navOpen.setAttribute('aria-expanded', String(open));
    if (open) {
      nav.setAttribute('role', 'dialog');
      nav.setAttribute('aria-modal', 'true');
      nav.setAttribute('aria-label', 'Menu');
      if (navClose) navClose.focus();
    } else {
      nav.removeAttribute('role');
      nav.removeAttribute('aria-modal');
      nav.removeAttribute('aria-label');
      setMega(false);
    }
  }

  if (navOpen) {
    navOpen.addEventListener('click', function () {
      setNav(true);
    });
  }
  if (navClose) {
    navClose.addEventListener('click', function () {
      setNav(false);
      if (navOpen) navOpen.focus();
    });
  }

  const desktop = window.matchMedia('(min-width: 1281px)');
  const onBreakpoint = function () {
    if (desktop.matches) setNav(false);
  };
  if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
  else if (desktop.addListener) desktop.addListener(onBreakpoint);

  /* ------------------------------------------------------------------ *
   * "Free Resources" mega menu
   * ------------------------------------------------------------------ */
  const megaToggle = header && header.querySelector('[data-mega-toggle]');
  const megaItem = megaToggle && megaToggle.closest('li');
  const megaClose = header && header.querySelector('[data-mega-close]');

  function setMega(open) {
    if (megaToggle) megaToggle.setAttribute('aria-expanded', String(!!open));
  }

  if (megaToggle) {
    megaToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      setMega(megaToggle.getAttribute('aria-expanded') !== 'true');
    });
  }
  if (megaClose) {
    megaClose.addEventListener('click', function () {
      setMega(false);
      if (megaToggle) megaToggle.focus();
    });
  }
  document.addEventListener('click', function (event) {
    if (megaToggle && megaItem && !megaItem.contains(event.target)) {
      setMega(false);
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (megaToggle && megaToggle.getAttribute('aria-expanded') === 'true') {
      setMega(false);
      megaToggle.focus();
    } else if (nav && nav.classList.contains('is-open')) {
      setNav(false);
      if (navOpen) navOpen.focus();
    }
  });

  /* ------------------------------------------------------------------ *
   * Carousels
   * ------------------------------------------------------------------ */
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    const track = carousel.querySelector('[data-track]');
    const prev = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    if (!track) return;

    function step() {
      const first = track.querySelector('li');
      if (!first) return 400;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
      return first.getBoundingClientRect().width + gap;
    }

    function scrollBy(direction) {
      track.scrollBy({ left: direction * step(), behavior: 'smooth' });
    }

    if (prev) prev.addEventListener('click', function () { scrollBy(-1); });
    if (next) next.addEventListener('click', function () { scrollBy(1); });

    // Disable arrows at the ends of the track.
    function updateButtons() {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max;
    }
    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
  });

  /* ------------------------------------------------------------------ *
   * Newsletter form (demo submit)
   * ------------------------------------------------------------------ */
  document.querySelectorAll('[data-subscribe]').forEach(function (form) {
    const status = form.querySelector('.subscribe-form__status');
    const email = form.querySelector('input[type="email"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!email || !email.value.trim()) {
        if (email) email.focus();
        return;
      }
      if (status) {
        status.textContent = 'Thanks for subscribing! This is a local demo, so no email was sent.';
      }
      form.classList.add('is-success');
    });
  });
})();
