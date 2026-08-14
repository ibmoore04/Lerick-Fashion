/* ==========================================================================
   LERICK FASHION - INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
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
  document.querySelectorAll('#mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav) {
        mobileNav.classList.add('hidden');
        mobileNav.classList.remove('flex');
      }
    });
  });

  // 2. Navbar Background Blur on Scroll
  const header = document.getElementById('main-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('bg-black/90', 'border-b', 'border-gold-500/20', 'py-3');
        header.classList.remove('py-5');
      } else {
        header.classList.remove('bg-black/90', 'border-b', 'border-gold-500/20', 'py-3');
        header.classList.add('py-5');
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
    // Fallback if IntersectionObserver not supported
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // 4. Interactive Before & After Slider
  const baContainer = document.querySelector('.ba-container');
  if (baContainer) {
    const overlay = baContainer.querySelector('.ba-overlay');
    const overlayImg = overlay.querySelector('img');
    const handle = baContainer.querySelector('.ba-slider-handle');
    let isDragging = false;

    function updateSlider(x) {
      const rect = baContainer.getBoundingClientRect();
      let position = x - rect.left;
      
      if (position < 0) position = 0;
      if (position > rect.width) position = rect.width;
      
      const percentage = (position / rect.width) * 100;
      overlay.style.width = `${percentage}%`;
      handle.style.left = `${percentage}%`;
      if (overlayImg) {
        overlayImg.style.width = `${rect.width}px`;
      }
    }

    // Set initial image width on resize
    function resizeOverlayImg() {
      const rect = baContainer.getBoundingClientRect();
      if (overlayImg) {
        overlayImg.style.width = `${rect.width}px`;
      }
    }
    resizeOverlayImg();
    window.addEventListener('resize', resizeOverlayImg);

    // Event Listeners for Dragging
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
        filterBtns.forEach(b => {
          b.classList.remove('bg-amber-500', 'text-black', 'font-bold');
          b.classList.add('bg-zinc-900', 'text-amber-200', 'hover:bg-zinc-800');
        });

        btn.classList.remove('bg-zinc-900', 'text-amber-200', 'hover:bg-zinc-800');
        btn.classList.add('bg-amber-500', 'text-black', 'font-bold');

        const category = btn.getAttribute('data-filter');

        shopItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (category === 'all' || itemCat === category) {
            item.style.display = 'block';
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
