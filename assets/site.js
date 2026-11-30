(() => {
  'use strict';

  const mobileMenu = document.querySelector('.mobile-nav');
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => { mobileMenu.open = false; });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.open) {
      mobileMenu.open = false;
      mobileMenu.querySelector('summary').focus();
    }
  });

  const contactId = document.getElementById('contact-id');
  const copyButton = document.getElementById('copy-contact');
  const copyStatus = document.getElementById('copy-status');
  copyButton.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error('Clipboard access is unavailable');
      }
      await navigator.clipboard.writeText(contactId.value);
      copyStatus.textContent = 'IDをコピーしました。';
    } catch {
      contactId.focus({ preventScroll: true });
      contactId.select();
      copyStatus.textContent = 'IDを選択しました。手動でコピーできます。';
    }
  });

  const dialog = document.getElementById('art-dialog');
  const dialogImage = document.getElementById('dialog-image');
  const dialogCaption = document.getElementById('art-dialog-caption');
  let artOpener = null;

  document.querySelectorAll('[data-lightbox]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
      event.preventDefault();
      artOpener = link;
      dialogImage.src = link.href;
      dialogImage.alt = link.querySelector('img').alt;
      dialogCaption.textContent = link.dataset.caption;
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
    dialogImage.removeAttribute('src');
    if (artOpener) artOpener.focus({ preventScroll: true });
    artOpener = null;
  });
})();
