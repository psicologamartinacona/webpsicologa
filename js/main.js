(() => {
  const header = document.querySelector('.site-header');
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const waBtn = document.getElementById('wa-toggle');
  const waPopup = document.getElementById('wa-popup');
  const waClose = document.getElementById('wa-popup-close');

  // Mobile menu toggle
  const setMenuOpen = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.hidden = !open;
  };
  menuBtn?.addEventListener('click', () => setMenuOpen(mobileMenu.hidden));
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

  // Mini WhatsApp popup (opens ONLY on click; closes via button, outside click, or Esc)
  const setWaOpen = (open) => {
    if (!waBtn || !waPopup) return;
    waBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      waPopup.hidden = false;
      void waPopup.offsetWidth;
      waPopup.classList.add('is-open');
      waClose?.focus();
    } else {
      waPopup.classList.remove('is-open');
      setTimeout(() => { if (!waPopup.classList.contains('is-open')) waPopup.hidden = true; }, 280);
    }
  };
  waBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setWaOpen(waPopup.hidden);
  });
  waClose?.addEventListener('click', (e) => {
    e.stopPropagation();
    setWaOpen(false);
    waBtn?.focus();
  });
  document.addEventListener('click', (e) => {
    if (waPopup && !waPopup.hidden && !waPopup.contains(e.target) && !waBtn?.contains(e.target)) {
      setWaOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu && !mobileMenu.hidden) { setMenuOpen(false); menuBtn?.focus(); }
    if (e.key === 'Escape' && waPopup && !waPopup.hidden) { setWaOpen(false); waBtn?.focus(); }
  });

  // Accessible FAQ accordion
  const triggers = document.querySelectorAll('.faq-trigger');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      triggers.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        other.closest('.faq-item')?.classList.remove('is-open-item');
        document.getElementById(other.getAttribute('aria-controls'))?.setAttribute('data-open', 'false');
      });
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        btn.closest('.faq-item')?.classList.add('is-open-item');
        document.getElementById(btn.getAttribute('aria-controls'))?.setAttribute('data-open', 'true');
      }
    });
  });

  // Header scroll state + accurate scrollspy (clears at contact band / footer)
  const navLinks = [...document.querySelectorAll('header nav a[href^="#"]')];
  const trackedSections = navLinks
    .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
    .filter((item) => item.el);
  const contactEl = document.getElementById('contacto');

  const updateScrollState = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 16);

    const probe = y + 180;
    const contactTop = contactEl ? contactEl.offsetTop : Infinity;
    let activeLink = null;

    if (probe < contactTop) {
      for (const { link, el } of trackedSections) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (probe >= top && probe < bottom) {
          activeLink = link;
          break;
        }
      }
    }
    navLinks.forEach((a) => a.classList.toggle('is-active', a === activeLink));
  };
  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState, { passive: true });

  // Scroll reveal with stagger (respects reduced motion)
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    items.forEach((el) => observer.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  // Privacy-first, cookie-free WhatsApp click tracking (works if Vercel Analytics or Plausible is enabled)
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      const data = { page: window.location.pathname || '/' };
      window.va?.('event', { name: 'whatsapp_click', data });
      window.plausible?.('WhatsApp Click', { props: data });
    });
  });

  // Subtle studio pointer spotlight on 2x2 grid cells and closing band (desktop hover only)
  if (window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.editorial-grid-cell, .closing-band').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }
})();
