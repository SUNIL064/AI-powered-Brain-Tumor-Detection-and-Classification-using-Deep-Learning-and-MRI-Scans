/**
 * Mathalapuram Sunil — Personal Portfolio Interactions
 * Clean, lightweight, accessible vanilla JavaScript.
 */

(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopNavLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section.section-target');
  const portraitImg = document.getElementById('portraitImg');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailLabel = document.getElementById('copyEmailLabel');
  const currentYearEl = document.getElementById('currentYear');
  const toastEl = document.getElementById('toast');
  const placeholderLinks = document.querySelectorAll('[data-placeholder-link]');

  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Toast Notification Helper
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('visible');

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('visible');
    }, 3400);
  }

  /* --------------------------------------------------------------------------
     Dynamic Copyright Year
     -------------------------------------------------------------------------- */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     Sticky Header State on Scroll
     -------------------------------------------------------------------------- */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* --------------------------------------------------------------------------
     Mobile Menu Toggle & Accessibility
     -------------------------------------------------------------------------- */
  function setMobileMenu(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.classList.toggle('open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      setMobileMenu(!isOpen);
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && mobileMenu.classList.contains('open')) {
        setMobileMenu(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Active Navigation Highlighting (Scroll Spy)
     -------------------------------------------------------------------------- */
  function setActiveNav(sectionId) {
    desktopNavLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
    });
    mobileNavLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -58% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* --------------------------------------------------------------------------
     Subtle Scroll Reveal Animations (Respects Reduced Motion)
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Portrait Image Graceful Fallback
     -------------------------------------------------------------------------- */
  if (portraitImg) {
    const markMissing = function () {
      portraitImg.classList.add('is-missing');
    };

    const markLoaded = function () {
      portraitImg.classList.remove('is-missing');
    };

    portraitImg.addEventListener('error', markMissing);
    portraitImg.addEventListener('load', markLoaded);

    if (portraitImg.complete && portraitImg.naturalWidth === 0) {
      markMissing();
    }
  }

  /* --------------------------------------------------------------------------
     Copy Email Button
     -------------------------------------------------------------------------- */
  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email');
      if (!email) return;

      const onSuccess = function () {
        copyEmailLabel.textContent = 'Copied!';
        showToast('Email address copied to clipboard: ' + email);
        window.setTimeout(function () {
          copyEmailLabel.textContent = 'Copy Email';
        }, 2200);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(onSuccess).catch(function () {
          fallbackCopyText(email, onSuccess);
        });
      } else {
        fallbackCopyText(email, onSuccess);
      }
    });
  }

  function fallbackCopyText(text, callback) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      if (typeof callback === 'function') callback();
    } catch (_err) {
      showToast('Please copy manually: ' + text);
    }
    document.body.removeChild(temp);
  }

  /* --------------------------------------------------------------------------
     Placeholder Social / Repository Links (No Fabricated URLs)
     -------------------------------------------------------------------------- */
  placeholderLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      const href = link.getAttribute('href');
      if (href === '#' || !href) {
        event.preventDefault();
        const label = link.getAttribute('data-placeholder-link') || 'This link';
        showToast(label + ' link will be added soon. Feel free to reach out via email.');
      }
    });
  });
})();
