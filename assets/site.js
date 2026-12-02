(() => {
  'use strict';

  const mobileQuery = window.matchMedia('(max-width: 960px)');

  function initMobileMenu(menu) {
    const summary = menu.querySelector('summary');
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => { menu.open = false; });
    });
    document.addEventListener('pointerdown', event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
    mobileQuery.addEventListener('change', event => {
      if (!event.matches) menu.open = false;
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
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
            typeof dialog.showModal !== 'function' || dialog.open) return;
        label = link.dataset.caption || 'イラスト';
        caption.textContent = label;
        image.alt = link.dataset.imageAlt || label;
        original.href = link.href;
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

  function initRulesIndex(nav) {
    const items = [...nav.querySelectorAll('a[href^="#"]')]
      .map(link => ({link, section: document.getElementById(link.hash.slice(1))}))
      .filter(item => item.section);
    if (!items.length) return;
    const header = document.querySelector('.site-header');
    let scheduled = false;
    let active = null;
    function update() {
      scheduled = false;
      const offset = (header ? header.getBoundingClientRect().height : 0) + 45;
      let current = items[0];
      for (const item of items) {
        if (item.section.getBoundingClientRect().top <= offset) current = item;
        else break;
      }
      if (active === current) return;
      if (active) active.link.removeAttribute('aria-current');
      current.link.setAttribute('aria-current', 'location');
      active = current;
    }
    function schedule() {
      if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule, {passive: true});
    window.addEventListener('hashchange', schedule);
    update();
  }

  document.querySelectorAll('.mobile-nav').forEach(initMobileMenu);
  document.querySelectorAll('.art-dialog').forEach(initArtworkDialog);
  document.querySelectorAll('.rules-toc').forEach(initRulesIndex);
})();
