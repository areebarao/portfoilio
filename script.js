document.addEventListener('DOMContentLoaded', () => {
  const curtain = document.getElementById('entranceCurtain');
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Smooth entrance curtain & hero trigger
  window.setTimeout(() => {
    curtain?.classList.add('is-hidden');
    document.body.classList.add('loaded');
  }, 850);

  // Typewriter role animation
  const typedEl = document.getElementById('typedRole');
  const roles = [
    'Aspiring Software Developer',
    'Database Specialist (SQL)',
    'BS Software Engineering Student',
    'Software Testing Enthusiast'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typedEl) return;
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
    } else {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 1700;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }

    window.setTimeout(typeLoop, delay);
  }

  window.setTimeout(typeLoop, 1000);

  // Scroll reveal with IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // Navbar scroll state & active link highlight
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link[href^="#"]');

  function onScroll() {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id') || '';
      }
    });

    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  navToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
    });
  });
});
