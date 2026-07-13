const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.getElementById('backToTop');
const revealItems = document.querySelectorAll('.reveal');
const galleryItems = document.querySelectorAll('[data-lightbox]');
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeLightbox = document.querySelector('.lightbox-close');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('open');
  });
}

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop?.classList.add('show');
  } else {
    backToTop?.classList.remove('show');
  }

  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      item.classList.add('visible');
    }
  });
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

galleryItems.forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    const imageSrc = item.querySelector('img')?.getAttribute('src');
    if (lightboxImage && imageSrc) {
      lightboxImage.setAttribute('src', imageSrc);
      lightbox?.classList.add('open');
      lightbox?.setAttribute('aria-hidden', 'false');
    }
  });
});

closeLightbox?.addEventListener('click', () => {
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden', 'true');
});

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden', 'true');
  }
});

window.addEventListener('load', () => {
  revealItems.forEach((item) => item.classList.add('visible'));
});
