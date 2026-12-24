/*
 * sito.js: movimento comune alle pagine interne.
 * Disegna la rotta in testa alla pagina, segna l'avanzamento della lettura e,
 * dove ci sono molte sezioni (Funzionalità), aggiunge l'indice che segue lo scorrimento.
 */
(function () {
  'use strict';
  var nav = document.querySelector('nav');
  if (nav) {
    var barra = document.createElement('div'); barra.className = 'letto'; barra.setAttribute('aria-hidden', 'true'); nav.appendChild(barra);
    var agg = function () { var h = document.documentElement.scrollHeight - innerHeight; barra.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; };
    addEventListener('scroll', agg, { passive: true }); addEventListener('resize', agg); agg();
    var men = nav.querySelector('.mob-tog'), voci = nav.querySelector('.nav-links');
    if (men && voci) {
      var stato = function () { men.setAttribute('aria-expanded', voci.classList.contains('open')); };
      stato(); men.addEventListener('click', stato);
      voci.addEventListener('click', function () { setTimeout(stato); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { voci.classList.remove('open'); stato(); } });
    }
  }
  var testa = document.querySelector('h1');
  testa = testa && testa.closest('section');
  if (testa && !testa.classList.contains('apre')) {
    testa.classList.add('testa');
    testa.insertAdjacentHTML('afterbegin', '<svg class="rotta" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-20 250 L210 300 L430 200 L760 320 L1010 230 L1290 310 L1640 190"/><path class="corsa" d="M-20 250 L210 300 L430 200 L760 320 L1010 230 L1290 310 L1640 190"/><circle cx="210" cy="300" r="6"/><circle cx="430" cy="200" r="6"/><circle cx="760" cy="320" r="6"/><circle cx="1010" cy="230" r="6"/><circle cx="1290" cy="310" r="6"/></svg>');
  }
  var ind = document.querySelector('.indice');
  if (ind && 'IntersectionObserver' in window) {
    var link = {};
    [].forEach.call(ind.querySelectorAll('a'), function (a) { link[a.hash.slice(1)] = a; });
    var oss = new IntersectionObserver(function (v) {
      v.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(link).forEach(function (k) { if (k === e.target.id) link[k].setAttribute('aria-current', 'true'); else link[k].removeAttribute('aria-current'); });
        var a = link[e.target.id]; ind.scrollTo({ left: a.offsetLeft - (ind.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(link).forEach(function (k) { var s = document.getElementById(k); if (s) oss.observe(s); });
  }
})();
