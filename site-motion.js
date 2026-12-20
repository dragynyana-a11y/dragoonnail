(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var candidates = document.querySelectorAll(
    '.promotion-card, .room header, .room-cards article, .room-photos img, .room-address,' +
    '.tariff-promo, .page-gel .sec-title, .page-gel .step-title, .page-gel .tariff-card,' +
    '.page-gel .step-card, .page-document main > h1'
  );
  var targets = Array.prototype.filter.call(candidates, function (el) {
    return !el.closest('[data-r],.fade-in');
  });
  if (reduce || !('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('motion-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  targets.forEach(function (el) { el.setAttribute('data-motion-reveal', ''); observer.observe(el); });
  document.documentElement.classList.add('motion-ready');
  // Keyboard focus must never land in invisible content.
  document.addEventListener('focusin', function (event) {
    var el = event.target.closest('[data-motion-reveal]');
    if (el) { el.classList.add('motion-visible'); observer.unobserve(el); }
  });
}());
