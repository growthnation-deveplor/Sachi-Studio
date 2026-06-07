/* ================================================
   SACHI STUDIO — script.js
   Premium Wedding Website Interactive JS
   ================================================ */

'use strict';

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => { preloader.style.display = 'none'; }, 700);
    }
    initScrollReveal();
    initCounters();
  }, 2400);
});

/* ===== PARTICLES ===== */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 12 : 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      --duration: ${Math.random() * 12 + 8}s;
      --delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;
    container.appendChild(p);
  }
}
initParticles();

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
  handleBackToTop();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close nav when link clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Close nav when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* Active nav link tracking */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ===== HERO SLIDESHOW ===== */
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const slideDots = document.querySelectorAll('.slide-dot');
let slideTimer;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  slideDots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  slideDots[currentSlide].classList.add('active');
  resetSlideTimer();
}

function nextSlide() {
  const next = (currentSlide + 1) % slides.length;
  goToSlide(next);
}

function resetSlideTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}

// Make goToSlide global for onclick
window.goToSlide = goToSlide;

if (slides.length > 0) {
  resetSlideTimer();
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ===== COUNTER ANIMATION ===== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

/* ===== VIDEO PARALLAX ===== */
const parallaxBg = document.querySelector('.video-parallax-bg');
if (parallaxBg) {
  window.addEventListener('scroll', () => {
    const section = document.getElementById('video');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const offset = rect.top * 0.3;
    parallaxBg.style.transform = `translateY(${offset}px)`;
  });
}

/* ===== WORK FILTER TABS ===== */
const workTabs = document.querySelectorAll('.work-tab');
const workCards = document.querySelectorAll('.work-card');

workTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    workTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.dataset.category;

    workCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        card.offsetHeight; // trigger reflow
        card.style.animation = 'fadeIn 0.5s ease';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ===== TESTIMONIALS SLIDER ===== */
let currentTestimonial = 0;
const track = document.getElementById('testimonialsTrack');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dotBtns = document.querySelectorAll('.slider-dot-btn');
let autoSlide;

function goToTestimonial(index) {
  currentTestimonial = Math.max(0, Math.min(index, testimonialCards.length - 1));
  if (track) track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
  dotBtns.forEach((d, i) => d.classList.toggle('active', i === currentTestimonial));
}

document.getElementById('sliderPrev')?.addEventListener('click', () => {
  const prev = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
  goToTestimonial(prev);
  resetAutoSlide();
});

document.getElementById('sliderNext')?.addEventListener('click', () => {
  const next = (currentTestimonial + 1) % testimonialCards.length;
  goToTestimonial(next);
  resetAutoSlide();
});

dotBtns.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    goToTestimonial(i);
    resetAutoSlide();
  });
});

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(() => {
    const next = (currentTestimonial + 1) % testimonialCards.length;
    goToTestimonial(next);
  }, 5000);
}
resetAutoSlide();

// Touch swipe for testimonials
let touchStart = 0;
if (track) {
  track.addEventListener('touchstart', e => { touchStart = e.touches[0].clientX; });
  track.addEventListener('touchend', e => {
    const delta = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) {
      if (delta > 0) goToTestimonial((currentTestimonial + 1) % testimonialCards.length);
      else goToTestimonial((currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length);
    }
    resetAutoSlide();
  });
}

/* ===== LIGHTBOX ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
let lightboxImages = [];
let lightboxIndex = 0;

document.querySelectorAll('.work-card').forEach((card, idx) => {
  const img = card.querySelector('img');
  if (img) {
    card.addEventListener('click', () => openLightbox(img.src, img.alt, idx));
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter') openLightbox(img.src, img.alt, idx);
    });
  }
});

// Collect all gallery images
lightboxImages = Array.from(document.querySelectorAll('.work-card img')).map(img => ({
  src: img.src,
  alt: img.alt
}));

function openLightbox(src, alt, index) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxIndex = index;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.getElementById('lightboxPrev')?.addEventListener('click', () => {
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  if (lightboxImg) {
    lightboxImg.src = lightboxImages[lightboxIndex].src;
    lightboxImg.alt = lightboxImages[lightboxIndex].alt;
  }
});

document.getElementById('lightboxNext')?.addEventListener('click', () => {
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
  if (lightboxImg) {
    lightboxImg.src = lightboxImages[lightboxIndex].src;
    lightboxImg.alt = lightboxImages[lightboxIndex].alt;
  }
});

document.addEventListener('keydown', e => {
  if (!lightbox?.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev')?.click();
  if (e.key === 'ArrowRight') document.getElementById('lightboxNext')?.click();
});

/* ===== BACK TO TOP ===== */
const backToTopBtn = document.getElementById('backToTop');

function handleBackToTop() {
  if (!backToTopBtn) return;
  if (window.scrollY > 500) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== SMOOTH SCROLL for anchor links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== WHY US CARD HOVER TILT ===== */
document.querySelectorAll('.why-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const tiltX = (y / rect.height) * 6;
    const tiltY = -(x / rect.width) * 6;
    card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== FADE-IN KEYFRAME (for filter) ===== */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

/* ===== NAVBAR HIGHLIGHT ON SCROLL (initial run) ===== */
updateActiveNavLink();
