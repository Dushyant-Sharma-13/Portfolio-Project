/* ===========================================================
   Personal Portfolio — script.js
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  setFooterYear();
  runTypewriter();
  setupHireMeButton();
  setupMoreAboutToggle();
  setupHamburgerMenu();
  setupSmoothScroll();
  setupScrollTopButton();
  setupSkillRingAnimation();
  setupContactFormValidation();
});

/* ---------- Footer year ---------- */
function setFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- Hero typewriter effect ---------- */
function runTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const text = "Full-Stack Developer";
  let i = 0;

  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 45);
    }
  }
  type();
}

/* ---------- Hire Me button ---------- */
function setupHireMeButton() {
  const btn = document.getElementById('hireMeBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    alert("Thanks for your interest! Reach out via the contact form below and I'll get back to you shortly.");
  });
}

/* ---------- Show / hide "More about me" ---------- */
function setupMoreAboutToggle() {
  const btn = document.getElementById('moreAboutBtn');
  const panel = document.getElementById('moreAbout');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => {
    const isHidden = panel.hasAttribute('hidden');

    if (isHidden) {
      panel.removeAttribute('hidden');
      btn.textContent = '- Less about me';
      btn.setAttribute('aria-expanded', 'true');
    } else {
      panel.setAttribute('hidden', '');
      btn.textContent = '+ More about me';
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------- Hamburger menu (mobile nav) ---------- */
function setupHamburgerMenu() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu after a link is tapped (mobile UX)
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- Smooth scrolling navigation ---------- */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ---------- Scroll-to-top button ---------- */
function setupScrollTopButton() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.removeAttribute('hidden');
    } else {
      btn.setAttribute('hidden', '');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Animate skill rings when scrolled into view ---------- */
function setupSkillRingAnimation() {
  const cards = document.querySelectorAll('.skill-card');
  if (!cards.length) return;

  cards.forEach(card => {
    const level = parseFloat(card.getAttribute('data-level')) || 0;
    const circle = card.querySelector('.ring-fill');
    if (!circle) return;

    const circumference = circle.getTotalLength();
    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = `${circumference}`;
    circle.dataset.targetOffset = String(circumference * (1 - level / 100));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target.querySelector('.ring-fill');
        if (circle) {
          // Small delay so the fill animation is visible rather than instant
          requestAnimationFrame(() => {
            circle.style.strokeDashoffset = circle.dataset.targetOffset;
          });
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  cards.forEach(card => observer.observe(card));
}

/* ---------- Contact form validation ---------- */
function setupContactFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const successMsg = document.getElementById('formSuccess');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.setAttribute('hidden', '');

    const isNameValid = validateField(nameInput, 'nameError', value => value.trim().length >= 2,
      'Please enter your name (at least 2 characters).');

    const isEmailValid = validateField(emailInput, 'emailError', value => isValidEmail(value),
      'Please enter a valid email address.');

    const isMessageValid = validateField(messageInput, 'messageError', value => value.trim().length >= 10,
      'Message should be at least 10 characters.');

    if (isNameValid && isEmailValid && isMessageValid) {
      successMsg.removeAttribute('hidden');
      form.reset();
      // Reset the "invalid" visual state after a successful submit
      [nameInput, emailInput, messageInput].forEach(input => {
        input.closest('.form-row').classList.remove('invalid');
      });
    }
  });

  // Live validation: re-check a single field once the user leaves it
  nameInput.addEventListener('blur', () =>
    validateField(nameInput, 'nameError', value => value.trim().length >= 2,
      'Please enter your name (at least 2 characters).'));

  emailInput.addEventListener('blur', () =>
    validateField(emailInput, 'emailError', value => isValidEmail(value),
      'Please enter a valid email address.'));

  messageInput.addEventListener('blur', () =>
    validateField(messageInput, 'messageError', value => value.trim().length >= 10,
      'Message should be at least 10 characters.'));
}

function validateField(input, errorId, isValid, message) {
  const errorEl = document.getElementById(errorId);
  const row = input.closest('.form-row');
  const value = input.value;

  if (!isValid(value)) {
    errorEl.textContent = message;
    row.classList.add('invalid');
    return false;
  }

  errorEl.textContent = '';
  row.classList.remove('invalid');
  return true;
}

function isValidEmail(value) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(value.trim());
}