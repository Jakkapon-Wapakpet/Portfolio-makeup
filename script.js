document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. CUSTOM CURSOR FUNCTIONALITY (Desktop Only)
  // ==========================================
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursor-dot');
  
  if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });

    // Add hover effects for buttons, links, etc.
    const hoverables = document.querySelectorAll('.hover-link, button, a, select, input, textarea, [role="button"]');
    hoverables.forEach(elem => {
      elem.addEventListener('mouseenter', () => {
        cursor.style.width = '48px';
        cursor.style.height = '48px';
        cursor.style.backgroundColor = 'rgba(212, 175, 55, 0.08)';
        cursor.style.borderColor = '#D4AF37';
        cursorDot.style.backgroundColor = '#301F12';
      });
      elem.addEventListener('mouseleave', () => {
        cursor.style.width = '24px';
        cursor.style.height = '24px';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.borderColor = '#D4AF37';
        cursorDot.style.backgroundColor = '#D4AF37';
      });
    });
  }

  // ==========================================
  // 2. STICKY NAV BACKGROUND SHIFT
  // ==========================================
  const header = document.getElementById('main-header');
  const brandText = document.getElementById('brand-logo-text');
  const brandSub = document.getElementById('brand-logo-sub');
  const navLinks = document.getElementById('nav-links-container');
  const hamburger1 = document.getElementById('hamburger-line-1');
  const hamburger2 = document.getElementById('hamburger-line-2');
  const hamburger3 = document.getElementById('hamburger-line-3');
  
  const updateNavStyle = () => {
    if (window.scrollY > 80) {
      header.classList.remove('bg-transparent', 'border-transparent', 'py-6');
      header.classList.add('bg-cream-100/95', 'backdrop-blur-md', 'border-brown-200/60', 'py-3.5', 'shadow-sm');
      
      brandText.classList.remove('text-white');
      brandText.classList.add('text-brown-950');
      brandSub.classList.remove('text-cream-200');
      brandSub.classList.add('text-brown-600');
      
      navLinks.classList.remove('text-white');
      navLinks.classList.add('text-brown-950');
      
      if (hamburger1 && hamburger2 && hamburger3) {
        hamburger1.classList.remove('bg-white');
        hamburger1.classList.add('bg-brown-950');
        hamburger2.classList.remove('bg-white');
        hamburger2.classList.add('bg-brown-950');
        hamburger3.classList.remove('bg-white');
        hamburger3.classList.add('bg-brown-950');
      }
    } else {
      header.classList.remove('bg-cream-100/95', 'backdrop-blur-md', 'border-brown-200/60', 'py-3.5', 'shadow-sm');
      header.classList.add('bg-transparent', 'border-transparent', 'py-6');
      
      brandText.classList.remove('text-brown-950');
      brandText.classList.add('text-white');
      brandSub.classList.remove('text-brown-600');
      brandSub.classList.add('text-cream-200');
      
      navLinks.classList.remove('text-brown-950');
      navLinks.classList.add('text-white');
      
      if (hamburger1 && hamburger2 && hamburger3) {
        hamburger1.classList.remove('bg-brown-950');
        hamburger1.classList.add('bg-white');
        hamburger2.classList.remove('bg-brown-950');
        hamburger2.classList.add('bg-white');
        hamburger3.classList.remove('bg-brown-950');
        hamburger3.classList.add('bg-white');
      }
    }
  };

  window.addEventListener('scroll', updateNavStyle);
  updateNavStyle(); // Run initially on load

  // ==========================================
  // 3. MOBILE MENU TOGGLE
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMenu = () => {
    mobileMenuBtn.classList.toggle('open');
    const isOpen = mobileMenuBtn.classList.contains('open');
    if (isOpen) {
      mobileNav.classList.remove('opacity-0', 'pointer-events-none');
      mobileNav.classList.add('opacity-100', 'pointer-events-auto');
      document.body.classList.add('overflow-hidden'); // Lock scroll when menu is open
    } else {
      mobileNav.classList.remove('opacity-100', 'pointer-events-auto');
      mobileNav.classList.add('opacity-0', 'pointer-events-none');
      document.body.classList.remove('overflow-hidden');
    }
  };

  mobileMenuBtn.addEventListener('click', toggleMenu);
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenuBtn.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // ==========================================
  // 4. PORTFOLIO FILTERING SYSTEM
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active styles from all buttons
      filterBtns.forEach(b => {
        b.classList.remove('border-gold-500', 'text-gold-600', 'font-semibold');
        b.classList.add('border-transparent', 'text-charcoal-700', 'font-medium');
      });

      // Add active styles to clicked button
      btn.classList.add('border-gold-500', 'text-gold-600', 'font-semibold');
      btn.classList.remove('border-transparent', 'text-charcoal-700', 'font-medium');

      const categoryFilter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (categoryFilter === 'all' || itemCategory === categoryFilter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==========================================
  // 5. LIGHTBOX FUNCTIONALITY (With Navigation)
  // ==========================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCta = document.getElementById('lightbox-cta');
  
  let currentItemIndex = 0;
  let activeItems = Array.from(galleryItems); // Items that match current filter

  const getActiveItems = () => {
    // Filter items dynamically based on active filter button
    const activeFilter = document.querySelector('.filter-btn.font-semibold').getAttribute('data-filter');
    return Array.from(galleryItems).filter(item => {
      return activeFilter === 'all' || item.getAttribute('data-category') === activeFilter;
    });
  };

  const updateLightboxContent = (index) => {
    const item = activeItems[index];
    if (!item) return;
    
    const src = item.getAttribute('data-src');
    const category = item.querySelector('span').innerText;
    const title = item.getAttribute('data-title');
    const desc = item.getAttribute('data-desc');
    
    lightboxImg.setAttribute('src', src);
    lightboxCategory.innerText = category;
    lightboxTitle.innerText = title;
    lightboxDesc.innerText = desc;
    
    // Setup CTA service autofill logic
    const rawCat = item.getAttribute('data-category');
    let serviceValue = '';
    if (rawCat === 'bridal') serviceValue = 'bridal';
    else if (rawCat === 'editorial') serviceValue = 'editorial';
    else if (rawCat === 'special-events') serviceValue = 'event';
    else if (rawCat === 'natural-glam') serviceValue = 'event'; // Map to event glam
    
    lightboxCta.setAttribute('href', '#contact');
    lightboxCta.onclick = () => {
      lightbox.classList.add('opacity-0', 'pointer-events-none');
      if (serviceValue) {
        document.getElementById('service').value = serviceValue;
      }
    };
  };

  // Open Lightbox
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      activeItems = getActiveItems();
      currentItemIndex = activeItems.indexOf(item);
      
      updateLightboxContent(currentItemIndex);
      
      lightbox.classList.remove('opacity-0', 'pointer-events-none');
      document.body.classList.add('overflow-hidden');
    });
  });

  // Close Lightbox
  const closeLightbox = () => {
    lightbox.classList.add('opacity-0', 'pointer-events-none');
    document.body.classList.remove('overflow-hidden');
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Prev & Next Buttons
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentItemIndex = (currentItemIndex - 1 + activeItems.length) % activeItems.length;
    updateLightboxContent(currentItemIndex);
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentItemIndex = (currentItemIndex + 1) % activeItems.length;
    updateLightboxContent(currentItemIndex);
  });

  // Keyboard Controls
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('pointer-events-none')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        currentItemIndex = (currentItemIndex + 1) % activeItems.length;
        updateLightboxContent(currentItemIndex);
      }
      if (e.key === 'ArrowLeft') {
        currentItemIndex = (currentItemIndex - 1 + activeItems.length) % activeItems.length;
        updateLightboxContent(currentItemIndex);
      }
    }
  });

  // ==========================================
  // 6. SERVICES INQUIRE BUTTON PRE-SELECTS FORM
  // ==========================================
  const serviceBtns = document.querySelectorAll('.service-inquire-btn');
  const serviceSelect = document.getElementById('service');

  serviceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceType = btn.getAttribute('data-service');
      
      if (serviceSelect && serviceType) {
        serviceSelect.value = serviceType;
        // Scroll smoothly to contact section
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ==========================================
  // 7. TESTIMONIAL CAROUSEL SLIDER
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (index) => {
    // Handle wrapping
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    // Hide all slides
    slides.forEach(slide => {
      slide.classList.remove('opacity-100');
      slide.classList.add('opacity-0', 'pointer-events-none');
    });

    // Update dots styling
    dots.forEach(dot => {
      dot.classList.remove('bg-gold-500');
      dot.classList.add('bg-cream-300');
    });

    // Show target slide
    slides[currentSlide].classList.add('opacity-100');
    slides[currentSlide].classList.remove('opacity-0', 'pointer-events-none');
    dots[currentSlide].classList.add('bg-gold-500');
    dots[currentSlide].classList.remove('bg-cream-300');
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  const startSlideShow = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 7000); // Shift every 7 seconds
  };

  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    startSlideShow(); // Reset timer on click
  });

  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    startSlideShow(); // Reset timer on click
  });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-slide'));
      showSlide(index);
      startSlideShow(); // Reset timer on click
    });
  });

  // Initialize slideshow
  startSlideShow();

  // ==========================================
  // 8. CONTACT FORM HANDLER WITH CUSTOM TOAST
  // ==========================================
  const form = document.getElementById('booking-form');
  const toast = document.getElementById('toast');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animate button out or show status (simple mockup)
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerText;
    submitBtn.disabled = true;
    submitBtn.innerText = 'Sending Inquiry...';

    setTimeout(() => {
      // Success Response simulation
      submitBtn.disabled = false;
      submitBtn.innerText = originalText;
      form.reset();

      // Show Success Toast
      toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
      toast.classList.add('translate-y-0', 'opacity-100');

      // Auto-hide toast after 5 seconds
      setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
      }, 5000);
      
    }, 1200);
  });

  // ==========================================
  // 9. BEFORE/AFTER SLIDER INTERACTIVE CONTROL
  // ==========================================
  const baRange = document.getElementById('ba-range');
  const baSlider = document.getElementById('ba-slider');
  if (baRange && baSlider) {
    baRange.addEventListener('input', (e) => {
      baSlider.style.setProperty('--position', `${e.target.value}%`);
    });
  }

  // ==========================================
  // 10. SCROLL REVEAL (Intersection Observer)
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.1, // Trigger when 10% of element is in viewport
    rootMargin: '0px 0px -50px 0px' // Offset slightly
  });

  reveals.forEach(rev => {
    revealObserver.observe(rev);
  });

});
