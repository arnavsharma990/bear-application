/* BEAR application · small, dependency-free enhancements
   The page is complete without JavaScript: this only adds the reading
   progress hint, the active-section marker in the nav, and gentle reveals. */
(() => {
  document.documentElement.classList.add('js');

  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('progressBar');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;

  const update = () => {
    ticking = false;

    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

    if (progress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (!sections.length) return;

    const headerHeight = header ? header.offsetHeight : 0;
    const marker = window.scrollY + headerHeight + Math.min(180, window.innerHeight * 0.25);
    let active = null;

    sections.forEach((section) => {
      if (section.offsetTop <= marker) active = section;
    });

    navLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target && target === active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });

  /* Gentle reveal on scroll, skipped when the reader prefers less motion */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '.qcard, .panel, .reading, .callout, .work, .project, .timeline-item, .fact, .signoff'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -20px 0px' });

  targets.forEach((el) => revealObserver.observe(el));
})();
