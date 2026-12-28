/*
 * demo.js: le demo animate della home.
 * Le schermate sono quelle vere di BusItinera, con dati inventati (demo/*.webp).
 * Un puntatore finto fa il giro da solo; passando col mouse si prende il comando
 * e si clicca davvero sul menu, col telefono si usano i pulsanti sotto.
 */
(function () {
  'use strict';
  var fermo = matchMedia('(prefers-reduced-motion: reduce)');
  var c = navigator.connection, risparmio = !!(c && c.saveData);

  // Coordinate in pixel della schermata originale. clic: dove si preme per
  // arrivarci; posa: dove va poi il puntatore; via: schermata di passaggio.
  var MENU = [['calendario', 22, 104, 175, 34], ['preventivi', 22, 179, 175, 34], ['fatture', 22, 216, 175, 34], ['veicoli', 22, 291, 175, 34]];
  var VISTE = [['calendario', 1315, 85, 49, 30], ['settimana', 1366, 85, 70, 30], ['mezzi', 1494, 85, 51, 30]];
  var TASTI = [['giorno', 0, 1905, 236, 143], ['settimana-autista', 236, 1905, 236, 143], ['mese', 472, 1905, 236, 143], ['rifornimenti', 708, 1905, 237, 143]];
  var DEMO = {
    ufficio: { w: 1568, h: 715, stretta: 660, passi: [
      { n: 'calendario', clic: [109, 121], posa: [1000, 560], t: 'Il mese intero a colpo d\'occhio: ogni barra è un viaggio, con il colore del suo mezzo.', z: MENU.concat(VISTE, [['viaggio', 239, 496, 374, 20]]) },
      { n: 'viaggio', clic: [420, 506], posa: [760, 300], t: 'Un clic sulla barra apre il viaggio: tappe, orari, cliente, mezzo e autisti.', z: [['calendario', 1002, 46, 40, 40], ['calendario', 792, 633, 65, 36]] },
      { n: 'settimana', via: [[1022, 66], 'calendario'], clic: [1401, 100], posa: [1010, 330], t: 'La settimana, giorno per giorno, con orari, tratta, mezzo e chi guida.', z: MENU.concat(VISTE) },
      { n: 'mezzi', clic: [1519, 100], posa: [900, 420], t: 'La settimana mezzo per mezzo: chi è fuori, chi è fermo e quanti sono liberi ogni giorno. I noleggi sono in azzurro.', z: MENU.concat(VISTE) },
      { n: 'preventivi', clic: [109, 196], posa: [560, 480], t: 'I preventivi con il loro stato. Quando il cliente accetta, un clic li converte in viaggio.', z: MENU },
      { n: 'fatture', clic: [109, 233], posa: [1000, 480], t: 'Le fatture elettroniche: quali XML sono pronti, quali scaricati, quali incassate.', z: MENU },
      { n: 'veicoli', clic: [109, 308], posa: [800, 400], t: 'La flotta: targa, tipo, autista abituale e stato di ogni mezzo.', z: MENU }
    ] },
    autista: { w: 945, h: 2048, stretta: 945, tocco: 1, passi: [
      { n: 'giorno', clic: [118, 1970], posa: [640, 760], t: 'La giornata si apre sul viaggio in corso, con le tappe in ordine.', z: TASTI.concat([['incorso', 37, 197, 871, 1500]]) },
      { n: 'incorso', clic: [600, 420], posa: [700, 1150], t: 'Un tocco e il viaggio si ingrandisce: si legge al volo, anche in sosta.', z: [['giorno', 790, 20, 140, 130]] },
      { n: 'settimana-autista', via: [[858, 85], 'giorno'], clic: [354, 1970], posa: [640, 700], t: 'La settimana di lavoro: solo i viaggi di chi ha fatto l\'accesso.', z: TASTI.concat([['incorso', 37, 440, 871, 730], ['dettaglio', 37, 1310, 871, 455]]) },
      { n: 'dettaglio', clic: [477, 1500], posa: [700, 1250], t: 'Il dettaglio mostra mezzo, cliente e ora di rientro. I prezzi non compaiono.', z: [['settimana-autista', 790, 20, 140, 130]] },
      { n: 'mese', via: [[858, 85], 'settimana-autista'], clic: [590, 1970], posa: [600, 1250], t: 'Il mese, con i giorni di servizio segnati e i prossimi viaggi sotto.', z: TASTI },
      { n: 'rifornimenti', clic: [826, 1970], posa: [600, 560], t: 'Il pieno si registra dal distributore, sul mezzo con cui si sta viaggiando.', z: TASTI }
    ] },
    // il telefono centrale dei tre: il dito passa per il menu in basso
    tasca: { w: 945, h: 2048, stretta: 945, tocco: 1, passi: [
      { n: 'giorno', clic: [118, 1970], posa: [560, 1560], t: 'Giorno: il viaggio in corso, con tappe, ordine di servizio e chilometri.', z: TASTI },
      { n: 'settimana-autista', clic: [354, 1970], posa: [620, 1300], t: 'Settimana: i viaggi assegnati, giorno per giorno.', z: TASTI },
      { n: 'mese', clic: [590, 1970], posa: [560, 1420], t: 'Mese: i giorni di servizio e i prossimi viaggi.', z: TASTI },
      { n: 'rifornimenti', clic: [826, 1970], posa: [600, 560], t: 'Rifornimenti: chilometri, litri e spesa, sul mezzo del viaggio.', z: TASTI }
    ] }
  };

  document.querySelectorAll('[data-demo]').forEach(function (radice) {
    var D = DEMO[radice.dataset.demo], q = function (s) { return radice.querySelector(s); };
    var vetro = q('.vetro') || q('.quadro'), quadro = q('.quadro'), scena = q('.scena');
    var ferma = q('.ferma'), testi = radice.querySelectorAll('[data-testo]'), schede = [].slice.call(radice.querySelectorAll('[data-vai]'));
    var img = {}, liv = 1, ora = 0, giro = 0, punto = D.passi[0].posa.slice();
    var visibile = false, sopra = false, acceso = !fermo.matches && !risparmio, attese = [];

    scena.style.width = D.w + 'px'; scena.style.height = D.h + 'px';
    [].forEach.call(scena.querySelectorAll('img'), function (i) { img[i.dataset.n] = i; });
    var punta = document.createElement('div');
    punta.className = 'punta'; punta.setAttribute('aria-hidden', 'true');
    punta.innerHTML = D.tocco ? '<b></b>' : '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L10 19z"/></svg>';
    vetro.appendChild(punta);

    // Su uno schermo stretto la schermata intera sarebbe illeggibile:
    // si inquadra solo una parte, che segue il puntatore.
    function inquadra() {
      var W = vetro.clientWidth, H = vetro.clientHeight;
      var s = Math.max(W / (W < 480 ? D.stretta : D.w), H / D.h);
      var x = Math.min(0, Math.max(W - D.w * s, W / 2 - punto[0] * s)), y = Math.min(0, Math.max(H - D.h * s, H / 2 - punto[1] * s));
      scena.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
      punta.style.transform = 'translate(' + (x + punto[0] * s) + 'px,' + (y + punto[1] * s) + 'px)';
    }
    function carica(n) { var i = img[n]; if (i.dataset.src) { i.src = i.dataset.src; delete i.dataset.src; } return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }
    function mostra(n) {
      return carica(n).then(function () {
        var i = img[n]; i.style.transition = 'none'; i.classList.remove('on'); i.style.zIndex = ++liv; void i.offsetWidth; i.style.transition = ''; i.classList.add('on');
        scena.querySelectorAll('button').forEach(function (b) { b.remove(); });
        var p = D.passi.filter(function (p) { return p.n === n; })[0];
        p.z.forEach(function (z) {
          if (z[0] === n) return;
          var b = document.createElement('button');
          b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true');
          b.style.cssText = 'left:' + z[1] + 'px;top:' + z[2] + 'px;width:' + z[3] + 'px;height:' + z[4] + 'px;z-index:' + (liv + 1000);
          b.addEventListener('click', function () { scegli(indice(z[0])); });
          scena.appendChild(b);
        });
      });
    }
    function indice(n) { for (var i = 0; i < D.passi.length; i++) if (D.passi[i].n === n) return i; }
    function segna(i) {
      ora = i;
      testi.forEach(function (e) { e.textContent = D.passi[i].t; });
      schede.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.vai === D.passi[i].n); });
    }
    function scegli(i) { acceso = false; tasto(); giro++; punto = D.passi[i].posa.slice(); segna(i); mostra(D.passi[i].n); inquadra(); }

    function libero() { return visibile && !sopra && !document.hidden; }
    function sveglia() { if (libero()) { attese.forEach(function (f) { f(); }); attese = []; } }
    function aspetta(ms, g) {
      return new Promise(function (r) { setTimeout(r, ms); })
        .then(function () { return new Promise(function (r) { attese.push(r); sveglia(); }); })
        .then(function () { if (g !== giro) throw 0; });
    }
    async function muovi(p, g) { punto = p.slice(); inquadra(); await aspetta(850, g); }
    async function premi(p, n, g) {
      await muovi(p, g);
      punta.classList.add('giu'); await aspetta(140, g); punta.classList.remove('giu');
      await mostra(n); if (g !== giro) throw 0;
    }
    async function parti() {
      var g = ++giro;
      try {
        await aspetta(1800, g);
        for (;;) {
          var i = (ora + 1) % D.passi.length, p = D.passi[i];
          if (p.via) { await premi(p.via[0], p.via[1], g); await aspetta(350, g); }
          await premi(p.clic, p.n, g); segna(i);
          await aspetta(500, g); await muovi(p.posa, g); await aspetta(3000, g);
        }
      } catch (e) { if (e) console.warn(e); punta.classList.remove('giu'); }
    }
    function tasto() {
      ferma.setAttribute('aria-label', acceso ? 'Metti in pausa la demo' : 'Avvia la demo');
      ferma.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' + (acceso ? '<path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z"/>' : '<path d="M4 2l10 6-10 6z"/>') + '</svg>';
    }

    ferma.addEventListener('click', function () { acceso = !acceso; tasto(); if (acceso) parti(); else giro++; });
    schede.forEach(function (b) { b.addEventListener('click', function () { scegli(indice(b.dataset.vai)); }); });
    quadro.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { sopra = true; quadro.classList.add('a-mano'); } });
    quadro.addEventListener('pointerleave', function () { sopra = false; quadro.classList.remove('a-mano'); sveglia(); });
    document.addEventListener('visibilitychange', sveglia);
    addEventListener('resize', inquadra);

    tasto(); segna(0); inquadra(); mostra(D.passi[0].n);
    if (!('IntersectionObserver' in window)) { acceso = false; tasto(); return; }
    var iniziato = false;
    new IntersectionObserver(function (v) {
      visibile = v[v.length - 1].isIntersecting;
      if (visibile && !iniziato) { iniziato = true; if (!risparmio) D.passi.forEach(function (p) { carica(p.n); }); if (acceso) parti(); }
      sveglia();
    }, { threshold: .25 }).observe(quadro);
  });
})();
