/**
 * Ashik Khan Portfolio — Main JavaScript
 * Handles: Loading, Theme, Navigation, Typing, Particles,
 *          Scroll Effects, Counters, Skill Bars, EmailJS, AOS
 */

(function () {
  'use strict';

  /* ==========================================================
     Configuration
     ========================================================== */
  const CONFIG = {
    // EmailJS — Replace with your credentials from https://www.emailjs.com/
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',
      serviceId: 'YOUR_SERVICE_ID',
      templateId: 'YOUR_TEMPLATE_ID'
    },
    typing: {
      titles: [
        'Computer Science Graduate',
        'Python Developer',
        'Full Stack Developer',
        'Data Analytics Enthusiast',
        'Aspiring Software Engineer'
      ],
      typeSpeed: 70,
      deleteSpeed: 40,
      pauseDuration: 2000
    },
    particles: {
      particleCount: window.innerWidth < 768 ? 40 : 80
    }
  };

  /* ==========================================================
     DOM Elements
     ========================================================== */
  const DOM = {
    loader: document.getElementById('loader'),
    pageTransition: document.getElementById('pageTransition'),
    scrollProgress: document.getElementById('scrollProgress'),
    navbar: document.getElementById('navbar'),
    themeToggle: document.getElementById('themeToggle'),
    backToTop: document.getElementById('backToTop'),
    typingText: document.getElementById('typingText'),
    contactForm: document.getElementById('contactForm'),
    formAlert: document.getElementById('formAlert'),
    submitBtn: document.getElementById('submitBtn'),
    navLinks: document.querySelectorAll('.nav-link[data-section]'),
    sections: document.querySelectorAll('section[id]'),
    statNumbers: document.querySelectorAll('.stat-number[data-count]'),
    skillBars: document.querySelectorAll('.skill-bar-fill'),
    html: document.documentElement
  };

  /* ==========================================================
     Utility Functions
     ========================================================== */

  /** Debounce helper for scroll/resize events */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /** Smooth scroll to target element */
  function smoothScrollTo(target) {
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ==========================================================
     Loading Screen
     ========================================================== */
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
        document.body.style.overflow = '';
        triggerPageReveal();
      }, 800);
    });

    // Fallback if load event already fired
    if (document.readyState === 'complete') {
      DOM.loader.classList.add('hidden');
    }
  }

  /** Page reveal transition after loader */
  function triggerPageReveal() {
    DOM.pageTransition.classList.add('active');
    setTimeout(() => {
      DOM.pageTransition.classList.remove('active');
    }, 600);
  }

  /* ==========================================================
     Dark / Light Theme Toggle
     ========================================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(theme);

    DOM.themeToggle.addEventListener('click', () => {
      const current = DOM.html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('portfolio-theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  function setTheme(theme) {
    DOM.html.setAttribute('data-theme', theme);
    updateParticlesColor(theme);
  }

  /* ==========================================================
     Sticky Navigation & Active Link Highlighting
     ========================================================== */
  function initNavigation() {
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        smoothScrollTo(href);

        // Close mobile menu
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(navCollapse)?.hide();
        }
      });
    });

    // Scroll handler for navbar + active links + progress bar
    const handleScroll = debounce(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

      // Scroll progress bar
      DOM.scrollProgress.style.width = scrollPercent + '%';
      DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(scrollPercent));

      // Navbar scrolled state
      DOM.navbar.classList.toggle('scrolled', scrollY > 50);

      // Back to top visibility
      DOM.backToTop.classList.toggle('visible', scrollY > 400);

      // Active nav link
      updateActiveNavLink();
    }, 10);

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Back to top click
    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /** Highlight the nav link matching the current scroll position */
  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    DOM.sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        DOM.navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      }
    });
  }

  /* ==========================================================
     Typing Animation
     ========================================================== */
  function initTypingEffect() {
    const { titles, typeSpeed, deleteSpeed, pauseDuration } = CONFIG.typing;
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = titles[titleIndex];

      if (isDeleting) {
        DOM.typingText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typingText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentTitle.length) {
        speed = pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 500;
      }

      setTimeout(type, speed);
    }

    if (DOM.typingText) {
      type();
    }
  }

  /* ==========================================================
     Particles.js Background
     ========================================================== */
  let particlesInitialized = false;

  function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    const isDark = DOM.html.getAttribute('data-theme') === 'dark';
    const particleColor = isDark ? '#6366F1' : '#4F46E5';
    const lineColor = isDark ? '#4338CA' : '#818CF8';

    particlesJS('particles-js', {
      particles: {
        number: { value: CONFIG.particles.particleCount, density: { enable: true, value_area: 800 } },
        color: { value: particleColor },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: true, anim: { enable: true, speed: 0.5, opacity_min: 0.1 } },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: lineColor,
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });

    particlesInitialized = true;
  }

  function updateParticlesColor(theme) {
    if (!particlesInitialized || typeof pJSDom === 'undefined') return;
    const particleColor = theme === 'dark' ? '#6366F1' : '#4F46E5';
    const pJS = pJSDom[0]?.pJS;
    if (pJS) {
      pJS.particles.color.value = particleColor;
      pJS.particles.line_linked.color = theme === 'dark' ? '#4338CA' : '#818CF8';
      pJS.fn.particlesRefresh();
    }
  }

  /* ==========================================================
     Animated Counters (About Stats)
     ========================================================== */
  function initCounters() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    DOM.statNumbers.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const isDecimal = el.hasAttribute('data-decimal');
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* ==========================================================
     Animated Skill Progress Bars
     ========================================================== */
  function initSkillBars() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const width = fill.getAttribute('data-width');
            setTimeout(() => {
              fill.style.width = width + '%';
            }, 200);
            observer.unobserve(fill);
          }
        });
      },
      { threshold: 0.3 }
    );

    DOM.skillBars.forEach((bar) => observer.observe(bar));
  }

  /* ==========================================================
     Lazy Loading Images
     ========================================================== */
  function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach((img) => imageObserver.observe(img));
    }
  }

  /* ==========================================================
     EmailJS Contact Form
     ========================================================== */
  function initContactForm() {
    if (!DOM.contactForm) return;

    // Initialize EmailJS if key is configured
    if (CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      // Check if EmailJS is configured
      if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
        showFormAlert('EmailJS is not configured yet. Please update credentials in js/script.js', 'warning');
        return;
      }

      setFormLoading(true);

      try {
        await emailjs.sendForm(
          CONFIG.emailjs.serviceId,
          CONFIG.emailjs.templateId,
          DOM.contactForm
        );
        showFormAlert('Message sent successfully! I\'ll get back to you soon.', 'success');
        DOM.contactForm.reset();
        DOM.contactForm.classList.remove('was-validated');
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormAlert('Failed to send message. Please try again or email me directly.', 'danger');
      } finally {
        setFormLoading(false);
      }
    });
  }

  function validateForm() {
    DOM.contactForm.classList.add('was-validated');
    return DOM.contactForm.checkValidity();
  }

  function setFormLoading(loading) {
    const btnText = DOM.submitBtn.querySelector('.btn-text');
    const btnLoading = DOM.submitBtn.querySelector('.btn-loading');
    DOM.submitBtn.disabled = loading;
    btnText.classList.toggle('d-none', loading);
    btnLoading.classList.toggle('d-none', !loading);
  }

  function showFormAlert(message, type) {
    DOM.formAlert.textContent = message;
    DOM.formAlert.className = `alert alert-${type}`;
    DOM.formAlert.classList.remove('d-none');

    setTimeout(() => {
      DOM.formAlert.classList.add('d-none');
    }, 6000);
  }

  /* ==========================================================
     AOS (Animate On Scroll) Initialization
     ========================================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* ==========================================================
     Smooth Reveal on Scroll (fallback for non-AOS elements)
     ========================================================== */
  function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* ==========================================================
     Initialize Everything
     ========================================================== */
  function init() {
    initLoader();
    initTheme();
    initNavigation();
    initTypingEffect();
    initCounters();
    initSkillBars();
    initLazyLoading();
    initContactForm();
    initRevealAnimations();

    // Defer particles & AOS until scripts are loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        initAOS();
        initParticles();
      });
    } else {
      initAOS();
      initParticles();
    }
  }

  init();
})();
