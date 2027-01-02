/*
 * demo.js: le demo animate della home e delle pagine dei pacchetti.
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
  var MENU = [['calendario', 22, 141, 175, 34], ['preventivi', 22, 216, 175, 34], ['fatture', 22, 254, 175, 34], ['veicoli', 22, 329, 175, 34]];
  var VISTE = [['calendario', 1315, 85, 49, 30], ['settimana', 1366, 85, 70, 30], ['mezzi', 1494, 85, 51, 30]];
  var TASTI = [['giorno', 0, 1905, 236, 143], ['settimana-autista', 236, 1905, 236, 143], ['mese', 472, 1905, 236, 143], ['rifornimenti', 708, 1905, 237, 143]];
  var DEMO = {
    // le pagine dei pacchetti
    comuni: { w: 1760, h: 803, stretta: 760, passi: [
      { n: 'preventivi', clic: [134, 286], posa: [620, 480], t: 'Il preventivo: quando il cliente accetta, un clic lo converte in viaggio o noleggio.', z: [['calendario', 27, 173, 214, 42], ['fatture', 27, 311, 214, 42], ['veicoli', 27, 403, 214, 42], ['clienti', 27, 357, 214, 42]] },
      { n: 'calendario', clic: [134, 194], posa: [980, 420], t: 'Il calendario: ogni barra è un servizio, con il colore del suo mezzo.', z: [['preventivi', 27, 265, 214, 42], ['fatture', 27, 311, 214, 42], ['veicoli', 27, 403, 214, 42], ['clienti', 27, 357, 214, 42]] },
      { n: 'fatture', clic: [134, 332], posa: [900, 420], t: 'La fattura elettronica nasce dal servizio finito, senza riscrivere niente.', z: [['preventivi', 27, 265, 214, 42], ['calendario', 27, 173, 214, 42], ['veicoli', 27, 403, 214, 42], ['clienti', 27, 357, 214, 42]] },
      { n: 'veicoli', clic: [134, 424], posa: [820, 400], t: 'I mezzi con le loro scadenze: bollo, assicurazione e revisione avvisano in anticipo.', z: [['preventivi', 27, 265, 214, 42], ['calendario', 27, 173, 214, 42], ['fatture', 27, 311, 214, 42], ['clienti', 27, 357, 214, 42]] },
      { n: 'clienti', clic: [134, 378], posa: [820, 400], t: 'I clienti, ognuno una volta sola: il programma ti avvisa dei doppioni.', z: [['preventivi', 27, 265, 214, 42], ['calendario', 27, 173, 214, 42], ['fatture', 27, 311, 214, 42], ['veicoli', 27, 403, 214, 42]] }
    ] },
    viaggi: { w: 1760, h: 803, stretta: 760, passi: [
      { n: 'calendario', clic: [134, 194], posa: [980, 420], t: 'Il mese intero a colpo d’occhio. Ogni barra è un viaggio.', z: [['viaggio', 1533, 735, 198, 24], ['mezzi', 1669, 110, 63, 27], ['settimana', 1512, 110, 86, 27], ['elenco', 27, 219, 214, 42]] },
      { n: 'viaggio', clic: [1632, 747], posa: [800, 360], t: 'Un clic apre il viaggio: tappe, orari, cliente, mezzo e autisti.', z: [] },
      { n: 'mezzi', via: [[1170, 76], 'calendario'], clic: [1701, 123], posa: [1000, 380], t: 'Una riga per mezzo: vedi subito chi è fuori e quanti sono liberi ogni giorno.', z: [['calendario', 27, 173, 214, 42], ['settimana', 1512, 158, 86, 27], ['elenco', 27, 219, 214, 42]] },
      { n: 'settimana', clic: [1555, 172], posa: [1000, 420], t: 'La settimana, con orari, tratta, mezzo e chi guida.', z: [['calendario', 27, 173, 214, 42], ['mezzi', 1669, 158, 63, 27], ['elenco', 27, 219, 214, 42]] },
      { n: 'elenco', clic: [134, 240], posa: [900, 420], t: 'Tutti i viaggi in un elenco: cerchi per cliente, luogo, mezzo o autista.', z: [['calendario', 27, 173, 214, 42]] }
    ] },
    noleggi: { w: 1760, h: 803, stretta: 760, passi: [
      { n: 'calendario', clic: [134, 194], posa: [900, 420], t: 'Il calendario dei noleggi: da quando a quando, quale mezzo e quale cliente.', z: [['mezzi', 1669, 110, 63, 27], ['elenco', 27, 219, 214, 42], ['preventivi', 27, 265, 214, 42]] },
      { n: 'mezzi', clic: [1701, 123], posa: [1000, 480], t: 'Chi è fuori e chi è libero, giorno per giorno. Un mezzo già dato non si può dare due volte.', z: [['calendario', 27, 173, 214, 42], ['elenco', 27, 219, 214, 42], ['preventivi', 27, 265, 214, 42]] },
      { n: 'elenco', clic: [134, 240], posa: [1100, 560], t: 'I noleggi aperti, ognuno con il suo numero di contratto.', z: [['calendario', 27, 173, 214, 42], ['dettaglio', 292, 222, 473, 155], ['preventivi', 27, 265, 214, 42]] },
      { n: 'dettaglio', clic: [529, 300], posa: [780, 430], t: 'Il noleggio: ritiro, riconsegna, cliente e mezzo. Da qui stampi conferma e contratto.', z: [] },
      { n: 'preventivi', via: [[1160, 76], 'elenco'], clic: [134, 286], posa: [620, 520], t: 'Il preventivo di noleggio, con la cauzione, diventa contratto con un clic.', z: [['calendario', 27, 173, 214, 42], ['elenco', 27, 219, 214, 42]] }
    ] },
    bilancio: { w: 1760, h: 803, stretta: 760, passi: [
      { n: 'mese', clic: [134, 146], posa: [1000, 420], t: 'Quanto ti è restato questo mese, e dove sono andati gli altri soldi.', z: [['noleggi', 790, 237, 77, 36]] },
      { n: 'noleggi', clic: [828, 255], posa: [1000, 420], t: 'Lo stesso conto per i soli noleggi, oppure per tutto insieme.', z: [['mese', 27, 127, 214, 39]] },
      { n: 'mezzo', posa: [900, 540], t: 'Mese per mese, poi mezzo per mezzo: quale rende e quale no.', z: [['mese', 27, 127, 214, 39], ['servizi', 313, 527, 106, 36]] },
      { n: 'servizi', clic: [366, 545], posa: [1300, 600], t: 'Un viaggio in perdita si vede subito, uno per uno.', z: [['mese', 27, 127, 214, 39]] }
    ] },
    feedback: { w: 1760, h: 803, stretta: 760, passi: [
      { n: 'voti', clic: [373, 126], posa: [900, 560], t: 'I voti arrivano già collegati al mezzo e al viaggio. Media e commenti in un posto solo.', z: [['cartelli', 460, 108, 117, 35]] },
      { n: 'cartelli', clic: [519, 126], posa: [900, 400], t: 'Un cartello con il codice per ogni mezzo: li stampi tutti insieme.', z: [['voti', 292, 108, 162, 35]] }
    ] },
    voto: { w: 780, h: 1690, stretta: 780, tocco: 1, passi: [
      { n: 'apre', posa: [390, 900], t: 'Il passeggero inquadra il codice nel mezzo e si apre questa pagina. Nessuna app.', z: [['stelle', 120, 390, 540, 100]] },
      { n: 'stelle', clic: [598, 439], posa: [640, 760], t: 'Tocca le stelle e potrebbe già inviare. Il resto è facoltativo.', z: [['dettagli', 30, 560, 720, 330]] },
      { n: 'dettagli', posa: [560, 900], t: 'Se vuole, dice cosa è andato bene e cosa no: pulizia, comfort, guida, cortesia.', z: [['grazie', 70, 1270, 640, 120]] },
      { n: 'grazie', clic: [390, 1330], posa: [390, 900], t: 'Fatto, in forma anonima. Il voto è già nel tuo gestionale.', z: [] }
    ] },
    // la home
    ufficio: { w: 1568, h: 715, stretta: 660, passi: [
      { n: 'calendario', clic: [109, 158], posa: [1000, 560], t: 'Il mese intero a colpo d\'occhio: ogni barra è un viaggio, con il colore del suo mezzo.', z: MENU.concat(VISTE, [['viaggio', 429, 510, 367, 20]]) },
      { n: 'viaggio', clic: [560, 520], posa: [760, 300], t: 'Un clic sulla barra apre il viaggio: tappe, orari, cliente, mezzo e autisti.', z: [['calendario', 1002, 46, 40, 40], ['calendario', 792, 633, 65, 36]] },
      { n: 'settimana', via: [[1022, 66], 'calendario'], clic: [1401, 100], posa: [1010, 330], t: 'La settimana, giorno per giorno, con orari, tratta, mezzo e chi guida.', z: MENU.concat(VISTE) },
      { n: 'mezzi', clic: [1519, 100], posa: [900, 420], t: 'La settimana mezzo per mezzo: chi è fuori, chi è fermo e quanti sono liberi ogni giorno, divisi per categoria.', z: MENU.concat(VISTE) },
      { n: 'preventivi', clic: [109, 233], posa: [560, 480], t: 'I preventivi con il loro stato. Quando il cliente accetta, un clic li converte in viaggio.', z: MENU },
      { n: 'fatture', clic: [109, 271], posa: [1000, 480], t: 'Le fatture elettroniche: quali XML sono pronti, quali già inviate allo SdI, quali incassate.', z: MENU },
      { n: 'veicoli', clic: [109, 346], posa: [800, 400], t: 'La flotta: targa, categoria, autista abituale, costo al km e stato di ogni mezzo.', z: MENU }
    ] },
    autista: { w: 945, h: 2048, stretta: 945, tocco: 1, passi: [
      { n: 'giorno', clic: [118, 1970], posa: [640, 760], t: 'La giornata si apre sul viaggio in corso, con le tappe in ordine.', z: TASTI.concat([['incorso', 38, 206, 868, 1310]]) },
      { n: 'incorso', clic: [600, 420], posa: [700, 1150], t: 'Un tocco e il viaggio si ingrandisce: si legge al volo, anche in sosta.', z: [['giorno', 790, 20, 140, 130]] },
      { n: 'settimana-autista', via: [[858, 85], 'giorno'], clic: [354, 1970], posa: [640, 700], t: 'La settimana di lavoro: solo i viaggi di chi ha fatto l\'accesso.', z: TASTI.concat([['incorso', 38, 392, 868, 702], ['dettaglio', 38, 1237, 868, 534]]) },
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
          if (p.clic) await premi(p.clic, p.n, g); else { await mostra(p.n); if (g !== giro) throw 0; } segna(i);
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

    tasto(); segna(0); mostra(D.passi[0].n);
    // la prima inquadratura non si muove: si parte già a posto
    scena.style.transition = punta.style.transition = 'none'; inquadra(); void scena.offsetWidth; scena.style.transition = punta.style.transition = '';
    if (!('IntersectionObserver' in window)) { acceso = false; tasto(); return; }
    var iniziato = false;
    new IntersectionObserver(function (v) {
      visibile = v[v.length - 1].isIntersecting;
      if (visibile && !iniziato) { iniziato = true; if (!risparmio) D.passi.forEach(function (p) { carica(p.n); }); if (acceso) parti(); }
      sveglia();
    }, { threshold: .25 }).observe(quadro);
  });
})();
