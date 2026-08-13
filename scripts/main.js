/**
 * Stitched Up - Interactive JavaScript Engine (ES6 Vanilla JS)
 * High-performance, accessible, dependency-free interactive engine.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initHeaderNav();
  initScrollAnimations();
  initServiceCardDrawers();
  initBeforeAfterSlider();
  initBeforeAfterTabs();
  initGarmentPhotoUpload();
  initPriceCalculator();
  initImpactCounters();
  initTestimonialCarousel();
  initFAQAccordion();
  initBookingModal();
  initFormsAndToast();
});

// Global state for garment photo attachment
let currentGarmentPhoto = null;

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
/* 4. Before & After Split Image Comparison Slider & Multi-Tab Selector       */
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

function initBeforeAfterTabs() {
  const tabBtns = document.querySelectorAll('.ba-tab-btn');
  const imgBefore = document.getElementById('ba-img-before');
  const imgAfter = document.getElementById('ba-img-after');
  const badgeBefore = document.getElementById('ba-badge-before');
  const badgeAfter = document.getElementById('ba-badge-after');
  const caption = document.getElementById('ba-category-caption');
  const beforeContainer = document.querySelector('.ba-before');
  const handle = document.querySelector('.ba-handle');

  if (!tabBtns.length || !imgBefore || !imgAfter) return;

  const categoryData = {
    sashiko: {
      beforeSrc: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1200&auto=format&fit=crop',
      beforeBadge: 'Before: Damaged Denim',
      afterSrc: '/assets/images/service_sashiko.png',
      afterBadge: 'After: Sashiko Mended',
      caption: 'Crafted in South Windsor Studio',
      altBefore: 'Torn denim jeans with hole before repair',
      altAfter: 'Detailed Sashiko embroidered denim jacket with white geometric stitching'
    },
    wool: {
      beforeSrc: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop',
      beforeBadge: 'Before: Moth Hole in Wool',
      afterSrc: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
      afterBadge: 'After: Invisible Darning',
      caption: 'Hand-darning & thread color matching',
      altBefore: 'Damaged wool sweater knit with moth holes',
      altAfter: 'Invisibly mended wool knit fabric restored'
    },
    zipper: {
      beforeSrc: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop',
      beforeBadge: 'Before: Broken Zip & Mis-fit',
      afterSrc: '/assets/images/hero_sashiko.png',
      afterBadge: 'After: YKK Swap & Tailored',
      caption: 'Heavy duty metal YKK zipper replacement',
      altBefore: 'Garment with split zipper track before replacement',
      altAfter: 'Perfectly tailored jacket with brand new metal YKK zipper'
    }
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      const data = categoryData[category];
      if (!data) return;

      // Update active tab states & ARIA
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Smooth opacity fade while swapping images
      imgBefore.style.opacity = '0.3';
      imgAfter.style.opacity = '0.3';

      setTimeout(() => {
        imgBefore.src = data.beforeSrc;
        imgBefore.alt = data.altBefore;
        badgeBefore.textContent = data.beforeBadge;

        imgAfter.src = data.afterSrc;
        imgAfter.alt = data.altAfter;
        badgeAfter.textContent = data.afterBadge;

        if (caption) caption.textContent = data.caption;

        imgBefore.style.opacity = '1';
        imgAfter.style.opacity = '1';

        // Reset slider position to 50%
        if (beforeContainer && handle) {
          beforeContainer.style.width = '50%';
          handle.style.left = '50%';
          handle.setAttribute('aria-valuenow', '50');
        }
      }, 150);
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Drag & Drop Garment Photo Upload                                        */
/* -------------------------------------------------------------------------- */
function initGarmentPhotoUpload() {
  const dropzone = document.getElementById('garment-dropzone');
  const fileInput = document.getElementById('garment-photo-input');
  const promptView = document.getElementById('dropzone-prompt');
  const previewView = document.getElementById('dropzone-preview');
  const fileNameDisplay = document.getElementById('file-name-display');
  const removeBtn = document.getElementById('remove-photo-btn');

  if (!dropzone || !fileInput) return;

  // Trigger file selection on dropzone click (except remove button)
  dropzone.addEventListener('click', (e) => {
    if (e.target.closest('#remove-photo-btn')) return;
    fileInput.click();
  });

  // Drag over & leave events
  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('dragover');
    });
  });

  // Handle drop file
  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  });

  // Handle file input change
  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files.length > 0) {
      handleFileSelection(fileInput.files[0]);
    }
  });

  function handleFileSelection(file) {
    if (!file.type.startsWith('image/')) {
      if (window.showToast) window.showToast('⚠️ Please upload an image file (JPG, PNG, WEBP).', 'error');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      if (window.showToast) window.showToast('⚠️ File size exceeds 10MB limit.', 'error');
      return;
    }

    currentGarmentPhoto = file;
    fileNameDisplay.textContent = file.name;
    promptView.classList.add('hidden');
    previewView.classList.remove('hidden');

    if (window.showToast) window.showToast(`📸 Photo "${file.name}" attached! Click Send Photo for Quick Quote below.`);
  }

  // Remove photo action
  if (removeBtn) {
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentGarmentPhoto = null;
      fileInput.value = '';
      promptView.classList.remove('hidden');
      previewView.classList.add('hidden');
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 6. Repair Price Estimator & Quick Quote CTA Logic                          */
/* -------------------------------------------------------------------------- */
function initPriceCalculator() {
  const garmentBtns = document.querySelectorAll('[data-calc-group="garment"]');
  const repairBtns = document.querySelectorAll('[data-calc-group="repair"]');
  const priceDisplay = document.getElementById('calc-price-output');
  const timeDisplay = document.getElementById('calc-time-output');
  const complexityDisplay = document.getElementById('calc-complexity-output');
  const quickQuoteBtn = document.getElementById('btn-quick-quote');

  if (!priceDisplay) return;

  let selectedGarment = 'jeans';
  let selectedRepair = 'sashiko';

  const garmentNames = {
    jeans: 'Jeans / Denim',
    jacket: 'Jacket / Coat',
    knitwear: 'Knitwear / Wool',
    dress: 'Dress / Skirt'
  };

  const repairNames = {
    hole: 'Invisible Hole Repair',
    sashiko: 'Visible Sashiko Mending',
    zipper: 'Zipper Replacement',
    alteration: 'Garment Alterations & Hemming'
  };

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
      garmentBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      selectedGarment = btn.getAttribute('data-value');
      updateEstimate();
    });
  });

  repairBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      repairBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      selectedRepair = btn.getAttribute('data-value');
      updateEstimate();
    });
  });

  // Quick Quote Button CTA: Open pre-filled modal
  if (quickQuoteBtn) {
    quickQuoteBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const currentPrice = priceDisplay.textContent;
      const garmentLabel = garmentNames[selectedGarment] || selectedGarment;
      const repairLabel = repairNames[selectedRepair] || selectedRepair;

      const modal = document.getElementById('booking-modal');
      const serviceSelect = document.getElementById('modal-service-select');
      const notesField = document.getElementById('repair-notes');

      if (!modal) return;

      // Select matching service option
      if (serviceSelect) {
        if (selectedRepair === 'sashiko') {
          serviceSelect.value = 'Visible Sashiko Mending';
        } else if (selectedRepair === 'zipper' || selectedRepair === 'alteration') {
          serviceSelect.value = 'Zippers & Tailoring';
        } else {
          serviceSelect.value = 'Invisible & Denim Mending';
        }
      }

      // Pre-fill repair notes with selected estimate & photo status
      if (notesField) {
        let noteText = `[QUICK QUOTE REQUEST]\nGarment: ${garmentLabel}\nRepair: ${repairLabel}\nEstimated Cost: ${currentPrice} AUD`;
        if (currentGarmentPhoto) {
          noteText += `\nAttached Photo: ${currentGarmentPhoto.name}`;
        }
        notesField.value = noteText;
      }

      // Open Modal
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
}

/* -------------------------------------------------------------------------- */
/* 7. Impact Counter Ticker (Count-Up Animation with Observer)                */
/* -------------------------------------------------------------------------- */
function initImpactCounters() {
  const counters = document.querySelectorAll('.impact-number[data-target]');
  if (!counters.length) return;

  const animateCounter = (counter) => {
    const targetRaw = counter.getAttribute('data-target');
    const target = parseFloat(targetRaw);
    const suffix = counter.getAttribute('data-suffix') || '';
    const prefix = counter.getAttribute('data-prefix') || '';
    const isDecimal = targetRaw.includes('.');
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic formula
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeProgress * target;

      if (isDecimal) {
        counter.textContent = `${prefix}${currentVal.toFixed(1)}${suffix}`;
      } else {
        counter.textContent = `${prefix}${Math.floor(currentVal).toLocaleString()}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        if (isDecimal) {
          counter.textContent = `${prefix}${target.toFixed(1)}${suffix}`;
        } else {
          counter.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
        }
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
    }, { threshold: 0.3 });

    counters.forEach(c => observer.observe(c));
  } else {
    counters.forEach(c => animateCounter(c));
  }
}

/* -------------------------------------------------------------------------- */
/* 8. Testimonial Carousel (5 Reviews Support)                                */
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
/* 9. FAQ Accordion Section Logic                                             */
/* -------------------------------------------------------------------------- */
function initFAQAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const panel = item.querySelector('.faq-panel');
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other FAQ panels for accordion behavior
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherTrigger = otherItem.querySelector('.faq-trigger');
          const otherPanel = otherItem.querySelector('.faq-panel');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.classList.remove('active');
        }
      });

      // Toggle current panel
      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        item.classList.remove('active');
        panel.classList.remove('active');
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        item.classList.add('active');
        panel.classList.add('active');
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 10. Interactive Booking Modal                                              */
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
      // Don't override quick quote button handler
      if (btn.id === 'btn-quick-quote') return;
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
/* 11. Forms, Validation & Toast Feedback Notifications                        */
/* -------------------------------------------------------------------------- */
function initFormsAndToast() {
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');

  window.showToast = (msg = 'Action completed successfully!', type = 'success') => {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = msg;

    if (type === 'error') {
      toast.classList.add('toast-error');
    } else {
      toast.classList.remove('toast-error');
    }

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  };

  // Booking Modal Form
  const bookingForm = document.getElementById('repair-booking-form');
  const bookingSubmitBtn = document.getElementById('booking-submit-btn');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('full-name')?.value.trim();
      const email = document.getElementById('email-address')?.value.trim();
      const phone = document.getElementById('phone-number')?.value.trim();

      // Form validation check
      if (!name || !email || !phone) {
        showToast('⚠️ Please fill out all required fields marked with *', 'error');
        return;
      }

      if (!email.includes('@') || !email.includes('.')) {
        showToast('⚠️ Please enter a valid email address.', 'error');
        return;
      }

      // Show loading button state
      if (bookingSubmitBtn) {
        bookingSubmitBtn.disabled = true;
        bookingSubmitBtn.textContent = 'Submitting Request...';
      }

      setTimeout(() => {
        const modal = document.getElementById('booking-modal');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';

        if (bookingSubmitBtn) {
          bookingSubmitBtn.disabled = false;
          bookingSubmitBtn.textContent = 'Confirm Booking Request';
        }

        showToast('✨ Repair request submitted! We will contact you within 24 hours.');
        bookingForm.reset();
        currentGarmentPhoto = null;
      }, 600);
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const emailVal = emailInput?.value.trim();

      if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
        showToast('⚠️ Please enter a valid email address.', 'error');
        return;
      }

      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Joining...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Join';
        }
        showToast('🌿 Thank you for joining our sustainable mending community!');
        newsletterForm.reset();
      }, 500);
    });
  }
}
