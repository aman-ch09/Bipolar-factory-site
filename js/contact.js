// ── Contact form submit handler ───────────────
function handleContactForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  // Simulate API call (replace with real fetch/axios in production)
  setTimeout(() => {
    form.reset();
    btn.textContent = 'Send Message →';
    btn.disabled = false;
    btn.style.opacity = '1';
    if (success) {
      success.style.display = 'block';
      setTimeout(() => { success.style.display = 'none'; }, 4000);
    }
  }, 1500);
}

const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', handleContactForm);

