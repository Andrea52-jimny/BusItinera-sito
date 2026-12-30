/*
 * sito.js: movimento comune alle pagine interne.
 * Disegna la rotta in testa alla pagina, segna l'avanzamento della lettura e
 * apre il sottomenu di Funzionalità.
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
      voci.addEventListener('click', function (e) { if (e.target.closest('a')) voci.classList.remove('open'); });
    }
    var ten = nav.querySelector('.tendina'), apre = ten && ten.querySelector('button');
    if (apre) {
      var tendina = function (si) { ten.classList.toggle('aperta', si); apre.setAttribute('aria-expanded', si); };
      apre.addEventListener('click', function () { tendina(!ten.classList.contains('aperta')); });
      document.addEventListener('click', function (e) { if (!ten.contains(e.target)) tendina(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tendina(false); });
    }
  }
  var testa = document.querySelector('h1');
  testa = testa && testa.closest('section');
  if (testa && !testa.classList.contains('apre')) {
    testa.classList.add('testa');
    testa.insertAdjacentHTML('afterbegin', '<svg class="rotta" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-20 250 L210 300 L430 200 L760 320 L1010 230 L1290 310 L1640 190"/><path class="corsa" d="M-20 250 L210 300 L430 200 L760 320 L1010 230 L1290 310 L1640 190"/><circle cx="210" cy="300" r="6"/><circle cx="430" cy="200" r="6"/><circle cx="760" cy="320" r="6"/><circle cx="1010" cy="230" r="6"/><circle cx="1290" cy="310" r="6"/></svg>');
  }
  // Nelle pagine dei pacchetti l'indice scorre di lato: si parte dalla voce aperta.
  var ind = document.querySelector('.indice'), qui = ind && ind.querySelector('[aria-current]');
  if (qui) ind.scrollLeft = qui.offsetLeft - (ind.clientWidth - qui.offsetWidth) / 2;
})();
