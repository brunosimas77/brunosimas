// Bruno Simas LP — interações leves, sem dependências

// Ano do footer
document.getElementById('year').textContent = new Date().getFullYear();

// Nav com fundo ao rolar
var nav = document.getElementById('nav');
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Animação de entrada
var revealTargets = document.querySelectorAll(
  '.section .container > *, .hero__content, .hero__photo'
);
revealTargets.forEach(function (el) { el.classList.add('reveal'); });

var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

revealTargets.forEach(function (el) { revealObserver.observe(el); });

// Contadores animados (elementos com data-count)
function animateCount(el) {
  var target = parseFloat(el.getAttribute('data-count'));
  var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
  var prefix = el.getAttribute('data-prefix') || '';
  var suffix = el.getAttribute('data-suffix') || '';
  var duration = 1400;
  var start = null;

  function format(value) {
    return prefix + value.toFixed(decimals).replace('.', ',') + suffix;
  }

  function step(ts) {
    if (!start) start = ts;
    var progress = Math.min((ts - start) / duration, 1);
    // ease-out cubic
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(target * eased);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('[data-count]').forEach(function (el) {
    countObserver.observe(el);
  });
}

// Medição de cliques nos CTAs (data-event)
// Envia para GA4 (gtag) e Meta Pixel (fbq) quando estiverem ativos.
document.querySelectorAll('[data-event]').forEach(function (el) {
  el.addEventListener('click', function () {
    var name = el.getAttribute('data-event');
    if (typeof gtag === 'function') {
      gtag('event', name, { event_category: 'cta' });
    }
    if (typeof fbq === 'function') {
      // CTAs de conversa/contato valem como Lead; o resto como evento custom
      if (name.indexOf('whatsapp') !== -1) {
        fbq('track', 'Lead', { content_name: name });
      } else {
        fbq('trackCustom', name);
      }
    }
  });
});
