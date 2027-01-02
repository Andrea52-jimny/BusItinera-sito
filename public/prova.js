/*
 * prova.js: demo cliccabile di BusItinera, tutta dentro il browser.
 * Non chiama alcun server e non salva niente (né cookie né localStorage): lo
 * stato vive nella variabile S e si azzera ricaricando. È una ricostruzione
 * fatta apposta per il sito, non contiene codice del gestionale.
 */
(function () {
  'use strict';
  var DENTRO = /[?&]dentro/.test(location.search);
  if (DENTRO) document.documentElement.classList.add('dentro');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var euro = function (n) { return n.toLocaleString('it-IT', { style: 'currency', currency: 'EUR', useGrouping: 'always' }); };
  var due = function (n) { return (n < 10 ? '0' : '') + n; };
  var ora = function (d) { return due(d.getHours()) + ':' + due(d.getMinutes()); };
  var gma = function (d) { return due(d.getDate()) + '/' + due(d.getMonth() + 1) + '/' + d.getFullYear(); };
  var iso = function (d) { return d.getFullYear() + '-' + due(d.getMonth() + 1) + '-' + due(d.getDate()); };
  var inizio = function (d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  var piu = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes()); };
  var tra = function (g, h, m) { var o = new Date(); return new Date(o.getFullYear(), o.getMonth(), o.getDate() + g, h, m || 0); };
  var anno = new Date().getFullYear(), pagina = $('#pagina'), fin = $('#finestra'), S;

  var MEZZI = [
    { id: 1, nome: 'Corriera Blu', targa: 'DEMO002', tipo: 'Pullman', mod: 'Mercedes Tourismo', c: '#2563eb' },
    { id: 2, nome: 'Corriera Rossa', targa: 'DEMO006', tipo: 'Pullman', mod: 'Iveco Crossway', c: '#c92525' },
    { id: 3, nome: 'Corriera Verde', targa: 'DEMO004', tipo: 'Pullman', mod: 'Setra S 515 HD', c: '#15803d' },
    { id: 4, nome: 'Scuolabus Giallo', targa: 'DEMO001', tipo: 'Scuolabus', mod: 'Iveco Daily', c: '#f2b51d', t: '#2a1c00' },
    { id: 5, nome: 'NCC Nera', targa: 'DEMO003', tipo: 'NCC', mod: 'Volkswagen Caravelle', c: '#1f2937' },
    { id: 6, nome: 'Minibus Bianco', targa: 'DEMO007', tipo: 'Altro', mod: 'Ford Transit', c: '#64748b' }
  ];
  var AUTISTI = ['Luigi Bianchi', 'Mario Rossi', 'Giulia Verdi', 'Francesco Esposito', 'Marco Ferri'];
  var CLIENTI = ['Istituto Comprensivo Dante', 'Rossi Viaggi Srl', 'Parrocchia San Zeno', 'Hotel Lago Blu', 'Comune di Verona', 'Bianchi Tour'];

  function nuovo() {
    var n = 30, V = function (cli, da, a, p, r, v, aut, prezzo, x) {
      return Object.assign({ id: ++n, num: 'V' + n + '/' + anno, cli: cli, da: da, a: a, tappa: '', p: p, r: r, v: v, aut: [aut], prezzo: prezzo, note: '', kmP: '', kmR: '', chiuso: false, fatt: '', pagato: false }, x);
    };
    // una partenza fissa a due ore fa cadrebbe a cavallo della mezzanotte: il viaggio appena finito sta a ieri
    S = {
      vista: 'calendario', mese: inizio(new Date()), modo: 'mese', giorno: inizio(new Date()), filtro: 'tutti', autista: 'Luigi Bianchi', fuori: {}, prove: {},
      viaggi: [
        V('Rossi Viaggi Srl', 'Verona', 'Innsbruck', tra(-9, 7), tra(-8, 20), 3, 'Francesco Esposito', 1950, { chiuso: true, fatt: 'xml', pagato: true }),
        V('Comune di Verona', 'Verona', 'Vicenza', tra(-4, 8), tra(-4, 13), 4, 'Mario Rossi', 420),
        V('Hotel Lago Blu', 'Lazise', 'Milano', tra(-1, 9), tra(-1, 19), 5, 'Luigi Bianchi', 760),
        V('Istituto Comprensivo Dante', 'Verona', 'Napoli', tra(-1, 21), tra(1, 21), 1, 'Luigi Bianchi', 3020, { tappa: 'Cassino', kmP: '120300' }),
        V('Parrocchia San Zeno', 'Verona', 'Assisi', tra(2, 5, 30), tra(3, 22), 2, 'Francesco Esposito', 1595),
        V('Bianchi Tour', 'Verona', 'Venezia', tra(4, 7), tra(4, 20), 3, 'Luigi Bianchi', 890),
        V('Comune di Verona', 'Verona', 'Trento', tra(5, 8), tra(5, 18), 4, '', 540, { aut: [] }),
        V('Rossi Viaggi Srl', 'Verona', 'Monaco di Baviera', tra(8, 6), tra(11, 21), 1, 'Marco Ferri', 4200),
        V('Hotel Lago Blu', 'Lazise', 'Bergamo', tra(9, 10), tra(9, 16), 5, 'Giulia Verdi', 380)
      ],
      nol: [
        { id: 1, nol: true, num: 'N7/' + anno, cli: 'Bianchi Tour', luogo: 'Verona', p: tra(0, 9), r: tra(2, 12), v: 3, aut: [] },
        { id: 2, nol: true, num: 'N8/' + anno, cli: 'Hotel Lago Blu', luogo: 'Lazise', p: tra(4, 9), r: tra(6, 18), v: 5, aut: [] }
      ],
      prev: [
        { id: 1, num: anno + '/0024', cli: 'Istituto Comprensivo Dante', da: 'Verona', a: 'Firenze', p: tra(16, 6, 30), r: tra(16, 22), prezzo: 1450, stato: 'Inviato' },
        { id: 2, num: anno + '/0023', cli: 'Comune di Verona', da: 'Verona', a: 'Torino', p: tra(20, 6), r: tra(20, 21), prezzo: 980, stato: 'Bozza' },
        { id: 3, num: anno + '/0022', cli: 'Rossi Viaggi Srl', da: 'Verona', a: 'Innsbruck', p: tra(-9, 7), r: tra(-8, 20), prezzo: 1950, stato: 'Convertito' },
        { id: 4, num: anno + '/0021', cli: 'Hotel Lago Blu', da: 'Lazise', a: 'Milano', p: tra(-1, 9), r: tra(-1, 19), prezzo: 760, stato: 'Convertito', viaggio: 33 },
        { id: 5, num: anno + '/0020', cli: 'Parrocchia San Zeno', da: 'Verona', a: 'Assisi', p: tra(2, 5, 30), r: tra(3, 22), prezzo: 1595, stato: 'Convertito', viaggio: 35 }
      ],
      fatt: [
        { id: 1, num: anno + '/0041', cli: 'Rossi Viaggi Srl', desc: 'Verona → Innsbruck', tot: 1950, xml: true, pag: true, viaggio: 31 },
        { id: 2, num: anno + '/0040', cli: 'Bianchi Tour', desc: 'Verona → Gardaland', tot: 822, xml: true, pag: false },
        { id: 3, num: '', cli: 'Parrocchia San Zeno', desc: 'Acconto per Verona → Assisi', tot: 500, xml: false, pag: false }
      ],
      nv: n, nf: 41
    };
  }

  var mezzo = function (id) { return MEZZI.filter(function (m) { return m.id === +id; })[0]; };
  var trova = function (l, id) { return l.filter(function (x) { return x.id === +id; })[0]; };
  var stile = function (v) { var m = mezzo(v); return '--c:' + m.c + (m.t ? ';--t:' + m.t : ''); };
  var tratta = function (t) { return t.nol ? 'Noleggio, ' + esc(t.cli) : esc(t.da) + ' → ' + esc(t.a); };
  var guida = function (t) { return esc(t.aut.join(', ')) || 'Autista da assegnare'; };
  var servizi = function () { return S.viaggi.concat(S.nol); };
  var apre = function (t) { return ' data-az="' + (t.nol ? 'noleggio' : 'apri') + '" data-id="' + t.id + '"'; };
  var delGiorno = function (g) { return servizi().filter(function (t) { return t.p < piu(g, 1) && t.r >= g; }).sort(function (a, b) { return a.p - b.p; }); };
  function impegni(p, r, salvo) { return servizi().filter(function (t) { return (t.nol || t.id !== salvo) && t.p < r && t.r > p; }); }
  function stato(t) {
    var o = new Date();
    if (t.chiuso) return '<span class="tag">Chiuso</span>';
    if (t.nol) return t.r < o ? '<span class="tag bl">Riconsegnato</span>' : t.p <= o ? '<span class="tag gi">In corso</span>' : '<span class="tag ok">Prenotato</span>';
    if (t.p <= o && t.r >= o) return '<span class="tag gi">In viaggio</span>';
    if (t.r < o) return '<span class="tag bl">Rientrato</span>';
    return '<span class="tag ok">Pianificato</span>';
  }

  var tAvv;
  function avvisa(t) { var a = $('#avviso'); a.textContent = t; if (fin.open) fin.appendChild(a); else document.body.appendChild(a); void a.offsetWidth; a.classList.add('su'); clearTimeout(tAvv); tAvv = setTimeout(function () { a.classList.remove('su'); }, 4200); }
  function fatta(k) { S.prove[k] = true; }

  var IC = {
    calendario: '<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    viaggi: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5zM9 4v13M15 6.5v13"/>',
    preventivi: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>',
    fatture: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8.5h6M9 12.5h6"/>',
    veicoli: '<rect x="3" y="3.5" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',
    autista: '<rect x="6" y="2.5" width="12" height="19" rx="2.6"/><path d="M10.5 18.5h3"/>'
  };
  var VISTE = [['calendario', 'Calendario'], ['viaggi', 'Viaggi/Noleggi'], ['preventivi', 'Preventivi'], ['fatture', 'Fatture'], ['veicoli', 'Veicoli'], ['autista', DENTRO ? 'Autista' : 'Telefono autista']];
  var stretto = function () { return matchMedia('(max-width:640px)').matches; };
  var NUOVO = '<button type="button" class="b p" data-az="nuovo">Nuovo viaggio</button>';

  function prove() {
    var l = [['conflitto', 'Assegna un mezzo già occupato'], ['converti', 'Trasforma un preventivo in viaggio'], ['incassa', 'Crea e incassa una fattura']];
    var n = l.filter(function (x) { return S.prove[x[0]]; }).length;
    return '<div class="prove"><b>' + (n === 3 ? 'Hai provato tutto.' : 'Tre cose da provare:') + '</b>' + l.map(function (x) {
      return S.prove[x[0]] ? '<span class="fatta">✓ ' + x[1] + '</span>' : '<button type="button" data-az="prova" data-k="' + x[0] + '">' + x[1] + '</button>';
    }).join('') + (n === 3 ? '<a href="index.html#contatti" target="_top">Richiedi una demo con i tuoi dati</a>' : '') + '</div>';
  }

  var riga = function (t) {
    return '<button type="button" class="el" style="' + stile(t.v) + '"' + apre(t) + '><span class="n">' + esc(t.num) + '</span><span><b>' + tratta(t) + '</b><br><small>' + gma(t.p) + ' ' + ora(t.p) + ', ' + esc(mezzo(t.v).nome) + (t.nol ? '' : ', ' + guida(t)) + '</small></span><span class="q">' + stato(t) + '</span></button>';
  };

  var P = {};
  // Le tre viste: mese (barre), settimana (riquadri a fasce), mezzi (una riga per mezzo)
  function barra(t, a, b, f) {
    var m = S.modo, dove = ';grid-column:' + a + '/' + b + ';grid-row:' + f, h;
    if (m === 'mese') h = ora(t.p) + ' ' + esc(mezzo(t.v).nome) + ', ' + tratta(t);
    else {
      var corto = function (d) { return d.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric' }) + ', '; };
      h = '<b>' + (t.nol ? '<i>Noleggio</i> ' : '') + ora(t.p) + ' – ' + (+inizio(t.p) === +inizio(t.r) ? '' : corto(t.r)) + ora(t.r) + '</b><span>' + (t.nol ? 'Riconsegna: ' + esc(t.luogo) : tratta(t)) + '</span>' +
        (m === 'settimana' ? '<small>' + esc(mezzo(t.v).nome) + '</small>' : '') + '<small>' + (t.nol ? esc(t.cli) : guida(t)) + '</small>';
    }
    return '<button type="button" class="ev' + (t.chiuso ? ' chiuso' : '') + (t.nol ? ' nol' : '') + '" style="' + stile(t.v) + dove + '"' + apre(t) + ' title="' + esc(t.num) + '">' + h + '</button>';
  }
  // una fila di sette giorni con i servizi impilati; col e' la prima colonna dei giorni
  function fila(lun, lista, col, posto) {
    var dom = piu(lun, 7), file = [], celle = '', barre = '', altri = {}, oggi = +inizio(new Date()), mese = S.modo === 'mese';
    lista.filter(function (t) { return t.p < dom && t.r >= lun; }).sort(function (a, b) { return a.p - b.p; }).forEach(function (t) {
      var a = Math.max(0, Math.round((inizio(t.p) - lun) / 864e5)), b = Math.min(6, Math.round((inizio(t.r) - lun) / 864e5)), f = 0;
      while (file[f] !== undefined && file[f] >= a) f++;
      file[f] = b;
      if (f >= posto) { for (var q = a; q <= b; q++) altri[q] = (altri[q] || 0) + 1; return; }
      barre += barra(t, a + col, b + col + 1, f + (mese ? 2 : 1));
    });
    for (var g = 0; g < 7; g++) {
      var d = piu(lun, g);
      celle += '<button type="button" class="giorno' + (mese && d.getMonth() !== S.mese.getMonth() ? ' fuori' : '') + (+d === oggi ? ' oggi' : '') + (+d === +S.giorno ? ' scelto' : '') + '" style="grid-column:' + (g + col) + '/' + (g + col + 1) + '" data-az="giorno" data-g="' + iso(d) + '" aria-label="' + d.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }) + '">' + (altri[g] ? '<i class="altri">+' + altri[g] + '</i>' : '') + (mese ? '<span>' + d.getDate() + '</span>' : '') + '</button>';
    }
    return celle + barre;
  }
  P.calendario = function () {
    var m = S.mese, modo = S.modo, mese = modo === 'mese', primo = mese ? new Date(m.getFullYear(), m.getMonth(), 1) : m, NG = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];
    var da = piu(inizio(primo), -((primo.getDay() + 6) % 7)), h = '', testata, attivi = MEZZI.filter(function (x) { return !S.fuori[x.id]; });
    if (mese) {
      var n = Math.ceil(((primo.getDay() + 6) % 7 + new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()) / 7);
      for (var w = 0; w < n; w++) h += '<div class="sett" style="grid-template-rows:30px">' + fila(piu(da, w * 7), servizi(), 1, DENTRO ? (stretto() ? 3 : 2) : 99) + '</div>';
      testata = NG.map(function (g) { return '<span>' + g + '</span>'; }).join('');
    } else {
      testata = (modo === 'mezzi' ? '<span class="mz">Mezzo</span>' : '') + NG.map(function (g, i) {
        var d = piu(da, i), l = delGiorno(d), lib = attivi.filter(function (x) { return !l.some(function (t) { return t.v === x.id; }); }).length;
        return '<span' + (+d === +inizio(new Date()) ? ' class="oggi"' : '') + '>' + g + ' <b>' + d.getDate() + '</b>' + (modo === 'mezzi' ? '<small>' + lib + (lib === 1 ? ' libero' : ' liberi') + '</small>' : '') + '</span>';
      }).join('');
      h = modo === 'settimana' ? '<div class="sett">' + fila(da, servizi(), 1, 99) + '</div>' : attivi.map(function (x) {
        return '<div class="sett"><div class="mz"><span class="pal" style="--c:' + x.c + '"></span><b>' + x.nome + '<small>' + x.targa + '</small></b></div>' + fila(da, servizi().filter(function (t) { return t.v === x.id; }), 2, 99) + '</div>';
      }).join('');
    }
    var fine = piu(da, 6), tit = mese ? m.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' }) : da.getDate() + (da.getMonth() === fine.getMonth() ? '' : ' ' + da.toLocaleDateString('it-IT', { month: 'short' })) + ' – ' + fine.toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' });
    return '<div class="testa"><h1>Calendario</h1>' + NUOVO + '</div>' + prove() +
      '<div class="cal-t"><button type="button" class="b" data-az="sposta" data-d="-1" aria-label="Indietro">‹</button><h2>' + tit + '</h2><button type="button" class="b" data-az="sposta" data-d="1" aria-label="Avanti">›</button><button type="button" class="b" data-az="oggi">Oggi</button>' +
      '<span class="seg">' + [['mese', 'Mese'], ['settimana', 'Settimana'], ['mezzi', 'Mezzi']].map(function (x) { return '<button type="button" data-az="modo" data-m="' + x[0] + '" aria-pressed="' + (modo === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</span></div>' +
      '<div class="mese v-' + modo + '"><div class="gg"' + (mese ? ' aria-hidden="true"' : '') + '>' + testata + '</div>' + h + '</div>' +
      '<div class="solo-tel"><div class="testa"><h2>' + S.giorno.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }) + '</h2></div><div class="elenco">' + (delGiorno(S.giorno).map(riga).join('') || '<p class="muto">Nessun servizio in questo giorno.</p>') + '<button type="button" class="b" data-az="nuovo" data-g="' + iso(S.giorno) + '">Aggiungi un viaggio in questo giorno</button></div></div>';
  };
  P.viaggi = function () {
    var l = S.viaggi.filter(function (t) { return S.filtro === 'tutti' || (S.filtro === 'chiusi') === t.chiuso; }).sort(function (a, b) { return b.p - a.p; });
    return '<div class="testa"><h1>Viaggi/Noleggi</h1><span class="seg" style="margin:0">' + [['tutti', 'Tutti'], ['aperti', 'Aperti'], ['chiusi', 'Chiusi']].map(function (f) { return '<button type="button" data-az="filtro" data-f="' + f[0] + '" aria-pressed="' + (S.filtro === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</span>' + NUOVO + '</div><div class="elenco">' + (l.map(riga).join('') || '<p class="muto">Nessun viaggio con questo filtro.</p>') + '</div>';
  };
  P.preventivi = function () {
    var c = { Inviato: 'bl', Convertito: 'ok' };
    return '<div class="testa"><h1>Preventivi</h1></div><div class="griglia">' + S.prev.map(function (p) {
      return '<article class="scheda"><div class="r"><b>' + p.num + '</b><span class="tag ' + (c[p.stato] || '') + '">' + p.stato + '</span></div><h2>' + tratta(p) + '</h2><p class="muto">' + esc(p.cli) + '<br>' + gma(p.p) + ', dalle ' + ora(p.p) + ' alle ' + ora(p.r) + '</p><p><b>' + euro(p.prezzo) + '</b> <span class="muto">IVA inclusa</span></p><div class="az">' +
        (p.stato === 'Bozza' ? '<button type="button" class="b s" data-az="invia" data-id="' + p.id + '">Segna come inviato</button>' : p.stato === 'Inviato' ? '<button type="button" class="b p" data-az="converti" data-id="' + p.id + '">Converti in viaggio</button>' : '<button type="button" class="b" data-az="apri" data-id="' + (p.viaggio || 31) + '">Vai al viaggio</button>') + '</div></article>';
    }).join('') + '</div>';
  };
  P.fatture = function () {
    var ap = S.fatt.filter(function (f) { return f.xml && !f.pag; }).reduce(function (s, f) { return s + f.tot; }, 0);
    return '<div class="testa"><h1>Fatture</h1></div><p class="riq">Da incassare: <b>' + euro(ap) + '</b><br><span class="muto">Le nuove fatture nascono dal viaggio: aprilo e scegli «Emetti fattura».</span></p><div class="griglia">' + S.fatt.map(function (f) {
      return '<article class="scheda"><div class="r"><b>' + (f.num || 'Senza numero') + '</b><span>' + (f.xml ? '<span class="tag bl">XML creato</span>' : '<span class="tag">Bozza</span>') + (f.pag ? ' <span class="tag ok">Incassata</span>' : '') + '</span></div><h2>' + esc(f.cli) + '</h2><p class="muto">' + esc(f.desc) + '</p><p><b>' + euro(f.tot) + '</b><br><span class="muto">Imponibile ' + euro(f.tot / 1.1) + ', IVA 10% ' + euro(f.tot - f.tot / 1.1) + '</span></p><div class="az">' +
        (!f.xml ? '<button type="button" class="b p" data-az="xml" data-id="' + f.id + '">Crea XML</button><button type="button" class="b del" data-az="elimfatt" data-id="' + f.id + '">Elimina bozza</button>' : !f.pag ? '<button type="button" class="b s" data-az="incassa" data-id="' + f.id + '">Incassa</button>' : '') + '</div></article>';
    }).join('') + '</div>';
  };
  P.veicoli = function () {
    return '<div class="testa"><h1>Veicoli</h1></div><p class="muto" style="margin-bottom:14px">Un mezzo fuori servizio non compare fra quelli da assegnare.</p><div class="griglia">' + MEZZI.map(function (m) {
      var f = S.fuori[m.id], pr = servizi().filter(function (t) { return t.v === m.id && t.r > new Date(); }).sort(function (a, b) { return a.p - b.p; })[0];
      return '<article class="scheda"><div class="r"><h2><span class="pal" style="--c:' + m.c + '"></span>' + m.nome + '</h2><span class="tag ' + (f ? 'no' : 'ok') + '">' + (f ? 'Fuori servizio' : 'Attivo') + '</span></div><p class="muto">' + m.targa + ', ' + m.tipo + ', ' + m.mod + '</p><p>' + (pr ? 'Prossimo impegno: ' + tratta(pr) + ', ' + gma(pr.p) : 'Nessun impegno in programma') + '</p><div class="az"><button type="button" class="b" data-az="fuori" data-id="' + m.id + '">' + (f ? 'Rimetti in servizio' : 'Metti fuori servizio') + '</button></div></article>';
    }).join('') + '</div>';
  };
  P.autista = function () {
    var o = new Date(), l = S.viaggi.filter(function (t) { return t.aut.indexOf(S.autista) >= 0 && !t.chiuso; }).sort(function (a, b) { return a.p - b.p; });
    return '<div class="testa"><h1>Telefono autista</h1></div><div class="tel-w"><div class="tel"><header>' + esc(S.autista) + '</header><div class="in">' + (l.map(function (t) {
      var on = t.p <= o && t.r >= o, fine = t.r < o;
      return '<div class="vg' + (on ? ' ora' : '') + '" style="--c:' + mezzo(t.v).c + '"><small>' + (on ? '● In corso' : fine ? 'Rientrato' : 'In programma') + ', ' + gma(t.p) + ' ' + ora(t.p) + '</small><b>' + tratta(t) + '</b>' + (t.tappa ? '<small>Tappa: ' + esc(t.tappa) + '</small>' : '') + '<small>' + mezzo(t.v).nome + ', ' + esc(t.cli) + '</small><small>Rientro ' + gma(t.r) + ' ' + ora(t.r) + '</small>' +
        (on || fine ? '<div class="km"><label><small>Km partenza</small><input inputmode="numeric" maxlength="7" data-km="kmP" data-id="' + t.id + '" value="' + esc(t.kmP) + '"></label><label><small>Km ritorno</small><input inputmode="numeric" maxlength="7" data-km="kmR" data-id="' + t.id + '" value="' + esc(t.kmR) + '"></label></div><button type="button" data-az="completa" data-id="' + t.id + '"' + (on ? ' disabled' : '') + '>Viaggio completato</button>' + (on ? '<small>Attivabile dopo l\'orario di rientro</small>' : '') : '') + '</div>';
    }).join('') || '<p>Nessun viaggio assegnato.</p>') + '</div></div><div><label class="c" style="max-width:320px;margin-bottom:18px">Guarda il telefono di<select data-cambia="autista">' + AUTISTI.map(function (a) { return '<option' + (a === S.autista ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label><p style="max-width:52ch">Ogni autista vede solo i propri viaggi, senza prezzi. Inserisci i chilometri o segna un viaggio come completato, poi aprilo dal calendario: l\'ufficio trova già tutto aggiornato.</p></div></div>';
  };

  /* Nel riquadro in home non si scorre: gli elenchi si dividono in pagine secondo l'altezza che c'è */
  function impagina() {
    var box = $('.tel .in', pagina) || $('.elenco,.griglia', pagina);
    if (!box || S.vista === 'calendario') return;
    var figli = [].slice.call(box.children), fondo = pagina.getBoundingClientRect().bottom - (S.vista === 'autista' ? 28 : 8);
    var mostra = function (da, a) { figli.forEach(function (c, i) { c.style.display = i >= da && i < a ? '' : 'none'; }); };
    var ci = function (da, lim) { mostra(da, figli.length); for (var i = da; i < figli.length; i++) if (figli[i].getBoundingClientRect().bottom > lim) return Math.max(i, da + 1); return figli.length; };
    if (ci(0, fondo) === figli.length) return;
    var tagli = [0];
    while (tagli[tagli.length - 1] < figli.length) tagli.push(ci(tagli[tagli.length - 1], fondo - 46));
    var n = tagli.length - 1; S.pg = Math.min(S.pg || 0, n - 1);
    mostra(tagli[S.pg], tagli[S.pg + 1]);
    pagina.insertAdjacentHTML('beforeend', '<div class="pagine"><button type="button" class="b" data-az="pg" data-d="-1" aria-label="Pagina precedente"' + (S.pg ? '' : ' disabled') + '>‹</button><span>' + (S.pg + 1) + ' di ' + n + '</span><button type="button" class="b" data-az="pg" data-d="1" aria-label="Pagina successiva"' + (S.pg < n - 1 ? '' : ' disabled') + '>›</button></div>');
  }
  function disegna(fuoco) {
    $('#menu').innerHTML = VISTE.map(function (v) { return '<button type="button" data-az="vista" data-v="' + v[0] + '"' + (v[0] === S.vista ? ' aria-current="page"' : '') + '><svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + IC[v[0]] + '</svg>' + v[1] + '</button>'; }).join('');
    pagina.innerHTML = P[S.vista]();
    if (DENTRO) impagina();
    if (fuoco) { var c = $('#menu [aria-current]'), m = $('#menu'); m.scrollLeft = c.offsetLeft - (m.clientWidth - c.offsetWidth) / 2; scrollTo(0, 0); pagina.focus({ preventScroll: true }); }
  }
  function vai(v) { S.vista = v; S.pg = 0; disegna(true); }

  function apriFin(h) { var a = $('#avviso'), qui = a.parentNode === fin; if (qui) document.body.appendChild(a); fin.innerHTML = h; if (qui) fin.appendChild(a); if (!fin.open) fin.showModal(); }
  function chiudi() { if ($('#avviso').parentNode === fin) document.body.appendChild($('#avviso')); if (fin.open) fin.close(); F = null; }
  var testaF = function (t, x) { return '<div class="ft"><h2 id="fin-t">' + t + '</h2>' + (x || '') + '<button type="button" class="x" data-az="chiudi" aria-label="Chiudi">×</button></div>'; };

  function elencoGiorno(g) {
    var l = delGiorno(S.giorno);
    if (!l.length) return modulo({ gp: g });
    apriFin(testaF(S.giorno.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })) + '<div class="fc"><div class="elenco">' + l.map(riga).join('') + '</div></div><div class="fp"><button type="button" class="b p" data-az="nuovo" data-g="' + g + '">Aggiungi un viaggio</button></div>');
  }
  function noleggio(id) {
    var t = trova(S.nol, id), m = mezzo(t.v), d = function (a, b) { return '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>'; };
    apriFin(testaF('Dettaglio noleggio', '<span class="tag">' + t.num + '</span>') + '<div class="fc"><ul class="perc" style="--c:' + m.c + '"><li>Ritiro <small>' + gma(t.p) + ', ' + ora(t.p) + '</small></li><li>Riconsegna: ' + esc(t.luogo) + ' <small>' + gma(t.r) + ', ' + ora(t.r) + '</small></li></ul><dl class="dati">' +
      d('Cliente', esc(t.cli)) + d('Stato', stato(t)) + d('Mezzo', '<span class="pal" style="--c:' + m.c + '"></span>' + m.nome) + '</dl><p class="muto" style="margin-top:16px">Il mezzo è dato senza autista: finché non rientra, non si può assegnare a un viaggio.</p></div><div class="fp"><button type="button" class="b" data-az="chiudi">Chiudi</button></div>');
  }
  function dettaglio(id) {
    var t = trova(S.viaggi, id); if (!t) return avvisa('Questo viaggio è stato eliminato.');
    var m = mezzo(t.v), d = function (a, b) { return '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>'; };
    apriFin(testaF('Dettaglio viaggio', '<span class="tag">' + t.num + '</span>') + '<div class="fc"><ul class="perc" style="--c:' + m.c + '"><li>' + esc(t.da) + ' <small>' + gma(t.p) + ', ' + ora(t.p) + '</small></li>' + (t.tappa ? '<li>' + esc(t.tappa) + ' <small>tappa</small></li>' : '') + '<li>' + esc(t.a) + ' <small>rientro ' + gma(t.r) + ', ' + ora(t.r) + '</small></li></ul><dl class="dati">' +
      d('Cliente', esc(t.cli)) + d('Stato', stato(t)) + d('Mezzo', '<span class="pal" style="--c:' + m.c + '"></span>' + m.nome) + d('Autista', guida(t)) + d('Prezzo, IVA inclusa', euro(t.prezzo)) + d('Pagamento', t.pagato ? '<span class="tag ok">Pagato</span>' : '<span class="tag gi">Da incassare</span>') + d('Chilometri', t.kmP || t.kmR ? esc(t.kmP || '?') + ' / ' + esc(t.kmR || '?') : 'Non inseriti') + d('Fattura', t.fatt === 'xml' ? 'XML creato' : t.fatt ? 'In bozza' : 'Da emettere') + (t.note ? d('Note', esc(t.note)) : '') + '</dl></div><div class="fp">' +
      (t.fatt ? '<button type="button" class="b s sp" data-az="vista" data-v="fatture">Vai alla fattura</button>' : '<button type="button" class="b p sp" data-az="emetti" data-id="' + t.id + '">Emetti fattura</button>') +
      (t.fatt || t.chiuso ? '' : '<button type="button" class="b del" data-az="elimina" data-id="' + t.id + '">Elimina</button><button type="button" class="b s" data-az="modifica" data-id="' + t.id + '">Modifica</button>') + '<button type="button" class="b" data-az="duplica" data-id="' + t.id + '">Duplica</button></div>');
  }

  /* Modulo del viaggio in tre passi */
  var F = null;
  function modulo(d) {
    F = Object.assign({ id: 0, passo: 0, cli: '', da: 'Verona', a: '', tappa: '', gp: iso(piu(inizio(new Date()), 1)), op: '08:00', gr: '', or: '18:00', v: 0, aut: [], prezzo: '', note: '', err: '' }, d);
    if (!F.gr) F.gr = F.gp;
    disF();
  }
  var data = function (g, o) { var a = g.split('-'), b = o.split(':'); return a.length === 3 && b.length === 2 ? new Date(+a[0], a[1] - 1, +a[2], +b[0], +b[1]) : null; };
  function manca() {
    var p = data(F.gp, F.op), r = data(F.gr, F.or), m = [];
    if (!F.cli) m.push(['cliente', 0]); if (!F.da.trim()) m.push(['partenza', 0]); if (!F.a.trim()) m.push(['destinazione', 0]);
    if (!p || !r) m.push(['date', 0]); else if (r <= p) m.push(['rientro dopo la partenza', 0]);
    if (!F.v) m.push(['mezzo', 1]); if (!(+F.prezzo > 0)) m.push(['prezzo', 2]);
    return m;
  }
  function occupati() {
    var p = data(F.gp, F.op), r = data(F.gr, F.or), o = { v: {}, a: {} };
    if (p && r && r > p) impegni(p, r, F.id).forEach(function (t) { o.v[t.v] = t; t.aut.forEach(function (a) { o.a[a] = t; }); });
    return o;
  }
  function riep() {
    var m = manca(), v = F.v && mezzo(F.v);
    return (F.cli ? esc(F.cli) + ', ' : '') + esc(F.da) + ' → ' + (esc(F.a) || '…') + (v ? ', ' + v.nome : '') + (F.aut.length ? '' : ', autista da assegnare') + (+F.prezzo > 0 ? ', ' + euro(+F.prezzo) : '') + (m.length ? ' <mark>Manca: ' + m.map(function (x) { return x[0]; }).join(', ') + '</mark>' : '');
  }
  function iva() { var n = +F.prezzo; return n > 0 ? 'Imponibile ' + euro(n / 1.1) + ', IVA 10% ' + euro(n - n / 1.1) : 'Scrivi il prezzo come lo dici al cliente: lo scorporo lo fa il programma.'; }
  function disF() {
    var o = occupati(), inp = function (k, e, x) { return '<label class="c">' + e + '<input data-f="' + k + '" value="' + esc(F[k]) + '" ' + (x || 'maxlength="60"') + '></label>'; }, h;
    var ord = function (mappa, k) { return function (a, b) { return !!mappa[k(a)] - !!mappa[k(b)]; }; };
    if (F.passo === 0) h = '<div class="campi"><label class="c tutta">Cliente<select data-f="cli"><option value="">Scegli un cliente</option>' + CLIENTI.map(function (c) { return '<option' + (c === F.cli ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select></label>' + inp('da', 'Partenza') + inp('a', 'Destinazione', 'maxlength="60" placeholder="Es. Gardaland"') + '<div class="tutta">' + inp('tappa', 'Tappa intermedia (facoltativa)') + '</div><div class="campi due tutta">' + inp('gp', 'Data partenza', 'type="date"') + inp('op', 'Ora', 'type="time"') + inp('gr', 'Data rientro', 'type="date"') + inp('or', 'Ora', 'type="time"') + '</div></div>';
    if (F.passo === 1) h = '<div style="display:grid;gap:20px"><fieldset><legend>Mezzo</legend><div class="scelte">' + MEZZI.filter(function (m) { return !S.fuori[m.id]; }).sort(ord(o.v, function (m) { return m.id; })).map(function (m) {
      var t = o.v[m.id]; return '<label class="' + (t ? 'occ' : '') + '"><input type="radio" name="v" data-f="v" value="' + m.id + '"' + (F.v === m.id ? ' checked' : '') + '><span class="pal" style="--c:' + m.c + ';margin:0"></span><span>' + m.nome + '<small>' + (t ? 'Occupato: ' + tratta(t) : 'Libero') + '</small></span></label>';
    }).join('') + '</div></fieldset><fieldset><legend>Autista</legend><div class="scelte">' + AUTISTI.slice().sort(ord(o.a, function (a) { return a; })).map(function (a) {
      var t = o.a[a]; return '<label class="' + (t ? 'occ' : '') + '"><input type="checkbox" data-f="aut" value="' + a + '"' + (F.aut.indexOf(a) >= 0 ? ' checked' : '') + '><span>' + a + '<small>' + (t ? 'Occupato: ' + tratta(t) : 'Libero') + '</small></span></label>';
    }).join('') + '</div></fieldset></div>';
    if (F.passo === 2) h = '<div class="campi"><div class="tutta">' + inp('prezzo', 'Prezzo in euro, IVA inclusa', 'type="number" min="0" max="99999" step="0.01" inputmode="decimal"') + '<p class="muto" id="iva" style="margin-top:6px">' + iva() + '</p></div><label class="c tutta">Note<textarea data-f="note" maxlength="300">' + esc(F.note) + '</textarea></label></div>';
    apriFin(testaF(F.id ? 'Modifica viaggio' : 'Nuovo viaggio') + '<div class="passi" role="tablist">' + ['Il viaggio', 'Mezzo e persone', 'Costi e note'].map(function (t, i) { return '<button type="button" role="tab" data-az="passo" data-i="' + i + '" aria-selected="' + (i === F.passo) + '">' + t + '</button>'; }).join('') + '</div><div class="fc" role="tabpanel">' + (F.err ? '<p class="errore" role="alert">' + F.err + '</p>' : '') + h + '</div><p class="riep">' + riep() + '</p><div class="fp"><button type="button" class="b sp" data-az="chiudi">Annulla</button>' + (F.passo < 2 ? '<button type="button" class="b" data-az="passo" data-i="' + (F.passo + 1) + '">Avanti</button>' : '') + '<button type="button" class="b p" data-az="salva"' + (manca().length ? ' disabled' : '') + '>Salva viaggio</button></div>');
  }
  function conflitto() {
    var o = occupati(), e = [];
    if (o.v[F.v]) e.push(mezzo(F.v).nome + (o.v[F.v].nol ? ': già a noleggio' : ': già in un altro viaggio') + ' in quelle ore (' + o.v[F.v].num + ', ' + tratta(o.v[F.v]) + ').');
    F.aut.forEach(function (a) { if (o.a[a]) e.push(a + ' ha già un altro viaggio in quelle ore (' + o.a[a].num + ').'); });
    F.err = e.join('<br>'); if (e.length) fatta('conflitto'); return e.length;
  }
  function salva() {
    if (manca().length) return;
    if (conflitto()) { F.err += '<br>Scegli una risorsa libera per salvare.'; F.passo = 1; disF(); $('.fc', fin).scrollTop = 0; disegna(); return; }
    var c = { cli: F.cli, da: F.da.trim(), a: F.a.trim(), tappa: F.tappa.trim(), p: data(F.gp, F.op), r: data(F.gr, F.or), v: F.v, aut: F.aut.slice(), prezzo: +F.prezzo, note: F.note.trim() }, t;
    if (F.id) { t = trova(S.viaggi, F.id); Object.assign(t, c); }
    else { S.nv++; t = Object.assign({ id: S.nv, num: 'V' + S.nv + '/' + anno, kmP: '', kmR: '', chiuso: false, fatt: '', pagato: false }, c); S.viaggi.push(t); }
    if (F.prev) { var p = trova(S.prev, F.prev); p.stato = 'Convertito'; p.viaggio = t.id; fatta('converti'); }
    S.mese = inizio(t.p); S.giorno = inizio(t.p); chiudi(); vai('calendario'); avvisa('Viaggio ' + t.num + ' salvato: lo trovi in calendario il ' + gma(t.p) + '.');
  }
  var perModulo = function (t) { return { cli: t.cli, da: t.da, a: t.a, tappa: t.tappa || '', gp: iso(t.p), op: ora(t.p), gr: iso(t.r), or: ora(t.r), prezzo: t.prezzo, note: t.note || '' }; };

  var AZ = {
    vista: function (d) { chiudi(); vai(d.v); },
    ricomincia: function () { chiudi(); nuovo(); vai('calendario'); avvisa('Demo riportata ai dati di partenza.'); },
    chiudi: chiudi,
    nuovo: function (d) { modulo(d.g ? { gp: d.g } : {}); },
    apri: function (d) { dettaglio(d.id); },
    noleggio: function (d) { noleggio(d.id); },
    giorno: function (d) { S.giorno = data(d.g, '00:00'); if (DENTRO) { disegna(); elencoGiorno(d.g); } else if (stretto()) { disegna(); var l = $('.solo-tel').getBoundingClientRect(); if (l.top > innerHeight - 160) scrollBy({ top: l.top - innerHeight / 2 }); } else modulo({ gp: d.g }); },
    sposta: function (d) { S.mese = S.modo === 'mese' ? new Date(S.mese.getFullYear(), S.mese.getMonth() + +d.d, 1) : piu(S.mese, 7 * d.d); disegna(); },
    oggi: function () { S.mese = S.giorno = inizio(new Date()); disegna(); },
    modo: function (d) { S.modo = d.m; if (d.m !== 'mese' && S.giorno.getMonth() === S.mese.getMonth()) S.mese = S.giorno; disegna(); },
    pg: function (d) { S.pg += +d.d; disegna(); },
    filtro: function (d) { S.filtro = d.f; S.pg = 0; disegna(); },
    passo: function (d) { F.passo = +d.i; F.err = ''; disF(); },
    salva: salva,
    modifica: function (d) { var t = trova(S.viaggi, d.id); modulo(Object.assign(perModulo(t), { id: t.id, v: t.v, aut: t.aut.slice() })); },
    duplica: function (d) { modulo(Object.assign(perModulo(trova(S.viaggi, d.id)), { passo: 1 })); avvisa('Copiato tutto tranne mezzo e autista, da scegliere ora.'); },
    elimina: function (d) { var t = trova(S.viaggi, d.id); S.viaggi = S.viaggi.filter(function (x) { return x !== t; }); chiudi(); disegna(); avvisa('Viaggio ' + t.num + ' eliminato.'); },
    emetti: function (d) { var t = trova(S.viaggi, d.id); t.fatt = 'bozza'; S.fatt.unshift({ id: Date.now(), num: '', cli: t.cli, desc: t.da + ' → ' + t.a + ' (' + t.num + ')', tot: t.prezzo, xml: false, pag: false, viaggio: t.id, mia: true }); chiudi(); vai('fatture'); avvisa('Bozza pronta: controllala e premi «Crea XML».'); },
    xml: function (d) { var f = trova(S.fatt, d.id), t = f.viaggio && trova(S.viaggi, f.viaggio); f.xml = true; f.num = anno + '/' + ('000' + (++S.nf)).slice(-4); if (t) t.fatt = 'xml'; disegna(); avvisa('Fattura ' + f.num + ' definitiva. Nella demo il file non viene creato davvero.'); },
    elimfatt: function (d) { var f = trova(S.fatt, d.id), t = f.viaggio && trova(S.viaggi, f.viaggio); if (t) t.fatt = ''; S.fatt = S.fatt.filter(function (x) { return x !== f; }); disegna(); avvisa('Bozza eliminata: il servizio torna da fatturare.'); },
    incassa: function (d) { var f = trova(S.fatt, d.id), t = f.viaggio && trova(S.viaggi, f.viaggio); f.pag = true; if (t) t.pagato = true; if (f.mia) fatta('incassa'); disegna(); avvisa('Fattura ' + f.num + ' incassata' + (t ? ': anche il viaggio risulta pagato.' : '.')); },
    invia: function (d) { trova(S.prev, d.id).stato = 'Inviato'; disegna(); avvisa('Preventivo segnato come inviato. Dalla demo non parte nessuna email.'); },
    converti: function (d) { var p = trova(S.prev, d.id); modulo(Object.assign(perModulo(p), { passo: 1, prev: p.id })); avvisa('I dati del preventivo ci sono già: scegli mezzo e autista.'); },
    fuori: function (d) { S.fuori[d.id] = !S.fuori[d.id]; disegna(); },
    completa: function (d) { var t = trova(S.viaggi, d.id); t.chiuso = true; disegna(); avvisa('Viaggio completato: l\'ufficio lo vede chiuso in calendario.'); },
    prova: function (d) {
      if (d.k === 'conflitto') { var t = S.viaggi.filter(function (x) { return x.p > new Date(); }).sort(function (a, b) { return a.p - b.p; })[0] || S.viaggi[0]; modulo({ cli: 'Hotel Lago Blu', a: 'Gardaland', gp: iso(t.p), op: ora(t.p), gr: iso(t.p), or: '23:00', prezzo: 480, passo: 1 }); avvisa('Scegli una risorsa segnata in rosso e prova a salvare.'); }
      if (d.k === 'converti') { vai('preventivi'); avvisa('Premi «Converti in viaggio» sul preventivo inviato.'); }
      if (d.k === 'incassa') { var c = S.viaggi.filter(function (x) { return x.r < new Date() && !x.fatt; })[0] || S.viaggi.filter(function (x) { return !x.fatt; })[0]; if (c) { dettaglio(c.id); avvisa('Premi «Emetti fattura», poi «Crea XML» e «Incassa».'); } else { vai('fatture'); } }
    }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-az]');
    if (b) AZ[b.dataset.az](b.dataset);
    else if (e.target === fin) chiudi();
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset;
    if (k.km) { e.target.value = e.target.value.replace(/\D/g, ''); trova(S.viaggi, k.id)[k.km] = e.target.value; }
    if (!k.f || !F) return;
    var v = e.target.value;
    if (k.f === 'aut') F.aut = [].map.call(fin.querySelectorAll('[data-f=aut]:checked'), function (x) { return x.value; });
    else F[k.f] = k.f === 'v' ? +v : v;
    if (k.f === 'gp' && F.gr < F.gp) { F.gr = F.gp; $('[data-f=gr]', fin).value = F.gr; }
    $('.riep', fin).innerHTML = riep(); $('[data-az=salva]', fin).disabled = manca().length > 0;
    if ($('#iva', fin)) $('#iva', fin).textContent = iva();
    if (k.f === 'v' || k.f === 'aut') {
      conflitto(); var er = $('.errore', fin), fc = $('.fc', fin);
      if (F.err) { if (!er) { fc.insertAdjacentHTML('afterbegin', '<p class="errore" role="alert"></p>'); er = $('.errore', fin); } er.innerHTML = F.err; } else if (er) er.remove();
    }
  });
  document.addEventListener('change', function (e) { if (e.target.dataset.cambia === 'autista') { S.autista = e.target.value; S.pg = 0; disegna(); $('[data-cambia]').focus(); } });
  fin.addEventListener('close', function () { chiudi(); if (S.vista === 'calendario') disegna(); });

  nuovo(); disegna();
  if (DENTRO) {
    var largo = innerWidth;
    if (document.fonts) document.fonts.ready.then(function () { disegna(); });
    addEventListener('resize', function () { if (innerWidth !== largo) { largo = innerWidth; disegna(); } });
  }
})();
