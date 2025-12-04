document.addEventListener('DOMContentLoaded', () => {

      // HAMBURGER NAV
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Zamknij menu po kliknięciu w link
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const modal = document.querySelector('[data-gallery-modal]');
  if (!modal) return;

  const modalImage = modal.querySelector('[data-gallery-image]');
  const btnCloseEls = modal.querySelectorAll('[data-gallery-close]');
  const btnPrev = modal.querySelector('[data-gallery-prev]');
  const btnNext = modal.querySelector('[data-gallery-next]');

  let currentGallery = null;
  let currentIndex = 0;

  function updateImage() {
    if (!currentGallery) return;
    const items = Array.from(currentGallery.querySelectorAll('.realizacje-thumb img'));
    if (!items.length) return;
    const count = items.length;
    const idx = (currentIndex + count) % count;
    const img = items[idx];

    currentIndex = idx;
    modalImage.src = img.src;
    modalImage.alt = img.alt || '';
  }

  function openModal(galleryEl, index) {
    currentGallery = galleryEl;
    currentIndex = index;
    updateImage();
    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    currentGallery = null;
  }

  function showNext(step) {
    if (!currentGallery) return;
    const items = currentGallery.querySelectorAll('.realizacje-thumb img');
    if (!items.length) return;
    currentIndex = currentIndex + step;
    updateImage();
  }

  // podpinamy wszystkie galerie
  document.querySelectorAll('.realizacje-gallery').forEach(gallery => {
    gallery.querySelectorAll('.realizacje-thumb').forEach((btn, index) => {
      btn.addEventListener('click', () => openModal(gallery, index));
    });
  });

  btnCloseEls.forEach(btn => btn.addEventListener('click', closeModal));
  btnPrev.addEventListener('click', () => showNext(-1));
  btnNext.addEventListener('click', () => showNext(1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') showNext(1);
    if (e.key === 'ArrowLeft') showNext(-1);
  });
});
