/* ==========================================================================
   LERICK FASHION - INTERACTIVE JAVASCRIPT & THEME SYSTEM
   ========================================================================== */

// 0. Centralized Theme State & Initialization
const ThemeManager = {
  STORAGE_KEY: 'lerick-theme',

  getStoredTheme() {
    return localStorage.getItem(this.STORAGE_KEY);
  },

  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'dark';
  },

  getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || this.getStoredTheme() || this.getSystemTheme();
  },

  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.STORAGE_KEY, theme);
    this.updateToggleUI(theme);
  },

  toggleTheme() {
    const nextTheme = this.getCurrentTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme);
  },

  updateToggleUI(theme) {
    const isDark = theme === 'dark';
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');

    toggleBtns.forEach(btn => {
      const icon = btn.querySelector('.theme-icon');
      const textSpan = btn.querySelector('.theme-toggle-text');

      if (icon) {
        icon.className = `theme-icon fa-solid ${isDark ? 'fa-sun text-amber-400' : 'fa-moon text-amber-600'} transition-transform duration-300`;
      }
      if (textSpan) {
        textSpan.innerText = isDark ? 'Light Mode' : 'Dark Mode';
      }
      btn.setAttribute('aria-label', `Switch to ${isDark ? 'Light' : 'Dark'} Mode`);
      btn.setAttribute('title', `Switch to ${isDark ? 'Light' : 'Dark'} Mode`);
    });
  },

  init() {
    const initialTheme = this.getStoredTheme() || this.getSystemTheme();
    document.documentElement.setAttribute('data-theme', initialTheme);
    this.updateToggleUI(initialTheme);

    // Bind click events to all theme toggles
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.theme-toggle-btn');
      if (btn) {
        e.preventDefault();
        this.toggleTheme();
      }
    });

    // Listen for system theme changes if user hasn't explicitly chosen
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!this.getStoredTheme()) {
        this.setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }
};

// Initialize Theme Immediately
ThemeManager.init();

document.addEventListener('DOMContentLoaded', () => {
  // Re-sync toggle UI after DOM is ready
  ThemeManager.updateToggleUI(ThemeManager.getCurrentTheme());

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeMenuBtn = document.getElementById('close-menu-btn');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.remove('hidden');
      mobileNav.classList.add('flex');
    });
  }

  if (closeMenuBtn && mobileNav) {
    closeMenuBtn.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      mobileNav.classList.remove('flex');
    });
  }

  // Close mobile nav on link click
  document.querySelectorAll('#mobile-nav a:not(.theme-toggle-btn)').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav) {
        mobileNav.classList.add('hidden');
        mobileNav.classList.remove('flex');
      }
    });
  });

  // 2. Navbar Scroll Style Adjustment
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('py-2', 'shadow-lg');
        header.classList.remove('py-2.5');
      } else {
        header.classList.remove('py-2', 'shadow-lg');
        header.classList.add('py-2.5');
      }
    });
  }

  // 3. Scroll Reveal Animation (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Interactive Before & After Slider
  const baContainer = document.querySelector('.ba-container');
  if (baContainer) {
    const overlay = baContainer.querySelector('.ba-overlay');
    const overlayImg = overlay ? overlay.querySelector('img') : null;
    const handle = baContainer.querySelector('.ba-slider-handle');
    let isDragging = false;

    function updateSlider(x) {
      const rect = baContainer.getBoundingClientRect();
      let position = x - rect.left;
      
      if (position < 0) position = 0;
      if (position > rect.width) position = rect.width;
      
      const percentage = (position / rect.width) * 100;
      if (overlay) overlay.style.width = `${percentage}%`;
      if (handle) handle.style.left = `${percentage}%`;
      if (overlayImg) overlayImg.style.width = `${rect.width}px`;
    }

    function resizeOverlayImg() {
      const rect = baContainer.getBoundingClientRect();
      if (overlayImg) {
        overlayImg.style.width = `${rect.width}px`;
      }
    }
    resizeOverlayImg();
    window.addEventListener('resize', resizeOverlayImg);

    const startDrag = (e) => {
      isDragging = true;
      const pageX = e.touches ? e.touches[0].pageX : e.pageX;
      updateSlider(pageX);
    };

    const stopDrag = () => {
      isDragging = false;
    };

    const doDrag = (e) => {
      if (!isDragging) return;
      const pageX = e.touches ? e.touches[0].pageX : e.pageX;
      updateSlider(pageX);
    };

    baContainer.addEventListener('mousedown', startDrag);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('mousemove', doDrag);

    baContainer.addEventListener('touchstart', startDrag);
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('touchmove', doDrag);
  }

  // 5. Shop Category Filter (Shop Page)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const shopItems = document.querySelectorAll('.shop-item');

  if (filterBtns.length > 0 && shopItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');

        filterBtns.forEach(b => {
          b.classList.remove('bg-amber-500', 'text-black', 'font-bold', 'active-filter');
          b.classList.add('bg-zinc-800', 'text-amber-200');
        });

        btn.classList.remove('bg-zinc-800', 'text-amber-200');
        btn.classList.add('bg-amber-500', 'text-black', 'font-bold', 'active-filter');

        shopItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (category === 'all' || itemCat === category) {
            item.style.display = 'flex';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // 6. Custom Order Modal Logic (Shop & Home Pages)
  const orderModal = document.getElementById('order-modal');
  const openModalBtns = document.querySelectorAll('.open-order-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalItemTitle = document.getElementById('modal-item-title');
  const orderForm = document.getElementById('order-form');

  if (openModalBtns.length > 0 && orderModal) {
    openModalBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const itemTitle = btn.getAttribute('data-title') || 'Bespoke Custom Apparel';
        if (modalItemTitle) modalItemTitle.innerText = itemTitle;
        orderModal.classList.remove('hidden');
        orderModal.classList.add('flex');
      });
    });
  }

  if (closeModalBtn && orderModal) {
    closeModalBtn.addEventListener('click', () => {
      orderModal.classList.add('hidden');
      orderModal.classList.remove('flex');
    });

    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) {
        orderModal.classList.add('hidden');
        orderModal.classList.remove('flex');
      }
    });
  }

  // 7. Order Form Submit to WhatsApp
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const title = modalItemTitle ? modalItemTitle.innerText : 'Bespoke Styling Session';
      const name = document.getElementById('order-name')?.value || 'Valued Client';
      const phone = document.getElementById('order-phone')?.value || 'Not provided';
      const styleType = document.getElementById('order-style')?.value || title;
      const notes = document.getElementById('order-notes')?.value || 'Standard bespoke tailoring';

      const whatsappNumber = '2348148581058';
      const textMessage = `Hello Lerick Fashion! 👋%0A%0AI would like to place an order / book a styling session:%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Outfit/Service:* ${encodeURIComponent(styleType)}%0A*Notes/Measurements:* ${encodeURIComponent(notes)}%0A%0AThank you!`;

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${textMessage}`;
      window.open(whatsappUrl, '_blank');
      
      if (orderModal) {
        orderModal.classList.add('hidden');
        orderModal.classList.remove('flex');
      }
    });
  }

  // 8. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-header');
  if (faqItems.length > 0) {
    faqItems.forEach(faq => {
      faq.addEventListener('click', () => {
        const body = faq.nextElementSibling;
        const icon = faq.querySelector('.faq-icon');
        
        if (body.classList.contains('hidden')) {
          body.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        } else {
          body.classList.add('hidden');
          if (icon) icon.style.transform = 'rotate(0deg)';
        }
      });
    });
  }
});
