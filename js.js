/* ============ Navbar scroll ============ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ============ Mobile menu toggle ============ */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ============ Skill bars animation ============ */
const bars = document.querySelectorAll('.bar > div');
const animateBars = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      target.style.width = target.style.width; // trigger reflow
      observer.unobserve(target);
    }
  });
};
const barObserver = new IntersectionObserver(animateBars, { threshold: 0.3 });
bars.forEach(bar => {
  const finalWidth = bar.style.width;
  bar.style.width = '0';
  barObserver.observe(bar);
  setTimeout(() => { bar.style.width = finalWidth; }, 200);
});

/* ============ Reveal on scroll ============ */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revealObserver.observe(el));

/* ============ Footer year ============ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ Contact form ============ */
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  submitBtn.textContent = 'Sending…';
  submitBtn.disabled = true;
  setTimeout(() => {
    submitBtn.textContent = 'Message Sent ✓';
    form.reset();
    setTimeout(() => {
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;
    }, 3000);
  }, 1200);
});
