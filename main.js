(function () {
  'use strict';

  /* ---------------------------------------------------------
     Header: solid background once scrolled past hero
  --------------------------------------------------------- */
  var header = document.getElementById('siteHeader');

  function updateHeaderState() {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ---------------------------------------------------------
     Mobile nav toggle
  --------------------------------------------------------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');

  function closeNav() {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  function openNav() {
    mainNav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  }

  navToggle.addEventListener('click', function () {
    var isOpen = mainNav.classList.contains('is-open');
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Close menu when a link is tapped (mobile)
  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      closeNav();
    }
  });

  // If resized back to desktop width while menu is open, reset state
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && mainNav.classList.contains('is-open')) {
      closeNav();
    }
  });

  /* ---------------------------------------------------------
     Gallery lightbox
  --------------------------------------------------------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  var galleryItems = document.querySelectorAll('.gallery-item');
  var lastFocused = null;

  function openLightbox(src, alt) {
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
    if (lastFocused) lastFocused.focus();
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var full = item.getAttribute('data-full');
      var img = item.querySelector('img');
      openLightbox(full, img ? img.alt : '');
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* ---------------------------------------------------------
     Booking form
     No backend exists yet, so this validates dates client-side
     and gives the person clear confirmation feedback instead
     of silently doing nothing.
  --------------------------------------------------------- */
  var bookForm = document.getElementById('bookForm');
  var bookNote = document.getElementById('bookNote');
  var checkin = document.getElementById('checkin');
  var checkout = document.getElementById('checkout');

  // Default the check-in min to today so people can't pick the past
  var today = new Date();
  var todayStr = today.toISOString().split('T')[0];
  checkin.setAttribute('min', todayStr);
  checkout.setAttribute('min', todayStr);

  checkin.addEventListener('change', function () {
    if (checkin.value) {
      checkout.setAttribute('min', checkin.value);
      if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = '';
      }
    }
  });

  bookForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!checkin.value || !checkout.value) {
      bookNote.textContent = 'Please choose both a check-in and check-out date.';
      bookNote.style.color = '#F2603C';
      return;
    }

    if (checkout.value <= checkin.value) {
      bookNote.textContent = 'Check-out must be after check-in.';
      bookNote.style.color = '#F2603C';
      return;
    }

    var guests = document.getElementById('guests').value;
    var inDate = new Date(checkin.value + 'T00:00:00');
    var outDate = new Date(checkout.value + 'T00:00:00');
    var nights = Math.round((outDate - inDate) / (1000 * 60 * 60 * 24));

    var formatted = {
      in: inDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      out: outDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    };

    bookNote.style.color = '#6FB6D4';
    bookNote.textContent =
      'Checking suites for ' + guests + ' guest' + (guests === '1' ? '' : 's') +
      ', ' + formatted.in + ' \u2013 ' + formatted.out +
      ' (' + nights + ' night' + (nights === 1 ? '' : 's') + ')\u2026';

    // No reservations backend is connected yet — this is a placeholder
    // confirmation so the interaction feels complete rather than dead.
    // Wire this up to a real booking engine / API when one exists.
    setTimeout(function () {
      bookNote.textContent =
        'Thanks! Call +1 305 538 8666 to confirm this stay, or we\u2019ll be in touch shortly.';
    }, 900);
  });

  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

})();
