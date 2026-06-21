(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const header = document.querySelector('[data-site-header]');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-navigation');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const closeMenu = (returnFocus = false) => {
    if (!header || !menuButton) {
      return;
    }

    header.classList.remove('is-menu-open');
    document.body.classList.remove('menu-open');
    menuButton.setAttribute('aria-expanded', 'false');

    if (returnFocus) {
      menuButton.focus();
    }
  };

  if (header && menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';

      header.classList.toggle('is-menu-open', willOpen);
      document.body.classList.toggle('menu-open', willOpen);
      menuButton.setAttribute('aria-expanded', String(willOpen));
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
        closeMenu(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 52.01rem)').matches) {
        closeMenu();
      }
    });

    const updateHeader = () => {
      header.classList.toggle('is-compact', window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  const revealItems = document.querySelectorAll('.reveal');

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.12,
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
})();
