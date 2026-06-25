/* ============================================
   ISABELA MOURA · NAIL DESIGNER
   script.js — Interactions & Animations
   ============================================ */

'use strict';

/* ---- LOADER ---- */
(function initLoader() {
  document.body.classList.add('loading');
  window.addEventListener('load', function () {
    var loader = document.getElementById('loader');
    setTimeout(function () {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
    }, 1800);
  });
})();

/* ---- HEADER SCROLL ---- */
(function initHeader() {
  var header = document.getElementById('header');
  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ---- MOBILE MENU ---- */
(function initMobileMenu() {
  var hamburger = document.getElementById('hamburger');
  var navMobile = document.getElementById('nav-mobile');
  var mobileLinks = document.querySelectorAll('.mobile-link');

  function openMenu() {
    hamburger.classList.add('open');
    navMobile.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navMobile.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    if (hamburger.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });
})();

/* ---- SMOOTH SCROLL ---- */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var headerH = document.getElementById('header').offsetHeight;
        var targetY = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });
})();

/* ---- SCROLL REVEAL ---- */
(function initReveal() {
  var elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (!elements.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        var el = entry.target;
        var delay = el.dataset.delay || 0;
        setTimeout(function () {
          el.classList.add('visible');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  /* Stagger cards in grids */
  var grids = document.querySelectorAll('.services-grid, .benefits-grid, .testimonials-grid, .sobre-diferenciais');
  grids.forEach(function (grid) {
    var cards = grid.querySelectorAll('.reveal');
    cards.forEach(function (card, idx) {
      card.dataset.delay = idx * 80;
    });
  });

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ---- PARTICLES ---- */
(function initParticles() {
  var container = document.getElementById('particles');
  if (!container) return;

  var count = 22;
  for (var i = 0; i < count; i++) {
    var p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = [
      'left:' + (Math.random() * 100) + '%',
      'top:' + (Math.random() * 100) + '%',
      'width:' + (Math.random() * 3 + 1.5) + 'px',
      'height:' + (Math.random() * 3 + 1.5) + 'px',
      'animation-duration:' + (Math.random() * 8 + 6) + 's',
      'animation-delay:' + (Math.random() * 8) + 's',
      'opacity:0'
    ].join(';');
    container.appendChild(p);
  }
})();

/* ---- GALLERY ---- */
(function initGallery() {
  var track = document.getElementById('galleryTrack');
  var prevBtn = document.getElementById('galleryPrev');
  var nextBtn = document.getElementById('galleryNext');
  var dotsContainer = document.getElementById('galleryDots');
  var lightbox = document.getElementById('lightbox');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxContent = document.getElementById('lightboxContent');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');

  if (!track) return;

  var items = track.querySelectorAll('.gallery-item');
  var total = items.length;
  var current = 0;
  var itemsVisible = getItemsVisible();
  var maxIndex = Math.max(0, total - itemsVisible);
  var lightboxIndex = 0;
  var isDragging = false;
  var startX = 0;
  var dragDelta = 0;

  function getItemsVisible() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    if (window.innerWidth <= 1024) return 3;
    return 4;
  }

  function getItemWidth() {
    if (!items[0]) return 280;
    return items[0].offsetWidth + 20;
  }

  function updateTrack(animated) {
    if (animated === false) {
      track.style.transition = 'none';
    } else {
      track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }
    track.style.transform = 'translateX(-' + (current * getItemWidth()) + 'px)';
    updateDots();
    updateArrows();
  }

  function updateArrows() {
    prevBtn.style.opacity = current === 0 ? '0.4' : '1';
    nextBtn.style.opacity = current >= maxIndex ? '0.4' : '1';
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= maxIndex;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    var dotCount = Math.ceil(total / itemsVisible);
    for (var i = 0; i < dotCount; i++) {
      var dot = document.createElement('button');
      dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ir para grupo ' + (i + 1));
      (function (idx) {
        dot.addEventListener('click', function () {
          current = Math.min(idx * itemsVisible, maxIndex);
          updateTrack();
        });
      })(i);
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    var dots = dotsContainer.querySelectorAll('.gallery-dot');
    var activeGroup = Math.floor(current / itemsVisible);
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === activeGroup);
    });
  }

  prevBtn.addEventListener('click', function () {
    if (current > 0) { current--; updateTrack(); }
  });

  nextBtn.addEventListener('click', function () {
    if (current < maxIndex) { current++; updateTrack(); }
  });

  /* Touch/drag support */
  function onDragStart(e) {
    isDragging = true;
    startX = e.touches ? e.touches[0].clientX : e.clientX;
    track.style.transition = 'none';
    dragDelta = 0;
  }

  function onDragMove(e) {
    if (!isDragging) return;
    var x = e.touches ? e.touches[0].clientX : e.clientX;
    dragDelta = x - startX;
    track.style.transform = 'translateX(' + (-current * getItemWidth() + dragDelta) + 'px)';
  }

  function onDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    if (dragDelta < -60 && current < maxIndex) current++;
    else if (dragDelta > 60 && current > 0) current--;
    updateTrack();
  }

  track.addEventListener('mousedown', onDragStart);
  track.addEventListener('touchstart', onDragStart, { passive: true });
  window.addEventListener('mousemove', onDragMove);
  window.addEventListener('touchmove', onDragMove, { passive: true });
  window.addEventListener('mouseup', onDragEnd);
  window.addEventListener('touchend', onDragEnd);

  /* Click to open lightbox */
  items.forEach(function (item, idx) {
    item.addEventListener('click', function () {
      if (Math.abs(dragDelta) > 5) return;
      openLightbox(idx);
    });
  });

  /* Lightbox */
  function openLightbox(idx) {
    lightboxIndex = idx;
    renderLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderLightbox() {
    var item = items[lightboxIndex];
    var clone = item.querySelector('.gallery-placeholder').cloneNode(true);
    clone.style.cssText = 'width:320px;height:420px;border-radius:16px;font-size:1.2em;';
    lightboxContent.innerHTML = '';
    lightboxContent.appendChild(clone);
  }

  lightboxClose.addEventListener('click', closeLightbox);

  lightboxPrev.addEventListener('click', function () {
    lightboxIndex = (lightboxIndex - 1 + total) % total;
    renderLightbox();
  });

  lightboxNext.addEventListener('click', function () {
    lightboxIndex = (lightboxIndex + 1) % total;
    renderLightbox();
  });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { lightboxIndex = (lightboxIndex - 1 + total) % total; renderLightbox(); }
    if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % total; renderLightbox(); }
  });

  /* Keyboard gallery navigation */
  document.addEventListener('keydown', function (e) {
    if (lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft' && current > 0) { current--; updateTrack(); }
    if (e.key === 'ArrowRight' && current < maxIndex) { current++; updateTrack(); }
  });

  /* Resize handler */
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      itemsVisible = getItemsVisible();
      maxIndex = Math.max(0, total - itemsVisible);
      current = Math.min(current, maxIndex);
      buildDots();
      updateTrack(false);
    }, 200);
  });

  /* Init */
  buildDots();
  updateTrack(false);
})();

/* ---- FAQ ACCORDION ---- */
(function initFAQ() {
  var items = document.querySelectorAll('.faq-item');

  items.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      /* Close all */
      items.forEach(function (i) { i.classList.remove('open'); });
      /* Toggle current */
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ---- BACK TO TOP ---- */
(function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ---- ACTIVE NAV LINK ON SCROLL ---- */
(function initActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();

/* ---- PARALLAX HERO ---- */
(function initParallax() {
  var heroGradient = document.querySelector('.hero-gradient');
  if (!heroGradient) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroGradient.style.transform = 'translateY(' + scrolled * 0.25 + 'px)';
    }
  }, { passive: true });
})();

/* ---- SERVICE CARDS TILT ---- */
(function initTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth < 768) return;

  var cards = document.querySelectorAll('.service-card, .testimonial-card');

  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var cx = rect.width / 2;
      var cy = rect.height / 2;
      var rotateX = ((y - cy) / cy) * -4;
      var rotateY = ((x - cx) / cx) * 4;
      card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });
})();

/* ---- COUNTER ANIMATION ---- */
(function initCounters() {
  var stats = document.querySelectorAll('.stat strong');
  var animated = false;

  function animateValue(el, end, suffix, duration) {
    var start = 0;
    var isFloat = end % 1 !== 0;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var value = progress * end;
      el.textContent = (isFloat ? value.toFixed(1) : Math.floor(value)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  var observer = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      stats.forEach(function (stat) {
        var text = stat.textContent.trim();
        var match = text.match(/^([\d.]+)(.*)$/);
        if (match) {
          var num = parseFloat(match[1]);
          var suffix = match[2] || '';
          animateValue(stat, num, suffix, 1400);
        }
      });
    }
  }, { threshold: 0.5 });

  var heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
})();

/* ---- SHIMMER ON GOLD ELEMENTS ---- */
(function initShimmer() {
  var goldEls = document.querySelectorAll('.btn-primary, .nav-cta');
  goldEls.forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      el.style.backgroundSize = '200% 100%';
      el.style.animation = 'shimmer 0.7s linear';
    });
    el.addEventListener('animationend', function () {
      el.style.animation = '';
    });
  });
})();

/* ---- TYPING SUBTITLE EFFECT ---- */
(function initTypingEffect() {
  var badge = document.querySelector('.hero-badge');
  if (!badge) return;

  var originalText = badge.textContent.trim();
  var phrases = [
    '✦ Nail Designer Certificada',
    '✦ Especialista em Gel',
    '✦ Mais de 2.000 clientes',
    '✦ Nail Designer Certificada'
  ];
  var phraseIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typingSpeed = 65;
  var pauseTime = 2200;
  var started = false;

  function type() {
    var phrase = phrases[phraseIndex];
    if (!isDeleting) {
      badge.textContent = phrase.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === phrase.length) {
        isDeleting = true;
        setTimeout(type, pauseTime);
        return;
      }
    } else {
      badge.textContent = phrase.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(type, isDeleting ? typingSpeed / 2 : typingSpeed);
  }

  /* Start after loader */
  setTimeout(function () {
    type();
  }, 2400);
})();

/* ---- INIT COMPLETE LOG ---- */
console.log('%c✦ Isabela Moura · Nail Designer', 'color:#D4AF7A;font-size:14px;font-weight:bold;');
console.log('%cSite carregado com sucesso.', 'color:#C9956A;font-size:11px;');