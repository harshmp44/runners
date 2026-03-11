/* ===================================
   MAIN APPLICATION
   Capital Runners Gandhinagar
   =================================== */

// Utility: Throttle function
function throttle(func, wait) {
  let timeout = null;
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    const remaining = wait - (now - lastCall);
    if (remaining <= 0) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      lastCall = now;
      func.apply(this, args);
    } else if (!timeout) {
      timeout = setTimeout(() => {
        lastCall = Date.now();
        timeout = null;
        func.apply(this, args);
      }, remaining);
    }
  };
}

// Utility: Debounce function
function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/* --- Gallery Lightbox --- */
class Lightbox {
  constructor() {
    this.lightbox = null;
    this.currentIndex = 0;
    this.items = [];
    this.init();
  }

  init() {
    this.createLightbox();
    this.bindEvents();
  }

  createLightbox() {
    this.lightbox = document.createElement('div');
    this.lightbox.className = 'lightbox';
    this.lightbox.innerHTML = `
      <div class="lightbox-overlay"></div>
      <div class="lightbox-content">
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous">&#10094;</button>
        <button class="lightbox-next" aria-label="Next">&#10095;</button>
        <div class="lightbox-media"></div>
      </div>
    `;
    document.body.appendChild(this.lightbox);

    // Add lightbox styles
    const style = document.createElement('style');
    style.textContent = `
      .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease;
      }
      .lightbox.active {
        opacity: 1;
        visibility: visible;
      }
      .lightbox-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.92);
        backdrop-filter: blur(10px);
      }
      .lightbox-content {
        position: relative;
        z-index: 1;
        max-width: 90vw;
        max-height: 85vh;
      }
      .lightbox-media img,
      .lightbox-media video {
        max-width: 90vw;
        max-height: 85vh;
        border-radius: 12px;
        object-fit: contain;
      }
      .lightbox-close {
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 2rem;
        background: none;
        border: none;
        cursor: pointer;
        opacity: 0.7;
        transition: 0.2s;
        padding: 5px 10px;
      }
      .lightbox-close:hover { opacity: 1; }
      .lightbox-prev, .lightbox-next {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        color: white;
        font-size: 1.5rem;
        background: rgba(255,255,255,0.1);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 50%;
        width: 44px;
        height: 44px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: 0.2s;
      }
      .lightbox-prev { left: -60px; }
      .lightbox-next { right: -60px; }
      .lightbox-prev:hover, .lightbox-next:hover {
        background: rgba(233, 30, 99, 0.5);
        border-color: rgba(233, 30, 99, 0.8);
      }
      @media (max-width: 768px) {
        .lightbox-prev { left: 10px; }
        .lightbox-next { right: 10px; }
      }
    `;
    document.head.appendChild(style);
  }

  bindEvents() {
    document.querySelectorAll('.gallery-item').forEach((item, index) => {
      item.addEventListener('click', () => this.open(index));
    });

    this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => this.close());
    this.lightbox.querySelector('.lightbox-overlay').addEventListener('click', () => this.close());
    this.lightbox.querySelector('.lightbox-prev').addEventListener('click', () => this.prev());
    this.lightbox.querySelector('.lightbox-next').addEventListener('click', () => this.next());

    document.addEventListener('keydown', (e) => {
      if (!this.lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });
  }

  open(index) {
    this.items = Array.from(document.querySelectorAll('.gallery-item'));
    this.currentIndex = index;
    this.showItem();
    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.lightbox.classList.remove('active');
    document.body.style.overflow = '';
    const mediaContainer = this.lightbox.querySelector('.lightbox-media');
    mediaContainer.innerHTML = '';
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.showItem();
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.showItem();
  }

  showItem() {
    const item = this.items[this.currentIndex];
    const mediaContainer = this.lightbox.querySelector('.lightbox-media');
    const img = item.querySelector('img');
    const video = item.querySelector('video');

    if (video) {
      mediaContainer.innerHTML = `<video src="${video.src}" controls autoplay muted></video>`;
    } else if (img) {
      mediaContainer.innerHTML = `<img src="${img.src}" alt="${img.alt || ''}">`;
    }
  }
}

/* --- Blog Carousel (Simple Auto-slide) --- */
class SimpleCarousel {
  constructor(container) {
    if (!container) return;
    this.container = container;
    this.cards = container.querySelectorAll('.story-card');
    this.currentIndex = 0;
    // Auto-slide only if needed
  }
}

/* --- Initialize Everything --- */
document.addEventListener('DOMContentLoaded', () => {
  // Gallery lightbox
  new Lightbox();

  // Lazy load images
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // Current year in footer
  const yearEl = document.querySelector('.current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
