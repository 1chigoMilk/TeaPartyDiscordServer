(() => {
  'use strict';

  function initMobileMenu(menu) {
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => { menu.open = false; });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }

  function initArtworkDialog(dialog) {
    const image = dialog.querySelector('#dialog-image');
    const caption = dialog.querySelector('#art-dialog-caption');
    let opener = null;
    document.querySelectorAll('[data-lightbox]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
        event.preventDefault();
        opener = link;
        image.src = link.href;
        image.alt = link.dataset.imageAlt;
        caption.textContent = link.dataset.caption;
        dialog.showModal();
        document.body.classList.add('has-open-art');
      });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('has-open-art');
      image.removeAttribute('src');
      if (opener) opener.focus({ preventScroll: true });
      opener = null;
    });
  }

  document.querySelectorAll('.mobile-nav').forEach(initMobileMenu);
  document.querySelectorAll('.art-dialog').forEach(initArtworkDialog);
})();
