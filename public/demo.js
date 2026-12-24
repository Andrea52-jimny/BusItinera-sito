/*
 * demo.js: le due demo animate della home e la plancia in apertura.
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
  var MENU = [['calendario', 14, 127, 226, 36], ['preventivi', 14, 205, 226, 36], ['fatture', 14, 244, 226, 36], ['veicoli', 14, 323, 226, 36]];
  var TASTI = [['giorno', 0, 1850, 315, 150], ['settimana-autista', 315, 1850, 315, 150], ['mese', 630, 1850, 315, 150]];
  var DEMO = {
    ufficio: { w: 1568, h: 715, stretta: 660, passi: [
      { n: 'calendario', clic: [87, 144], posa: [1000, 560], t: 'Il mese intero a colpo d\'occhio: ogni barra è un viaggio, con il colore del suo mezzo.', z: MENU.concat([['viaggio', 651, 454, 536, 26], ['settimana', 1384, 156, 80, 34]]) },
      { n: 'viaggio', clic: [880, 466], posa: [760, 300], t: 'Un clic sulla barra apre il viaggio: tappe, orari, cliente, mezzo e autisti.', z: [['calendario', 1052, 50, 44, 44], ['calendario', 480, 622, 80, 42]] },
      { n: 'settimana', via: [[1074, 72], 'calendario'], clic: [1424, 173], posa: [1010, 330], t: 'La settimana, giorno per giorno, con chi guida e chi viaggia.', z: MENU.concat([['calendario', 1318, 156, 62, 34]]) },
      { n: 'preventivi', clic: [87, 222], posa: [560, 480], t: 'I preventivi con il loro stato. Quando il cliente accetta, un clic li converte in viaggio.', z: MENU },
      { n: 'fatture', clic: [87, 261], posa: [1000, 480], t: 'Le fatture elettroniche: quali XML sono pronti, quali scaricati, quali incassate.', z: MENU },
      { n: 'veicoli', clic: [87, 340], posa: [800, 400], t: 'La flotta: targa, tipo, autista abituale e stato di ogni mezzo.', z: MENU }
    ] },
    autista: { w: 945, h: 2048, stretta: 945, tocco: 1, passi: [
      { n: 'giorno', clic: [157, 1930], posa: [640, 760], t: 'La giornata si apre sul viaggio in corso, con le tappe in ordine.', z: TASTI.concat([['incorso', 42, 310, 860, 760]]) },
      { n: 'incorso', clic: [470, 800], posa: [700, 1150], t: 'Un tocco e il viaggio si ingrandisce: si legge al volo, anche in sosta.', z: [['giorno', 780, 120, 140, 130]] },
      { n: 'settimana-autista', via: [[846, 185], 'giorno'], clic: [472, 1930], posa: [640, 700], t: 'La settimana di lavoro: solo i viaggi di chi ha fatto l\'accesso.', z: TASTI.concat([['dettaglio', 42, 810, 860, 600]]) },
      { n: 'dettaglio', clic: [477, 1000], posa: [700, 1350], t: 'Il dettaglio mostra mezzo, cliente e ora di rientro. I prezzi non compaiono.', z: [['settimana-autista', 780, 120, 140, 130]] },
      { n: 'mese', via: [[846, 185], 'settimana-autista'], clic: [788, 1930], posa: [600, 1250], t: 'Il mese, con i giorni di servizio segnati e i prossimi viaggi sotto.', z: TASTI }
    ] },
    // il telefono centrale dei tre: il dito passa per il menu in basso
    tasca: { w: 945, h: 2048, stretta: 945, tocco: 1, passi: [
      { n: 'giorno', clic: [157, 1910], posa: [560, 1560], t: 'Giorno: il viaggio in corso, con tappe, ordine di servizio e chilometri.', z: TASTI },
      { n: 'settimana-autista', clic: [472, 1910], posa: [620, 1300], t: 'Settimana: i viaggi assegnati, giorno per giorno.', z: TASTI },
      { n: 'mese', clic: [788, 1910], posa: [560, 1420], t: 'Mese: i giorni di servizio e i prossimi viaggi.', z: TASTI }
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

  /* Plancia: il viaggio da assegnare e il controllo delle sovrapposizioni */
  var pl = document.getElementById('plancia');
  if (!pl) return;
  var carta = pl.querySelector('.pl-viaggio'), esito = pl.querySelector('.pl-esito'), righe = [].slice.call(pl.querySelectorAll('.riga'));
  var DA = 8, A = 13, INIZIO = 5, ORE = 18, toccata = false, invito = esito.textContent;
  righe.forEach(function (r) {
    var i = r.querySelector('i'), d = r.dataset;
    i.style.setProperty('--a', (d.da - INIZIO) / ORE * 100 + '%'); i.style.setProperty('--l', (d.a - d.da) / ORE * 100 + '%');
    var p = document.createElement('i'); p.className = 'prova'; p.textContent = 'Gardaland';
    p.style.setProperty('--a', (DA - INIZIO) / ORE * 100 + '%'); p.style.setProperty('--l', (A - DA) / ORE * 100 + '%');
    i.parentNode.appendChild(p);
    r.addEventListener('click', function () { toccata = true; prova(r); });
  });
  function pulisci() { righe.forEach(function (r) { r.classList.remove('ok', 'no', 'sopra'); }); }
  function prova(r) {
    pulisci();
    var no = r.dataset.da < A && r.dataset.a > DA;
    void r.offsetWidth; r.classList.add(no ? 'no' : 'ok');
    esito.className = 'pl-esito ' + (no ? 'no' : 'ok');
    esito.textContent = no ? r.dataset.nome + ': in quelle ore ha già un altro viaggio. Prova un altro mezzo.' : r.dataset.nome + ': nessun altro impegno dalle 8 alle 13. Viaggio assegnato.';
  }
  var h = new Date(), t = h.getHours() + h.getMinutes() / 60;
  if (t >= INIZIO && t <= INIZIO + ORE) {
    var l = document.createElement('span'); l.className = 'adesso'; l.title = 'Adesso';
    l.style.left = 'calc(var(--nome) + (100% - var(--nome)) * ' + (t - INIZIO) / ORE + ')';
    pl.querySelector('.pl-righe').appendChild(l);
  }
  // Trascinamento col mouse; col dito si tocca il mezzo, cosi' la pagina scorre.
  carta.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button) return;
    e.preventDefault(); toccata = true; pulisci();
    var x = e.clientX, y = e.clientY, su = null;
    carta.classList.add('preso');
    function mv(e) {
      carta.style.transform = 'translate(' + (e.clientX - x) + 'px,' + (e.clientY - y) + 'px) scale(.96)';
      var el = document.elementFromPoint(e.clientX, e.clientY); su = el && el.closest('.riga');
      righe.forEach(function (r) { r.classList.toggle('sopra', r === su); });
    }
    function via(e) {
      removeEventListener('pointermove', mv); removeEventListener('pointerup', via); removeEventListener('pointercancel', via);
      carta.classList.remove('preso'); carta.style.transform = ''; pulisci();
      if (su && e.type === 'pointerup') prova(su);
    }
    addEventListener('pointermove', mv); addEventListener('pointerup', via); addEventListener('pointercancel', via);
  });
  // Una sola dimostrazione, poi la plancia resta a chi visita.
  if (!fermo.matches && 'IntersectionObserver' in window) new IntersectionObserver(function (v, o) {
    if (!v[0].isIntersecting) return; o.disconnect();
    [[1400, function () { prova(righe[0]); }], [4600, function () { prova(righe[2]); }], [8200, function () { pulisci(); esito.className = 'pl-esito'; esito.textContent = invito; }]]
      .forEach(function (s) { setTimeout(function () { if (!toccata) s[1](); }, s[0]); });
  }, { threshold: .6 }).observe(pl);
})();
