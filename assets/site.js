(() => {
  'use strict';

  const mobileQuery = window.matchMedia('(max-width: 1280px)');

  function isPrimaryAction(event) {
    return !event.defaultPrevented && event.button === 0 &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
  }

  function localDestination(link) {
    if (link.hasAttribute('download') || (link.target && link.target !== '_self')) return null;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname ||
        url.search !== window.location.search || !url.hash) return null;
    try { return document.getElementById(decodeURIComponent(url.hash.slice(1))); }
    catch { return null; }
  }

  function revealDestination(target) {
    if (target.matches('.rules-index')) {
      target.querySelectorAll('details').forEach(details => { details.open = true; });
    }
    let details = target.closest('details');
    while (details) {
      details.open = true;
      details = details.parentElement ? details.parentElement.closest('details') : null;
    }
  }

  function focusDestination(target) {
    if (!target.matches('a[href], button, input, select, textarea, summary, [tabindex]')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
  }

  function initPageAnchors() {
    document.addEventListener('click', event => {
      if (!isPrimaryAction(event) || !(event.target instanceof Element)) return;
      const link = event.target.closest('a[href]');
      if (!link || link.hasAttribute('data-lightbox')) return;
      const target = localDestination(link);
      if (!target) return;
      revealDestination(target);
      // Keep native fragment navigation, scrolling, and browser history intact.
      requestAnimationFrame(() => { focusDestination(target); });
    });
  }

  function initMobileMenu(menu) {
    const summary = menu.querySelector('summary');
    function close(restoreFocus = false) {
      const containsFocus = menu.contains(document.activeElement);
      menu.open = false;
      if (restoreFocus && containsFocus) summary.focus({ preventScroll: true });
    }
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', event => {
        if (isPrimaryAction(event)) close();
      });
    });
    document.addEventListener('pointerdown', event => {
      if (menu.open && !menu.contains(event.target)) close(true);
    });
    document.addEventListener('focusin', event => {
      if (menu.open && !menu.contains(event.target)) close();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        close(true);
      }
    });
    mobileQuery.addEventListener('change', event => {
      const active = document.activeElement;
      if (event.matches) {
        const desktopNav = document.querySelector('.desktop-nav');
        close();
        if (desktopNav && desktopNav.contains(active)) summary.focus({ preventScroll: true });
        return;
      }
      const containsFocus = menu.contains(active);
      close();
      if (containsFocus) {
        const desktopLinks = [...document.querySelectorAll('.desktop-nav a')];
        const destination = desktopLinks.find(link => active.href && link.href === active.href) ||
          desktopLinks.find(link => link.hasAttribute('aria-current')) ||
          document.querySelector('.brand');
        if (destination) destination.focus({ preventScroll: true });
      }
    });
  }

  function initArtworkDialog(dialog) {
    const image = dialog.querySelector('#dialog-image');
    const caption = dialog.querySelector('#art-dialog-caption');
    const original = dialog.querySelector('#dialog-original');
    const close = dialog.querySelector('.dialog-close');
    let opener = null;
    let label = '';
    document.querySelectorAll('[data-lightbox]').forEach(link => {
      link.addEventListener('click', event => {
        if (!isPrimaryAction(event) || typeof dialog.showModal !== 'function' || dialog.open) return;
        label = link.dataset.caption || 'イラスト';
        caption.textContent = label;
        image.alt = link.dataset.imageAlt || label;
        original.href = link.dataset.originalHref || link.href;
        original.textContent = link.dataset.originalLabel || '別タブで開く';
        image.src = link.href;
        try { dialog.showModal(); } catch {
          image.removeAttribute('src');
          original.removeAttribute('href');
          return;
        }
        event.preventDefault();
        opener = link;
        document.body.classList.add('has-open-art');
        close.focus();
      });
    });
    image.addEventListener('error', () => {
      if (dialog.open) caption.textContent = label + ' — 画像を読み込めませんでした。別タブで開くこともできます。';
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('has-open-art');
      image.removeAttribute('src');
      original.removeAttribute('href');
      if (opener) opener.focus({ preventScroll: true });
      opener = null;
    });
  }

  function initSectionIndexes() {
    const indexes = [...document.querySelectorAll('.rules-toc, .section-nav')].map(nav => ({
      active: null,
      items: [...nav.querySelectorAll('a[href^="#"]')]
        .map(link => ({ link, section: localDestination(link) }))
        .filter(item => item.section)
    })).filter(index => index.items.length);
    if (!indexes.length) return;
    const header = document.querySelector('.site-header');
    let scheduled = false;
    function update() {
      scheduled = false;
      const offset = (header ? header.getBoundingClientRect().height : 0) + 45;
      const atEnd = window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      for (const index of indexes) {
        let current = null;
        for (const item of index.items) {
          if (item.section.getBoundingClientRect().top <= offset) current = item;
          else break;
        }
        if (atEnd) current = index.items[index.items.length - 1];
        if (index.active === current) continue;
        if (index.active) index.active.link.removeAttribute('aria-current');
        if (current) current.link.setAttribute('aria-current', 'location');
        index.active = current;
      }
    }
    function schedule() {
      if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('hashchange', schedule);
    window.addEventListener('load', schedule);
    update();
  }

  document.querySelectorAll('.mobile-nav').forEach(initMobileMenu);
  document.querySelectorAll('.art-dialog').forEach(initArtworkDialog);
  initPageAnchors();
  initSectionIndexes();
})();
