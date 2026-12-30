/*
 * pacchetti.js: le quattro domande (prezzi.html) e il modulo di richiesta
 * (richiesta.html e fondo della home).
 *
 * Ogni risposta corrisponde a una voce del prezzario della console, così la
 * richiesta arriva già con pacchetto, aggiunte e volume: vedi scelta(). Gli id
 * sono gli stessi di worker/worker.js e di www/api/lib/pacchetti.php.
 *
 * Le risposte passano da una pagina all'altra nell'indirizzo, dopo il #: non
 * si salva niente nel browser e il server non le vede.
 */
(function () {
  'use strict';
  const WORKER = 'https://busitinera-push.ceolandrea006.workers.dev';
  /* Per attivare il captcha Turnstile: crea le chiavi su Cloudflare e incolla qui la
     SITE KEY (il secret va sul Worker: wrangler secret put TURNSTILE_SECRET). */
  const TURNSTILE = '';
  const LISTINO = window.LISTINO || null;             // null: listino in arrivo

  const DOMANDE = {
    guida: { t: 'Chi guida i tuoi mezzi?', o: [
      ['noi', 'Guidate voi', 'Gite, transfer, NCC, scuolabus, linee'],
      ['cliente', 'Guida il cliente', 'Ritira il mezzo e te lo riporta: noleggio senza autista'],
      ['entrambi', 'Tutti e due', 'Fate viaggi con autista e date anche mezzi a noleggio']] },
    tipi: { t: 'Che viaggi fai?', a: 'Puoi sceglierne più di uno.', piu: true, o: [
      ['gite', 'Gite, turismo, transfer', 'Con pullman o minibus'],
      ['ncc', 'NCC con auto o minivan', 'Fino a 9 posti'],
      ['linee', 'Linee o scuolabus', 'Corse che si ripetono con orari fissi']] },
    ufficio: { t: 'In quanti userete il programma?', a: 'Conta chi lavora in ufficio, te compreso. I clienti non contano.', o: [
      ['3', 'Fino a 3 persone'], ['10', 'Da 4 a 10 persone'], ['oltre', 'Più di 10 persone']] },
    volume: { t: 'Quanti servizi fai in un anno?', a: 'Un servizio è un viaggio o un noleggio. Basta una stima.', o: [
      ['1000', 'Fino a 1.000', 'Circa 3 al giorno'], ['5000', 'Da 1.000 a 5.000', 'Fino a 14 al giorno'], ['oltre', 'Più di 5.000', 'Più di 14 al giorno']] },
    extra: { t: 'Ti serve anche altro?', a: 'Scegli quello che vuoi, o niente. Potrai aggiungerlo anche dopo.', piu: true, libera: true, o: [
      ['bilancio', 'Sapere quanto ti resta', 'Ricavi e costi di ogni servizio'],
      ['feedback', 'I voti dei passeggeri', 'Inquadrano un codice sul mezzo e ti lasciano un voto'],
      ['biglietti', 'Vendere i biglietti online', 'In arrivo: ti avviso quando è pronto']] }
  };
  const IN_ARRIVO = { linee: 'Linee', biglietti: 'Biglietti online' };
  const AGGIUNTE = { noleggi: 'Noleggi senza autista', feedback: 'Voti dei passeggeri', bilancio: 'Bilancio', volumi: 'Più di 5.000 servizi l’anno' };
  const DA_TOGLIERE = ['feedback', 'bilancio'];        // le altre vengono da come lavora, non da una voglia

  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const euro = n => n.toLocaleString('it-IT', { useGrouping: 'always' }) + ' €';

  // ── Le risposte ───────────────────────────────────────────────────────────
  let R = {}, interesse = [], passo = 0;
  const flusso = () => ['guida', R.guida === 'cliente' ? 'ufficio' : 'tipi', 'volume', 'extra'];
  const faLinee = () => R.guida !== 'cliente' && (R.tipi || []).includes('linee');
  const opzioni = k => DOMANDE[k].o.filter(([v]) => k !== 'extra' || (v === 'feedback' ? R.guida !== 'cliente' : v === 'biglietti' ? faLinee() : true));
  const risposto = k => DOMANDE[k].libera ? Array.isArray(R[k]) : DOMANDE[k].piu ? (R[k] || []).length > 0 : !!R[k];
  const finito = () => flusso().every(risposto);

  /** Dall'indirizzo: tiene solo le risposte che esistono davvero. */
  function leggi() {
    const q = new URLSearchParams(location.hash.slice(1));
    R = {};
    for (const k in DOMANDE) {
      if (!q.has(k)) continue;
      const ci = DOMANDE[k].o.map(o => o[0]), v = q.get(k).split(',').filter(x => ci.includes(x));
      if (DOMANDE[k].piu) R[k] = v; else if (v[0]) R[k] = v[0];
    }
    interesse = (q.get('interesse') || '').split(',').filter(x => Object.hasOwn(IN_ARRIVO, x));
    passo = flusso().findIndex(k => !risposto(k)); if (passo < 0) passo = 4;
  }
  function indirizzo() {
    const p = flusso().filter(k => R[k] !== undefined).map(k => k + '=' + [].concat(R[k]).join(','));
    if (interesse.length) p.push('interesse=' + interesse.join(','));
    return p.length ? '#' + p.join('&') : '';
  }

  /** Dalle risposte al prezzario. È quello che la console riceve. */
  function scelta() {
    if (!finito()) return { pacchetto: null, aggiunte: [], interessi: interesse.slice(), risposte: null };
    const x = R.extra.filter(v => opzioni('extra').some(o => o[0] === v)), agg = [], int = new Set(interesse);
    if (R.guida === 'entrambi') agg.push('noleggi');
    if (x.includes('feedback')) agg.push('feedback');
    if (R.guida === 'cliente') agg.push(...Array({ 3: 0, 10: 1, oltre: 2 }[R.ufficio]).fill('utenti'));
    if (x.includes('bilancio')) agg.push('bilancio');
    if (R.volume === 'oltre') agg.push('volumi');
    if (faLinee()) int.add('linee');
    if (x.includes('biglietti')) int.add('biglietti');
    const risposte = {}; flusso().forEach(k => { risposte[k] = k === 'extra' ? x : R[k]; });
    return { pacchetto: R.guida === 'cliente' ? 'noleggi' : 'viaggi', aggiunte: agg, interessi: [...int], risposte };
  }
  const nomeScelta = s => s.pacchetto === 'noleggi' ? 'Noleggi' : s.aggiunte.includes('noleggi') ? 'Viaggi e Noleggi' : 'Viaggi';
  const aspetta = s => s.interessi.map(i => IN_ARRIVO[i]).join(', ');

  /** Che cosa comprende: { id, nome, prezzo }, con prezzo null finché il listino non c'è. */
  function voci(s) {
    const n = s.aggiunte.filter(a => a === 'utenti').length, p = LISTINO && LISTINO.aggiunte;
    const l = [{ id: s.pacchetto, nome: s.pacchetto === 'viaggi' ? 'Viaggi con autista' : 'Noleggi, fino a 3 persone', prezzo: LISTINO && LISTINO.pacchetti[s.pacchetto].mese }];
    if (n) l.push({ id: 'utenti', nome: n === 1 ? 'Utenti in più, fino a 10 persone' : 'Utenti in più, senza limite', prezzo: p && p.utenti * n });
    s.aggiunte.forEach(a => { if (a !== 'utenti') l.push({ id: a, nome: AGGIUNTE[a], prezzo: p && p[a] }); });
    return l;
  }
  const alMese = s => voci(s).reduce((t, v) => t + v.prezzo, 0);

  // ── Le domande ────────────────────────────────────────────────────────────
  const box = document.getElementById('domande');
  const avvisi = s => [
    s.interessi.includes('linee') && 'Le <b>Linee</b> (turni, orari fissi, fogli delle fermate) sono in arrivo e non sono comprese. Intanto ogni corsa si inserisce come viaggio singolo.',
    s.interessi.includes('biglietti') && 'I <b>biglietti online</b> sono in arrivo e non sono compresi.',
    R.guida !== 'cliente' && (R.tipi || []).includes('ncc') && 'Il foglio di servizio elettronico per le auto NCC non c’è ancora.',
    R.guida !== 'noi' && 'I contratti di noleggio non vengono ancora inviati alla Polizia (CaRGOS): per ora si fa dal suo portale.'
  ].filter(Boolean);

  function domanda() {
    const k = flusso()[passo], d = DOMANDE[k], ora = [].concat(R[k] || []);
    return `<p class="passo">Domanda ${passo + 1} di 4</p><h2 tabindex="-1">${d.t}</h2>${d.a ? `<p class="aiuto">${d.a}</p>` : ''}
      <div class="op">${opzioni(k).map(([v, t, s]) => `<button type="button" data-v="${v}" aria-pressed="${ora.includes(v)}">${d.piu ? '<i aria-hidden="true"></i>' : ''}<span>${t}${s ? `<small>${s}</small>` : ''}</span></button>`).join('')}</div>
      <div class="piede">${d.piu ? `<button type="button" class="btn-p" data-az="avanti"${ora.length || d.libera ? '' : ' disabled'}>${!d.libera ? 'Avanti' : LISTINO ? 'Vedi il prezzo' : 'Vedi il pacchetto'}</button>` : ''}${passo ? '<button type="button" class="testo" data-az="indietro">Torna indietro</button>' : ''}</div>`;
  }
  function esito() {
    const s = scelta(), av = avvisi(s), m = LISTINO && alMese(s);
    return `<p class="passo">Per te</p><h2 tabindex="-1">${nomeScelta(s)}</h2>
      ${LISTINO ? `<p class="grande">${euro(m)} <small>al mese + IVA</small></p><p>Si paga ogni sei mesi: ${euro(m * 6)}. L’attivazione costa ${euro(LISTINO.pacchetti[s.pacchetto].attivazione)}, una volta sola.</p>`
        : '<p class="grande attesa">Listino in arrivo</p><p>Intanto puoi chiedere la demo, che è gratuita. Ecco che cosa comprende:</p>'}
      <table class="voci"><tbody>${voci(s).map(v => `<tr><td>${v.nome}${DA_TOGLIERE.includes(v.id) ? ` <button type="button" class="testo" data-togli="${v.id}" aria-label="Togli ${v.nome}">Togli</button>` : ''}</td>${LISTINO ? `<td>${euro(v.prezzo)}</td>` : ''}</tr>`).join('')}</tbody></table>
      ${av.length ? `<div class="sapere"><h3>Da sapere</h3><ul>${av.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
      <div class="piede"><a class="btn-p" href="richiesta.html${indirizzo()}">Richiedi la demo gratuita</a><button type="button" class="testo" data-az="rifai">Cambia risposte</button></div>
      <p class="aiuto">Vuoi vedere prima come funziona? <a href="funzionalita/${s.pacchetto}.html">Guarda ${s.pacchetto === 'viaggi' ? 'Viaggi' : 'Noleggi'}</a>.</p>`;
  }
  function disegna(fuoco) {
    const fine = passo >= 4;
    box.innerHTML = fine ? esito() : domanda();
    // Solo a risposte complete: così si può tornare qui, o mandare il link a un collega.
    history.replaceState(null, '', location.pathname + location.search + (fine || interesse.length ? indirizzo() : ''));
    if (!fuoco) return;
    box.querySelector('h2').focus({ preventScroll: true });
    if (box.getBoundingClientRect().top < 60) box.scrollIntoView({ block: 'start' });
  }
  if (box) {
    leggi(); disegna();
    addEventListener('hashchange', () => { leggi(); disegna(); });
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const k = flusso()[passo], d = DOMANDE[k], v = b.dataset.v;
      if (v && d.piu) {
        const l = new Set(R[k] || []); l.has(v) ? l.delete(v) : l.add(v); R[k] = [...l];
        b.setAttribute('aria-pressed', l.has(v));
        box.querySelector('[data-az=avanti]').disabled = !l.size && !d.libera;
        return;
      }
      if (v) {
        if (k === 'guida' && R.guida !== v) { delete R.tipi; delete R.ufficio; delete R.extra; }
        R[k] = v; passo++;
      } else if (b.dataset.togli) R.extra = R.extra.filter(x => x !== b.dataset.togli);
      else if (b.dataset.az === 'avanti') { R[k] = R[k] || []; passo++; }
      else if (b.dataset.az === 'indietro') passo--;
      else { R = {}; passo = 0; }
      disegna(true);
    });
  }

  // ── Il modulo ─────────────────────────────────────────────────────────────
  const mod = document.getElementById('modulo');
  if (!mod) return;
  /* Stesse regole applicate dal Worker (il controllo vero resta lato server). */
  const LETT = 'A-Za-zÀ-ÖØ-öø-ɏ', NOME = new RegExp(`^[${LETT}'\\-]+( [${LETT}'\\-]+)+$`);
  const dominio = v => /^[A-Za-z0-9.\-]+$/.test(v) && !/^[.\-]|[.\-]$|\.\./.test(v) && /\.[A-Za-z]{2,}$/.test(v);
  const VA = {
    referente: v => v.length <= 120 && NOME.test(v) && v.split(' ').every(x => x.replace(/['\-]/g, '').length >= 2),
    email: v => { const p = v.split('@'); return v.length <= 160 && p.length === 2 && /^[A-Za-z0-9._%+\-]+$/.test(p[0]) && dominio(p[1]); },
    telefono: v => { const c = v.replace(/\D/g, ''); return /^\+?[0-9 ./()\-]+$/.test(v) && c.length >= 6 && c.length <= 15; },
    sito: v => v.length <= 160 && dominio(v.replace(/^https?:\/\//i, '').replace(/\/+$/, ''))
  };
  const CAMPI = [['azienda', 'Nome azienda *', 'Trasporti Rossi Srl', 'text', 'organization', 120], ['referente', 'Nome e cognome *', 'Mario Rossi', 'text', 'name', 120],
    ['email', 'Email', 'info@tuaazienda.it', 'email', 'email', 160], ['telefono', 'Telefono', '333 123 4567', 'tel', 'tel', 60], ['sito', 'Sito dell’azienda (facoltativo)', 'www.tuaazienda.it', 'text', 'url', 160]];

  mod.innerHTML = `<form novalidate><div id="scelto"></div>
    <div class="campi">${CAMPI.map(([k, t, p, y, a, m]) => `<div class="fr${k === 'sito' ? ' tutta' : ''}"><label for="f_${k}">${t}</label><input id="f_${k}" name="${k}" type="${y}" placeholder="${p}" autocomplete="${a}" maxlength="${m}"></div>${k === 'telefono' ? '<p class="aiuto tutta">Per ricontattarti basta uno dei due, email o telefono.</p>' : ''}`).join('')}</div>
    <div class="fr"><label for="f_note">Vuoi aggiungere qualcosa? (facoltativo)</label><textarea id="f_note" name="note" maxlength="1000"></textarea></div>
    <div style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden" aria-hidden="true"><label for="f_website">Lascia vuoto</label><input type="text" id="f_website" name="hp" tabindex="-1" autocomplete="off"></div>
    <div id="tsWidget"></div>
    <label class="consenso" for="f_privacy"><input type="checkbox" id="f_privacy"><span>Ho letto l’<a href="privacy.html" target="_blank" rel="noopener">informativa privacy</a> e acconsento al trattamento dei dati che ho inserito, che servono a rispondere a questa richiesta e non ad altro. *</span></label>
    <p class="errore" role="alert" hidden></p>
    <button class="btn-p" type="submit">Invia la richiesta</button></form>`;
  const form = mod.firstElementChild, err = form.querySelector('.errore'), cons = form.querySelector('#f_privacy');

  const soloAvviso = s => !s.pacchetto && s.interessi.length > 0;
  function riassunto() {
    leggi();
    const s = scelta(), torna = 'prezzi.html' + indirizzo(), titolo = document.getElementById('titoloRichiesta');
    if (titolo) titolo.textContent = soloAvviso(s) ? 'Ti avviso quando è pronto' : 'Richiedi una demo gratuita';
    const [b, t, link] = s.pacchetto
      ? [nomeScelta(s) + (LISTINO ? `, ${euro(alMese(s))} al mese + IVA` : ''), (voci(s).slice(1).map(v => v.nome).join(', ') || 'Senza aggiunte') + (s.interessi.length ? '. Ti avviso per: ' + aspetta(s) : ''), 'Cambia']
      : [soloAvviso(s) ? 'Ti avviso per: ' + aspetta(s) : 'Non hai ancora scelto il pacchetto', 'Con quattro domande preparo la demo giusta per te. Se preferisci, scrivimi e basta.', 'Rispondi alle domande'];
    form.querySelector('#scelto').innerHTML = `<div class="scelto"><div><b>${b}</b><span>${t}</span></div><a href="${esc(torna)}">${link}</a></div>`;
  }
  riassunto(); addEventListener('hashchange', riassunto);

  /* Turnstile si carica solo se le chiavi ci sono e qualcuno comincia a scrivere:
     prima sarebbe una chiamata a un terzo che nessuno ha motivo di fare. */
  let ts = null;
  if (TURNSTILE) form.addEventListener('focusin', () => {
    window.tsPronto = () => { ts = window.turnstile.render('#tsWidget', { sitekey: TURNSTILE }); };
    const sc = document.createElement('script'); sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=tsPronto'; sc.async = true; document.head.appendChild(sc);
  }, { once: true });

  const errore = (testo, campo) => { err.textContent = testo; err.hidden = !testo; if (campo) document.getElementById('f_' + campo).focus(); };
  cons.addEventListener('change', () => { if (cons.checked) cons.closest('.consenso').classList.remove('manca'); });
  form.addEventListener('submit', async e => {
    e.preventDefault(); errore('');
    const d = {}; new FormData(form).forEach((v, k) => { d[k] = String(v).trim(); });
    d.referente = d.referente.replace(/\s+/g, ' ');
    if (!d.azienda) return errore('Scrivi il nome dell’azienda.', 'azienda');
    if (!VA.referente(d.referente)) return errore('Scrivi nome e cognome, senza numeri né simboli.', 'referente');
    if (!d.email && !d.telefono) return errore('Lascia un’email o un telefono, così posso risponderti.', 'email');
    if (d.email && !VA.email(d.email)) return errore('Controlla l’email: deve essere come info@azienda.it.', 'email');
    if (d.telefono && !VA.telefono(d.telefono)) return errore('Controlla il telefono: solo numeri, da 6 a 15 cifre.', 'telefono');
    if (d.sito && !VA.sito(d.sito)) return errore('Controlla il sito: deve essere come www.azienda.it.', 'sito');
    if (!cons.checked) { cons.closest('.consenso').classList.add('manca'); return errore('Per inviare serve il consenso alla privacy.', 'privacy'); }
    const gettone = ts !== null ? window.turnstile.getResponse(ts) : '';
    if (TURNSTILE && !gettone) return errore('Completa la verifica qui sopra.');

    const s = scelta(), b = form.querySelector('[type=submit]');
    b.disabled = true; b.textContent = 'Invio…';
    try {
      const r = await fetch(WORKER + '/api/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...d, ...s, tipo: soloAvviso(s) ? 'avviso' : 'demo', ts: gettone, consenso: true }) });
      const x = await r.json().catch(() => ({}));
      if (r.ok && x.ok) {
        mod.innerHTML = `<h2 tabindex="-1">Richiesta inviata</h2><p>${soloAvviso(s) ? 'Ti scrivo quando è pronto.' : 'Ti ricontatto entro 24 ore per organizzare la demo.'}</p>`;
        mod.firstElementChild.focus({ preventScroll: true }); mod.scrollIntoView({ block: 'center' });
        return;
      }
      errore(x.message || 'Invio non riuscito. Riprova, oppure scrivimi a busitinera@gmail.com.');
    } catch (_) { errore('Errore di rete. Riprova, oppure scrivimi a busitinera@gmail.com.'); }
    if (ts !== null) window.turnstile.reset(ts);
    b.disabled = false; b.textContent = 'Invia la richiesta';
  });
})();
