/* TM Medical cinematic reveal effects */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll(
    '.trust-grid > div, .section-heading, .catalog-tools, .product-card, .about-copy, .about-visual, .contact > .container, .detail-shell, .orders-wrap'
  );
  targets.forEach((el, i) => {
    el.classList.add('cinematic-reveal');
    if (el.classList.contains('product-card')) el.style.transitionDelay = `${(i % 4) * 75}ms`;
  });
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
  targets.forEach(el => observer.observe(el));
})();
