/* ===================================
   NAVBAR CONTROLLER
   Capital Runners Gandhinagar
   =================================== */

class NavbarController {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.navLinks = document.querySelector('.nav-links');
    this.navToggle = document.querySelector('.nav-toggle');
    this.overlay = document.querySelector('.mobile-overlay');
    this.lastScroll = 0;

    this.init();
  }

  init() {
    // Scroll handler for sticky navbar
    window.addEventListener('scroll', () => this.handleScroll());

    // Mobile menu toggle
    if (this.navToggle) {
      this.navToggle.addEventListener('click', () => this.toggleMenu());
    }

    // Close menu on overlay click
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.closeMenu());
    }

    // Close menu on link click
    if (this.navLinks) {
      this.navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => this.closeMenu());
      });
    }

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeMenu();
    });

    // Set active link
    this.setActiveLink();
  }

  handleScroll() {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }

    this.lastScroll = currentScroll;
  }

  toggleMenu() {
    const isOpen = this.navLinks.classList.contains('open');
    if (isOpen) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu() {
    this.navLinks.classList.add('open');
    this.navToggle.classList.add('open');
    if (this.overlay) this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.navLinks.classList.remove('open');
    this.navToggle.classList.remove('open');
    if (this.overlay) this.overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  setActiveLink() {
    const currentPath = window.location.pathname;
    const links = this.navLinks?.querySelectorAll('a') || [];
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '/' && href === 'index.html') || currentPath.endsWith(href)) {
        link.classList.add('active');
      }
    });
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new NavbarController();
});
