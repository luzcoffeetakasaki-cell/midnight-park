document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  const overlay = document.getElementById('transition-overlay');

  // 1. Header Transition logic
  const handleScroll = () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);

  // 2. Intersection Observer for Fade-in Animations
  const initAnimations = () => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealOnScroll.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.pro-card, .concept-text, .concept-image-container, .section-header');
    animatedElements.forEach(el => {
      el.classList.add('reveal-init');
      revealOnScroll.observe(el);
    });
  };

  initAnimations();

  // 3. Page Transition Logic
  const navigateTo = (url) => {
    overlay.classList.add('active');

    setTimeout(() => {
      window.location.href = url;
    }, 800); // Match CSS transition duration
  };

  // Intercept links
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a');
    if (anchor && anchor.href && anchor.origin === window.location.origin) {
      const url = anchor.getAttribute('href');
      // Ignore hash links on the same page
      if (url.startsWith('#')) return;
      if (url === window.location.pathname) return;

      e.preventDefault();
      navigateTo(url);
    }
  });

  // Handle incoming transition
  window.addEventListener('load', () => {
    overlay.classList.add('exit');
    setTimeout(() => {
      overlay.classList.remove('active', 'exit');
    }, 800);
  });

  // 4. Parallax Mouse Effect for Hero
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
      hero.style.backgroundPosition = `calc(50% + ${moveX}px) calc(50% + ${moveY}px)`;
    });
  }
});

// CSS for reveal animation
const style = document.createElement('style');
style.textContent = `
  .reveal-init {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 1.2s cubic-bezier(0.23, 1, 0.32, 1), transform 1.2s cubic-bezier(0.23, 1, 0.32, 1);
  }
  .is-visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);
