(() => {
  'use strict';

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
    // Follow the CSS layout, including font-driven changes to the header.
    let compact = menu.getClientRects().length > 0;
    function syncNavigation() {
      const visible = menu.getClientRects().length > 0;
      if (visible === compact) return;
      compact = visible;
      const active = document.activeElement;
      if (compact) {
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
    }
    if ('ResizeObserver' in window) new ResizeObserver(syncNavigation).observe(menu);
    else window.addEventListener('resize', syncNavigation);
  }

  function initArtworkDialog(dialog) {
    if (typeof dialog.showModal !== 'function') return;
    const image = dialog.querySelector('#dialog-image');
    const caption = dialog.querySelector('#art-dialog-caption');
    const original = dialog.querySelector('#dialog-original');
    const close = dialog.querySelector('.dialog-close');
    // The same viewer is shared by all galleries. Keep normal links usable without JS.
    const viewport = document.createElement('div');
    viewport.className = 'art-viewport';
    viewport.id = 'art-viewport';
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-label', 'イラスト表示領域');
    image.before(viewport);
    viewport.append(image);
    image.draggable = false;
    const zoom = document.createElement('button');
    zoom.type = 'button';
    zoom.className = 'dialog-zoom';
    zoom.setAttribute('aria-controls', viewport.id);
    close.before(zoom);
    let opener = null;
    let label = '';
    let drag = null;

    function fit() {
      drag = null;
      viewport.classList.remove('is-zoomed', 'is-dragging');
      image.style.removeProperty('width');
      viewport.removeAttribute('tabindex');
      viewport.scrollTo(0, 0);
      zoom.textContent = '拡大';
    }

    function enlarge(x = 0.5, y = 0.5) {
      if (!image.naturalWidth || !image.naturalHeight) return;
      const scale = Math.min(image.clientWidth / image.naturalWidth, image.clientHeight / image.naturalHeight);
      // Show at least the native width on narrow screens, without loading the original.
      const width = Math.ceil(image.naturalWidth * Math.max(1, 2 * scale));
      viewport.classList.add('is-zoomed');
      viewport.tabIndex = 0;
      image.style.width = width + 'px';
      zoom.textContent = '全体へ';
      viewport.scrollTo(x * image.clientWidth - viewport.clientWidth / 2,
        y * image.clientHeight - viewport.clientHeight / 2);
      viewport.focus({ preventScroll: true });
    }

    zoom.addEventListener('click', () => {
      if (viewport.classList.contains('is-zoomed')) fit();
      else enlarge();
    });
    image.addEventListener('click', event => {
      if (zoom.disabled || viewport.classList.contains('is-zoomed')) return;
      const rect = image.getBoundingClientRect();
      const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
      const x = (event.clientX - rect.left - rect.width / 2) / (image.naturalWidth * scale) + 0.5;
      const y = (event.clientY - rect.top - rect.height / 2) / (image.naturalHeight * scale) + 0.5;
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) enlarge(x, y);
    });
    // Native touch panning, keyboard scrolling, and mouse dragging share the scroll area.
    image.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !viewport.classList.contains('is-zoomed')) return;
      drag = { id: event.pointerId, x: event.clientX + viewport.scrollLeft, y: event.clientY + viewport.scrollTop };
      image.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
    });
    image.addEventListener('pointermove', event => {
      if (drag && event.pointerId === drag.id) viewport.scrollTo(drag.x - event.clientX, drag.y - event.clientY);
    });
    image.addEventListener('lostpointercapture', () => {
      drag = null;
      viewport.classList.remove('is-dragging');
    });

    document.querySelectorAll('[data-lightbox]').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (!isPrimaryAction(event) || dialog.open) return;
        label = link.dataset.caption || 'イラスト';
        caption.textContent = label;
        image.alt = link.dataset.imageAlt || label;
        original.href = link.dataset.originalHref || link.href;
        original.textContent = link.dataset.originalLabel || '別タブで開く';
        fit();
        zoom.disabled = true;
        image.src = link.href;
        try { dialog.showModal(); } catch {
          image.removeAttribute('src');
          original.removeAttribute('href');
          return;
        }
        event.preventDefault();
        opener = link;
        dialog.scrollTop = 0;
        document.body.classList.add('has-open-art');
        close.focus({ preventScroll: true });
      });
    });
    image.addEventListener('load', () => { zoom.disabled = !image.naturalWidth; });
    image.addEventListener('error', () => {
      zoom.disabled = true;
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
      if (dialog.open) return;
      document.body.classList.remove('has-open-art');
      fit();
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
