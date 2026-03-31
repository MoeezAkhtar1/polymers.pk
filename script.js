/* =============================================
   POLYMERS.PK — SHARED JAVASCRIPT
   ============================================= */

// --- NAV SCROLL EFFECT ---
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// --- MOBILE NAV TOGGLE ---
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → X
    navToggle.classList.toggle('is-open', isOpen);
  });

  // Close mobile nav when a non-dropdown link is clicked
  navLinks.querySelectorAll('a:not(.nav-parent)').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('is-open');
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      navToggle.classList.remove('is-open');
    }
  });
}

// --- DROPDOWN MENUS ---
// Desktop: hover is handled by CSS. For mobile: toggle on click.
document.querySelectorAll('.nav-item-dropdown').forEach(item => {
  const parent = item.querySelector('.nav-parent');
  if (!parent) return;

  parent.addEventListener('click', (e) => {
    // On mobile (nav panel visible), toggle this dropdown
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const isOpen = item.classList.toggle('open');
      // Close siblings
      document.querySelectorAll('.nav-item-dropdown').forEach(other => {
        if (other !== item) other.classList.remove('open');
      });
    }
  });
});

// Close dropdowns when clicking outside (desktop)
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-item-dropdown')) {
    document.querySelectorAll('.nav-item-dropdown').forEach(d => d.classList.remove('open'));
  }
});

// Hamburger icon animation via CSS class
const style = document.createElement('style');
style.textContent = `
  .nav-toggle.is-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .nav-toggle.is-open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
  .nav-toggle.is-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  .nav-toggle span { transition: transform .25s, opacity .2s; }
`;
document.head.appendChild(style);

// --- ENQUIRY FORM HANDLER ---
function handleFormSubmit(event) {
  event.preventDefault();
  const form    = document.getElementById('enquiryForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  const name     = document.getElementById('name')?.value     || '';
  const company  = document.getElementById('company')?.value  || '';
  const phone    = document.getElementById('phone')?.value    || '';
  const email    = document.getElementById('email')?.value    || '';
  const category = document.getElementById('category')?.value || '';
  const message  = document.getElementById('message')?.value  || '';

  const waMessage = encodeURIComponent(
    `New enquiry from polymers.pk\n\nName: ${name}\nCompany: ${company || 'Not provided'}\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\nService: ${category}\n\nRequirement:\n${message}`
  );

  form.style.display = 'none';
  success.style.display = 'block';

  // NOTE: Replace with a real form endpoint (Formspree, WPForms, EmailJS) in production.
  setTimeout(() => {
    window.open(`https://wa.me/923344381239?text=${waMessage}`, '_blank');
  }, 800);
}

// --- SCROLL ANIMATIONS ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll(
    '.service-card, .diff-card, .industry-card, .stat-card, .cap-card, .inhouse-card, .value-card, .client-logo-card, .process-step, .material-pill'
  ).forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });
});
