/**
 * Stitched Up - Interactive JavaScript Engine (ES6 Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initHeaderNav();
  initScrollAnimations();
  initServiceCardDrawers();
  initBeforeAfterSlider();
  initPriceCalculator();
  initImpactCounters();
  initTestimonialCarousel();
  initBookingModal();
  initFormsAndToast();
});

/* -------------------------------------------------------------------------- */
/* 1. Header Navigation & Mobile Menu                                         */
/* -------------------------------------------------------------------------- */
function initHeaderNav() {
  const header = document.querySelector('.header-nav');
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const navLinks = document.querySelector('.nav-links');

  // Sticky header background transition
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 2. Scroll Reveal Animations (IntersectionObserver)                         */
/* -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver not supported
    animatedElements.forEach(el => el.classList.add('visible'));
  }
}

/* -------------------------------------------------------------------------- */
/* 3. Service Card Interactive Detail Expanders                               */
/* -------------------------------------------------------------------------- */
function initServiceCardDrawers() {
  const toggleBtns = document.querySelectorAll('.card-toggle-details-btn');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target-drawer');
      const drawer = document.getElementById(targetId);

      if (drawer) {
        const isActive = drawer.classList.contains('active');
        drawer.classList.toggle('active');
        btn.querySelector('.toggle-text').textContent = isActive ? 'View What\'s Included ▼' : 'Hide Details ▲';
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 4. Before & After Split Image Comparison Slider                            */
/* -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const container = document.querySelector('.ba-slider-container');
  const beforeImg = document.querySelector('.ba-before');
  const handle = document.querySelector('.ba-handle');

  if (!container || !beforeImg || !handle) return;

  let isDragging = false;

  const updateSliderPosition = (clientX) => {
    const rect = container.getBoundingClientRect();
    let x = clientX - rect.left;

    // Clamp values between 0 and width
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;
    beforeImg.style.width = `${percentage}%`;
    handle.style.left = `${percentage}%`;
    handle.setAttribute('aria-valuenow', Math.round(percentage));
  };

  // Mouse Events
  handle.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isDragging = true;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Events for Mobile
  handle.addEventListener('touchstart', () => {
    isDragging = true;
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging || !e.touches[0]) return;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Keyboard accessibility
  handle.addEventListener('keydown', (e) => {
    const currentWidth = parseFloat(beforeImg.style.width) || 50;
    if (e.key === 'ArrowLeft') {
      const newWidth = Math.max(0, currentWidth - 5);
      beforeImg.style.width = `${newWidth}%`;
      handle.style.left = `${newWidth}%`;
    } else if (e.key === 'ArrowRight') {
      const newWidth = Math.min(100, currentWidth + 5);
      beforeImg.style.width = `${newWidth}%`;
      handle.style.left = `${newWidth}%`;
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Repair Price Estimator Logic                                            */
/* -------------------------------------------------------------------------- */
function initPriceCalculator() {
  const garmentBtns = document.querySelectorAll('[data-calc-group="garment"]');
  const repairBtns = document.querySelectorAll('[data-calc-group="repair"]');
  const priceDisplay = document.getElementById('calc-price-output');
  const timeDisplay = document.getElementById('calc-time-output');
  const complexityDisplay = document.getElementById('calc-complexity-output');

  if (!priceDisplay) return;

  let selectedGarment = 'jeans';
  let selectedRepair = 'sashiko';

  const priceMatrix = {
    jeans: {
      hole: { price: '$25 - $35', time: '2 - 3 Days', complexity: 'Standard' },
      sashiko: { price: '$45 - $65', time: '3 - 5 Days', complexity: 'Artisan Hand-Stitch' },
      zipper: { price: '$30 - $40', time: '1 - 2 Days', complexity: 'Standard Fix' },
      alteration: { price: '$35 - $50', time: '3 - 4 Days', complexity: 'Tailored' }
    },
    jacket: {
      hole: { price: '$35 - $50', time: '3 - 4 Days', complexity: 'Standard' },
      sashiko: { price: '$65 - $95', time: '4 - 6 Days', complexity: 'Artisan Hand-Stitch' },
      zipper: { price: '$45 - $60', time: '2 - 3 Days', complexity: 'Heavy Duty Zip' },
      alteration: { price: '$50 - $80', time: '4 - 5 Days', complexity: 'Tailored' }
    },
    knitwear: {
      hole: { price: '$30 - $45', time: '3 - 4 Days', complexity: 'Invisible Darning' },
      sashiko: { price: '$50 - $70', time: '4 - 5 Days', complexity: 'Visible Embroidery' },
      zipper: { price: '$35 - $45', time: '2 - 3 Days', complexity: 'Knit Re-seam' },
      alteration: { price: '$40 - $60', time: '3 - 5 Days', complexity: 'Custom Re-shape' }
    },
    dress: {
      hole: { price: '$25 - $40', time: '2 - 3 Days', complexity: 'Delicate Seam' },
      sashiko: { price: '$55 - $80', time: '4 - 5 Days', complexity: 'Decorative Stitching' },
      zipper: { price: '$35 - $50', time: '2 - 3 Days', complexity: 'Concealed Zip' },
      alteration: { price: '$45 - $75', time: '3 - 5 Days', complexity: 'Hemming & Fit' }
    }
  };

  function updateEstimate() {
    const data = priceMatrix[selectedGarment]?.[selectedRepair] || { price: '$35 - $50', time: '2-4 Days', complexity: 'Standard' };
    
    // Smooth transition effect for numbers
    priceDisplay.style.opacity = '0';
    setTimeout(() => {
      priceDisplay.textContent = data.price;
      timeDisplay.textContent = data.time;
      complexityDisplay.textContent = data.complexity;
      priceDisplay.style.opacity = '1';
    }, 150);
  }

  garmentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      garmentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGarment = btn.getAttribute('data-value');
      updateEstimate();
    });
  });

  repairBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      repairBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedRepair = btn.getAttribute('data-value');
      updateEstimate();
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Impact Counter Ticker (Count-Up Animation)                              */
/* -------------------------------------------------------------------------- */
function initImpactCounters() {
  const counters = document.querySelectorAll('.impact-number[data-target]');
  if (!counters.length) return;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || '';
    const prefix = counter.getAttribute('data-prefix') || '';
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic formula
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(easeProgress * target);

      counter.textContent = `${prefix}${currentVal.toLocaleString()}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      }
    };

    requestAnimationFrame(update);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  } else {
    counters.forEach(c => animateCounter(c));
  }
}

/* -------------------------------------------------------------------------- */
/* 7. Testimonial Carousel (5 Reviews Support)                                */
/* -------------------------------------------------------------------------- */
function initTestimonialCarousel() {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot-btn');
  let currentIndex = 0;
  let autoplayTimer = null;

  if (!cards.length || !dots.length) return;

  function showSlide(index) {
    cards.forEach((c, i) => {
      c.classList.toggle('active', i === index);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
      d.setAttribute('aria-selected', i === index);
    });
    currentIndex = index;
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplayTimer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % cards.length;
      showSlide(nextIndex);
    }, 6000);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();
}

/* -------------------------------------------------------------------------- */
/* 8. Interactive Booking Modal                                               */
/* -------------------------------------------------------------------------- */
function initBookingModal() {
  const overlay = document.getElementById('booking-modal');
  const openBtns = document.querySelectorAll('[data-open-modal]');
  const closeBtns = document.querySelectorAll('[data-close-modal]');
  const serviceSelect = document.getElementById('modal-service-select');

  if (!overlay) return;

  function openModal(serviceName = '') {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
    }
  }

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openModal(service);
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 9. Forms & Toast Notifications                                             */
/* -------------------------------------------------------------------------- */
function initFormsAndToast() {
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  window.showToast = (msg = 'Action completed successfully!') => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  };

  // Booking Modal Form
  const bookingForm = document.getElementById('repair-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const modal = document.getElementById('booking-modal');
      if (modal) modal.classList.remove('active');
      document.body.style.overflow = '';

      showToast('✨ Repair request submitted! We will contact you within 24 hours.');
      bookingForm.reset();
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('🌿 Thank you for joining our sustainable mending community!');
      newsletterForm.reset();
    });
  }
}
