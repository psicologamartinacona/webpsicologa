(() => {
  const header = document.querySelector('.site-header');
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  // Header scroll state
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 16);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Accessible mobile menu toggle (supports Escape key & link click)
  const setMenuOpen = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.hidden = !open;
  };
  menuBtn?.addEventListener('click', () => setMenuOpen(mobileMenu.hidden));
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu && !mobileMenu.hidden) { setMenuOpen(false); menuBtn?.focus(); }
    if (e.key === 'Escape' && waPopup && !waPopup.hidden) { setWaOpen(false, true); waBtn?.focus(); }
  });

  // Mini WhatsApp popup (opens gently after 2s unless user explicitly closes it)
  const waBtn = document.getElementById('wa-toggle');
  const waPopup = document.getElementById('wa-popup');
  const waClose = document.getElementById('wa-popup-close');
  const setWaOpen = (open, persist = false) => {
    if (!waBtn || !waPopup) return;
    waBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      waPopup.hidden = false;
      void waPopup.offsetWidth;
      waPopup.classList.add('is-open');
    } else {
      waPopup.classList.remove('is-open');
      setTimeout(() => { if (!waPopup.classList.contains('is-open')) waPopup.hidden = true; }, 300);
      if (persist) try { sessionStorage.setItem('wa_popup_closed_v2', '1'); } catch {}
    }
  };
  waBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setWaOpen(waPopup.hidden, false);
  });
  waClose?.addEventListener('click', (e) => {
    e.stopPropagation();
    setWaOpen(false, true);
  });
  document.addEventListener('click', (e) => {
    if (waPopup && !waPopup.hidden && !waPopup.contains(e.target) && !waBtn?.contains(e.target)) {
      setWaOpen(false, false);
    }
  });
  try {
    if (!sessionStorage.getItem('wa_popup_closed_v2')) {
      setTimeout(() => { if (waPopup?.hidden) setWaOpen(true); }, 2000);
    }
  } catch {
    setTimeout(() => { if (waPopup?.hidden) setWaOpen(true); }, 2000);
  }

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

  // Scrollspy active nav link
  const navLinks = [...document.querySelectorAll('header nav a[href^="#"]')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === id));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((sec) => navObs.observe(sec));
  }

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

  window.lucide?.createIcons();
})();
