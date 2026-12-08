// ---------- 1. MOBILE MENU ----------
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

function closeMenu() {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// link par click karne se menu band
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

// menu ke bahar click karne se band
document.addEventListener('click', function (e) {
  if (!e.target.closest('.navbar')) {
    closeMenu();
  }
});


// ---------- 2. SCROLL REVEAL (cards fade-in) ----------
const revealItems = document.querySelectorAll('.card, .review, .section-title');

revealItems.forEach(function (item) {
  item.classList.add('reveal');
});

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // ek baar dikh gaya to dobara check nahi
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
  observer.observe(item);
});


// ---------- 3. NEWSLETTER FORM ----------
const form = document.querySelector('.subscribe');
const emailInput = form.querySelector('input');
const formMsg = document.querySelector('.form-msg');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  if (emailInput.value.trim() === '') {
    formMsg.textContent = 'Please enter your email address.';
    return;
  }

  formMsg.textContent = 'Thank you for subscribing!';
  form.reset();
});