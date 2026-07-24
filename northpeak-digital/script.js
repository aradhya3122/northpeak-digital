/* ==========================================================================
   NORTHPEAK DIGITAL — script.js
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     Sticky header scroll state
  ------------------------------------------------------------------ */
  var header = document.getElementById('site-header');

  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 8) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------
     Mobile navigation toggle
  ------------------------------------------------------------------ */
  var navToggle = document.getElementById('nav-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function openMobileNav() {
    if (!mobileNav || !navToggle) return;
    mobileNav.hidden = false;
    navToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMobileNav() {
    if (!mobileNav || !navToggle) return;
    mobileNav.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  }

  function toggleMobileNav() {
    if (!mobileNav) return;
    var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', toggleMobileNav);

    // Close mobile menu after clicking any navigation link inside it
    var mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMobileNav();
        navToggle.focus();
      }
    });

    // Close mobile menu if window is resized back to desktop width
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && !mobileNav.hidden) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------
     Scroll-reveal for cards and sections (progressive enhancement)
  ------------------------------------------------------------------ */
  var revealTargets = document.querySelectorAll(
    '.service-card, .result-card, .testimonial-card, .pricing-card, .section-heading'
  );

  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Contact form validation
  ------------------------------------------------------------------ */
  var form = document.getElementById('contact-form');

  if (form) {
    var fields = {
      name: {
        el: document.getElementById('name'),
        error: document.getElementById('name-error'),
        required: true
      },
      email: {
        el: document.getElementById('email'),
        error: document.getElementById('email-error'),
        required: true
      },
      company: {
        el: document.getElementById('company'),
        error: document.getElementById('company-error'),
        required: false
      },
      service: {
        el: document.getElementById('service'),
        error: document.getElementById('service-error'),
        required: true
      },
      message: {
        el: document.getElementById('message'),
        error: document.getElementById('message-error'),
        required: true,
        minLength: 20
      }
    };

    var successMessage = document.getElementById('form-success');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldError(field, message) {
      var group = field.el.closest('.form-group');
      if (group) {
        group.classList.add('has-error');
      }
      field.el.setAttribute('aria-invalid', 'true');
      if (field.error) {
        field.error.textContent = message;
      }
    }

    function clearFieldError(field) {
      var group = field.el.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
      }
      field.el.removeAttribute('aria-invalid');
      if (field.error) {
        field.error.textContent = '';
      }
    }

    function validateField(key) {
      var field = fields[key];
      var value = field.el.value.trim();

      if (field.required && value === '') {
        setFieldError(field, 'This field is required.');
        return false;
      }

      if (key === 'email' && value !== '' && !emailPattern.test(value)) {
        setFieldError(field, 'Please enter a valid email address.');
        return false;
      }

      if (key === 'message' && value !== '' && value.length < field.minLength) {
        setFieldError(
          field,
          'Message must be at least ' + field.minLength + ' characters (' + value.length + '/' + field.minLength + ').'
        );
        return false;
      }

      clearFieldError(field);
      return true;
    }

    // Validate on blur for immediate, non-intrusive feedback
    Object.keys(fields).forEach(function (key) {
      var field = fields[key];
      if (!field.el) return;

      field.el.addEventListener('blur', function () {
        validateField(key);
      });

      // Clear error as soon as the user starts correcting it
      field.el.addEventListener('input', function () {
        var group = field.el.closest('.form-group');
        if (group && group.classList.contains('has-error')) {
          validateField(key);
        }
      });

      field.el.addEventListener('change', function () {
        var group = field.el.closest('.form-group');
        if (group && group.classList.contains('has-error')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (successMessage) {
        successMessage.hidden = true;
      }

      var isFormValid = true;
      var firstInvalidField = null;

      Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        if (!field.el) return;

        var valid = validateField(key);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidField) {
            firstInvalidField = field.el;
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      // No backend: simulate a successful submission
      if (successMessage) {
        successMessage.hidden = false;
      }

      form.reset();

      Object.keys(fields).forEach(function (key) {
        clearFieldError(fields[key]);
      });

      if (successMessage) {
        successMessage.focus();
      }
    });
  }
})();
