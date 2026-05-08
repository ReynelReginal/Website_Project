document.addEventListener('DOMContentLoaded', () => {

  /* ── ELEMENTS ── */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const exploreBtn  = document.getElementById('exploreBtn');
  const navLinkEls  = document.querySelectorAll('.nav-link');
  const featCards   = document.querySelectorAll('.feat-card');
  const nationBtns  = document.querySelectorAll('.nation-btn');
  const sections    = document.querySelectorAll('section[id]');

  /* ── NAVBAR: Scroll shadow ── */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    updateActiveNav();
  }, { passive: true });

  /* ── HAMBURGER MENU ── */
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  /* Close mobile menu on link click */
  navLinkEls.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  /* Close mobile menu on outside click */
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });

  /* ── SMOOTH SCROLL for nav links ── */
  navLinkEls.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = navbar.offsetHeight + 8;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  /* ── EXPLORE BUTTON → scroll to #featured ── */
  exploreBtn.addEventListener('click', () => {
    const featured = document.getElementById('featured');
    if (featured) {
      const offset = navbar.offsetHeight + 8;
      const top = featured.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });

  /* ── ACTIVE NAV based on scroll position ── */
  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      if (sectionTop <= navbar.offsetHeight + 60) {
        current = section.getAttribute('id');
      }
    });
    navLinkEls.forEach(link => {
      const sec = link.getAttribute('data-section');
      link.classList.toggle('active', sec === current);
    });
  }

  /* ── FEATURED CARDS: click to scroll to target section ── */
  featCards.forEach(card => {
    card.addEventListener('click', () => {
      const target = card.getAttribute('data-target');
      if (target) {
        const section = document.getElementById(target);
        if (section) {
          const offset = navbar.offsetHeight + 8;
          const top = section.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
          /* Briefly highlight the section */
          section.style.outline = '2px solid rgba(212,168,83,0.4)';
          section.style.outlineOffset = '8px';
          section.style.borderRadius = '12px';
          setTimeout(() => {
            section.style.outline = '';
            section.style.outlineOffset = '';
          }, 1600);
        }
      }
    });
    /* Cursor hint */
    card.style.cursor = 'pointer';
  });

  /* ── NATION FILTER BUTTONS (visual toggle only — wire up filtering if needed) ── */
  nationBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      nationBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      /* TODO: Filter blog articles by data-nation attribute when backend is ready */
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          /* Stagger children of grid containers */
          entry.target.style.transitionDelay = `${(i % 6) * 80}ms`;
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll(
    '.feat-card, .guide-card, .blog-card--hero, .blog-list-item, .sidebar-widget, .stat, .about-text p'
  ).forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  /* ── LOAD MORE BLOG ARTICLES ── */
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const blogListItems = document.querySelectorAll('.blog-list .blog-list-item');
  const INITIAL_VISIBLE = 4;

  /* Hide articles beyond the initial count */
  blogListItems.forEach((item, i) => {
    if (i >= INITIAL_VISIBLE) {
      item.classList.add('blog-item--hidden');
      item.style.display = 'none';
    }
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      const hidden = document.querySelectorAll('.blog-item--hidden');
      const toShow = Array.from(hidden).slice(0, 4);

      toShow.forEach(item => {
        item.style.display = 'flex';
        item.classList.remove('blog-item--hidden');
        /* Trigger reveal animation */
        item.classList.add('reveal');
        setTimeout(() => item.classList.add('visible'), 50);
      });

      /* Hide button if no more hidden items remain */
      if (document.querySelectorAll('.blog-item--hidden').length === 0) {
        loadMoreBtn.textContent = 'All Articles Loaded ✓';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = '0.5';
        loadMoreBtn.style.cursor = 'default';
      }
    });
  }

  /* ── INITIAL active nav call ── */
  updateActiveNav();

});
