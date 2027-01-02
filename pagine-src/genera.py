#!/usr/bin/env python3
"""
Scrive le pagine dei pacchetti in ../public, e il menu in tutte le altre.

    python3 pagine-src/genera.py                      senza prezzi: «Listino in arrivo»
    python3 pagine-src/genera.py --prezzi FILE.json   con i prezzi

FILE.json è il prezzario della console (BusItinera-DeployConsol/test/prezzario.json):
i prezzi stanno solo lì, qui non se ne scrive nessuno. Si torna indietro
rilanciando il comando senza --prezzi.

Testi e pagine si cambiano qui sotto, mai nei file generati: funzionalita.html,
funzionalita/*.html, prezzi.html, richiesta.html, listino.js. In index.html è
generato solo il pezzo fra i commenti PACCHETTI.
"""
import argparse
import json
import re
from html import escape
from pathlib import Path

QUI = Path(__file__).resolve().parent
PUB = QUI.parent / 'public'
PDF = 'docs/BusItinera_Documentazione_Funzionalita.pdf?v=1472'
# Alzare quando cambia uno dei file, così il browser non usa la copia vecchia.
V = {'tema.css': 3, 'demo.css': 1, 'pacchetti.css': 1, 'demo.js': 5, 'sito.js': 2, 'bus-notify.js': 2, 'listino.js': 1, 'pacchetti.js': 1}
# Prima versione del gestionale in cui la prova gratuita si attiva da soli, e quanto dura (il campo `prova` del prezzario).
GESTIONALE, PROVA = '1.47', 14
# Dove i clienti aprono «Il tuo pacchetto» (nelle demo sta invece nel menu a sinistra, con il prezzo).
APRI = 'Dalla versione 1.47.2 clicca il tuo nome in basso a sinistra e apri «Il tuo pacchetto»'
# Schermate rifatte sulla 1.47.1 tenendo lo stesso nome: il numero fa prendere la copia nuova.
RIFATTE, FOTO = {'giorno', 'incorso', 'settimana-autista', 'dettaglio', 'mese', 'rifornimenti'}, 147

PAGINE = [
    dict(id='viaggi', nome='Viaggi', titolo='Viaggi con autista', foto='viaggi-mezzi',
         frase='Pullman, minibus e NCC: pianifichi il viaggio, scegli mezzo e autista, e l’autista lo trova sul telefono.',
         nota='Utenti senza limite, autisti compresi.',
         anima=('viaggi', 'viaggi-', [('calendario', 'Calendario'), ('viaggio', 'Viaggio'), ('mezzi', 'Mezzi'), ('settimana', 'Settimana'), ('elenco', 'Elenco')]),
         punti=[('Niente doppie prenotazioni', 'Se un mezzo o un autista è già impegnato, il programma te lo dice prima di salvare.'),
                ('L’ordine di servizio è già pronto', 'Tappe, orari e note escono dal viaggio. L’autista lo apre dal telefono.'),
                ('Il pieno si registra alla pompa', 'L’autista scrive litri, chilometri e spesa. Tu vedi quanto consuma ogni mezzo.')],
         telefono=dict(titolo='L’autista vede solo i suoi viaggi', testo='Si apre dal telefono che ha già in tasca, senza passare da uno store. Prezzi e pagamenti non compaiono.',
                       anima=('autista', '', [('giorno', 'Oggi'), ('incorso', 'In corso'), ('settimana-autista', 'Settimana'), ('dettaglio', 'Dettaglio'), ('mese', 'Mese'), ('rifornimenti', 'Pieno')])),
         limite='Il foglio di servizio elettronico per le auto NCC non c’è ancora.', piu=['noleggi', 'bilancio', 'feedback']),
    dict(id='noleggi', nome='Noleggi', titolo='Noleggi senza autista', foto='noleggi-elenco',
         frase='Furgoni, minibus e auto che il cliente ritira e guida da solo: dal preventivo al contratto, alla riconsegna.',
         nota='Con 3 utenti, e se siete di più si aggiungono. Chi ha già Viaggi può prenderlo come aggiunta.',
         anima=('noleggi', 'noleggi-', [('calendario', 'Calendario'), ('mezzi', 'Mezzi'), ('elenco', 'Elenco'), ('dettaglio', 'Noleggio'), ('preventivi', 'Preventivi')]),
         punti=[('Contratto e cauzione', 'Il contratto si stampa dal noleggio, con le tue condizioni e gli utilizzatori autorizzati.'),
                ('Il mezzo resta bloccato', 'Dal ritiro alla riconsegna non puoi darlo a nessun altro, nemmeno per un viaggio.'),
                ('Una numerazione sola', 'Ogni noleggio e ogni contratto hanno il loro numero, da dire al telefono.')],
         limite='I contratti non vengono ancora inviati alla Polizia (CaRGOS): per ora si fa dal suo portale.', piu=['bilancio']),
    dict(id='bilancio', nome='Bilancio', titolo='Bilancio', foto='bilancio-mese',
         frase='Quanto ti resta davvero, dopo gasolio, autisti, mezzi e spese. Per ogni mese, mezzo e servizio.',
         nota='Si aggiunge a Viaggi o a Noleggi.',
         anima=('bilancio', 'bilancio-', [('mese', 'Il mese'), ('noleggi', 'Solo noleggi'), ('mezzo', 'Per mezzo'), ('servizi', 'Uno per uno')]),
         punti=[('Il prezzo giusto, prima di dirlo', 'Nel preventivo vedi il minimo per non rimetterci. Il cliente non lo vede.'),
                ('I viaggi in perdita saltano fuori', 'Li trovi in un filtro, con quello che ti sono costati.'),
                ('Non serve un ragioniere', 'I conti partono da viaggi, pieni e costo orario che hai già inserito.')],
         chiedi='apri «Dashboard» nel menu e premi «Richiedi il Bilancio»', piu=['viaggi', 'noleggi']),
    dict(id='feedback', nome='Feedback', titolo='Voti dei passeggeri', foto='feedback-voti',
         frase='Un cartello con un codice dentro il mezzo. Chi ha viaggiato lo inquadra e ti lascia un voto in venti secondi.',
         nota='Si aggiunge a Viaggi.',
         anima=('feedback', 'feedback-', [('voti', 'I voti'), ('cartelli', 'I cartelli')]),
         punti=[('Un voto basso lo sai subito', 'Con una o due stelle ti arriva una notifica, con il mezzo e il commento.'),
                ('Sai di quale viaggio si parla', 'Il programma lo capisce dall’ora: l’autista non deve fare niente.'),
                ('Anonimo per davvero', 'Niente nome, telefono o email. La pagina è in italiano e in inglese.')],
         telefono=dict(titolo='Ecco che cosa vede il passeggero', testo='Si apre dalla fotocamera del telefono. Non c’è niente da installare.',
                       anima=('voto', 'voto-', [('apre', 'Inquadra'), ('stelle', 'Vota'), ('dettagli', 'Racconta'), ('grazie', 'Fatto')])),
         chiedi='apri «Feedback» nel menu e premi «Richiedi i Feedback»', piu=['viaggi', 'bilancio']),
    dict(id='linee', nome='Linee', titolo='Linee e scuolabus', arrivo=True,
         frase='Per le corse che si ripetono con orari fissi: turni degli autisti, cambi di mezzo e fogli orari delle fermate.',
         ora='Oggi una corsa fissa si inserisce come viaggio singolo, con il pacchetto Viaggi.', piu=['viaggi']),
    dict(id='biglietti', nome='Biglietti', titolo='Biglietti online', arrivo=True,
         frase='Il passeggero compra dal telefono e riceve un codice, che l’autista controlla quando sale.',
         ora='Arriveranno dopo le Linee, perché senza corse e orari non c’è un biglietto da vendere.', piu=['linee']),
]
PAG = {p['id']: p for p in PAGINE}
BASI = ('viaggi', 'noleggi')


# ── Prezzi ───────────────────────────────────────────────────────────────────
def leggi_prezzi(percorso):
    """Dal prezzario della console alle sole cifre che servono al sito. None = listino in arrivo."""
    if not percorso:
        return None
    cat = json.loads(Path(percorso).read_text(encoding='utf-8'))
    basi = {p['id']: p for p in cat['pacchetti']}
    agg = {a['id']: a for a in cat['aggiunte']}
    return {'pacchetti': {k: {'mese': basi[k]['prezzo'], 'attivazione': basi[k]['attivazione']} for k in BASI},
            'aggiunte': {k: agg[k]['prezzo'] for k in ('noleggi', 'feedback', 'utenti', 'bilancio', 'volumi')}}


def prezzo(pr, i, con=None):
    """(cifra, dopo) di una voce. `con`: la pagina da cui la si guarda."""
    if i in BASI and not (i == 'noleggi' and con == 'viaggi'):
        return ('da ' if i == 'noleggi' else '') + f"{pr['pacchetti'][i]['mese']} €", 'al mese + IVA'
    return f"{pr['aggiunte'][i]} €", 'al mese + IVA, in più'


def nota(p, pr):
    if pr and p['id'] == 'noleggi':
        b, u = pr['pacchetti']['noleggi']['mese'], pr['aggiunte']['utenti']
        return f"Per chi fa solo noleggi, con 3 utenti: 10 utenti costano {b + u} €, senza limite {b + 2 * u} €. Per chi ha già Viaggi sono {pr['aggiunte']['noleggi']} € in più."
    return p['nota']


# ── Pezzi ────────────────────────────────────────────────────────────────────
class Pagina:
    """`su` porta alla radice del sito: '' oppure '../' dalle sottocartelle."""

    def __init__(self, su, pr):
        self.su, self.pr = su, pr
        self.tuo = 'Scopri il tuo prezzo' if pr else 'Trova il tuo pacchetto'

    def verso(self, i):
        return f'{self.su}funzionalita/{i}.html'

    def anima(self, quale, tel=False):
        nome, file, tappe = quale
        w, h = ((780, 1690) if nome == 'voto' else (945, 2048)) if tel else (1760, 803)
        img = ''.join(f'<img data-n="{n}" {"data-src" if k else "src"}="{self.su}demo/{file}{n}.webp{f"?v={FOTO}" if file + n in RIFATTE else ""}" width="{w}" height="{h}" '
                      + ('alt="">' if k else f'alt="Schermata di BusItinera: {t}" class="on">') for k, (n, t) in enumerate(tappe))
        tasti = ''.join(f'<button type="button" data-vai="{n}" aria-pressed="false">{t}</button>' for n, t in tappe)
        scena = f'<div class="scena">{img}</div>'
        return (f'<div class="quadro solo"><div class="vetro">{scena}</div></div>' if tel else f'<div class="quadro">{scena}</div>',
                f'<div class="tappe" role="group" aria-label="Schermate della demo">{tasti}<button type="button" class="ferma" aria-label="Metti in pausa la demo"></button></div>',
                '<p class="didasc" data-testo></p>')

    def riga(self, i, con=None, h='h3'):
        p = PAG[i]
        testo = f'<span class="r-t"><{h}>{p["titolo"]}{" <em>In arrivo</em>" if p.get("arrivo") else ""}</{h}><span>{p["frase"]}</span></span>'
        if p.get('arrivo'):
            return f'<a class="riga senza" href="{self.verso(i)}">{testo}</a>'
        costo = ''
        if self.pr:
            cifra, dopo = prezzo(self.pr, i, con)
            costo = f'<span class="r-p"><b>{cifra}</b> <span>{dopo}</span></span>'
        return f'<a class="riga{"" if self.pr else " due"}" href="{self.verso(i)}"><img src="{self.su}demo/{p["foto"]}.webp" width="1760" height="803" alt="" loading="lazy">{testo}{costo}</a>'

    def gruppi(self):
        arrivo = [p['id'] for p in PAGINE if p.get('arrivo')]
        return ''.join(f'<h2 class="h2{" dopo" if k else ""}">{t}</h2>\n<div class="righe">\n' + '\n'.join(self.riga(i) for i in quali) + '\n</div>\n'
                       for k, (t, quali) in enumerate([('Da quale lavoro parti?', BASI), ('Che cosa puoi aggiungere', ('bilancio', 'feedback')), ('Che cosa sta arrivando', arrivo)]))

    def panoramica(self):
        q, tasti, testo = self.anima(('comuni', 'comuni-', [('preventivi', 'Preventivi'), ('calendario', 'Calendario'), ('fatture', 'Fatture'), ('veicoli', 'Mezzi'), ('clienti', 'Clienti')]))
        return f'''<section class="sec capo"><div class="wrap"><h1 class="h2">Prendi solo quello che ti serve</h1>
<p class="sub">C’è una base uguale per tutti. Poi scegli il pacchetto per il tuo lavoro e, se vuoi, aggiungi altro.</p>
<div class="bottoni"><a class="btn-p" href="{self.su}prezzi.html">{self.tuo}</a><a class="btn-s" href="{self.su}{PDF}">Documentazione completa (PDF)</a></div></div></section>
<section class="mostra"><div class="wrap" data-demo="comuni"><h2 class="h2">In ogni pacchetto trovi questo</h2>{q}{tasti}{testo}
<ul class="base"><li>Preventivi, conferme e fatture elettroniche</li><li>Scadenze di mezzi e pagamenti, con avviso</li><li>Accesso con impronta, volto o codice</li><li>Aggiornamenti, backup e assistenza</li></ul></div></section>
<section class="sec sec-soft"><div class="wrap">{self.gruppi()}</div></section>
<section class="sec doc-sez"><div class="wrap"><div><h2 class="h2">Vuoi vedere proprio tutto?</h2><p class="sub">Ogni funzione, con tutti i dettagli, è nella documentazione da scaricare.</p></div><a class="btn-s" href="{self.su}{PDF}">Scarica la documentazione (PDF)</a></div></section>'''

    def scheda(self, p):
        piu = f'<section class="sec sec-soft"><div class="wrap"><h2 class="h2">Va bene insieme a</h2>\n<div class="righe">\n' + '\n'.join(self.riga(i, p['id']) for i in p['piu']) + '\n</div></div></section>'
        if p.get('arrivo'):
            return f'''<section class="sec capo"><div class="wrap"><p class="arrivo">In arrivo</p><h1 class="h2">{p["titolo"]}</h1><p class="sub">{p["frase"]}</p>
<p class="sub">{p["ora"]} Non si può ancora acquistare: se ti interessa, dimmelo e ti avviso quando è pronto.</p>
<div class="bottoni"><a class="btn-p" href="{self.su}richiesta.html#interesse={p["id"]}">Avvisami quando è pronto</a></div></div></section>
{piu}'''
        q, tasti, testo = self.anima(p['anima'])
        cifra, dopo = prezzo(self.pr, p['id']) if self.pr else ('Listino in arrivo', '')
        tel = ''
        if p.get('telefono'):
            t = p['telefono']
            tq, tt, tx = self.anima(t['anima'], True)
            tel = f'<section class="tasca2" data-demo="{t["anima"][0]}">{tq}<div class="t-testo"><h2>{t["titolo"]}</h2><p>{t["testo"]}</p>{tt}{tx}</div></section>\n'
        if p.get('chiedi'):
            usi = f'Dalla versione {GESTIONALE} {p["chiedi"]}: la prova gratuita la attivi tu, parte subito e dura {PROVA} giorni. Si fa una volta sola. Per continuare me lo chiedi da lì e io ti do conferma.'
        else:
            usi = f'{APRI}: da lì attivi la prova gratuita di quello che ti manca. Parte subito, dura {PROVA} giorni e si fa una volta sola per ogni funzione.'
            if p['id'] == 'noleggi':
                usi += ' Vale anche per gli utenti in più.'
        limite = f'<div><h2>Che cosa manca ancora</h2><p>{p["limite"]}</p></div>\n' if p.get('limite') else ''
        return f'''<section class="sec capo"><div class="wrap due-capo"><div><h1 class="h2">{p["titolo"]}</h1><p class="sub">{p["frase"]}</p></div>
<div class="costo"><p><b{"" if self.pr else ' class="attesa"'}>{cifra}</b> {dopo}</p><p class="n">{nota(p, self.pr)}</p><a class="btn-p" href="{self.su}prezzi.html">{self.tuo}</a></div></div></section>
<section class="mostra"><div class="wrap" data-demo="{p["anima"][0]}">{q}{tasti}{testo}</div></section>
<section class="punti"><div class="wrap">{"".join(f"<div><h2>{a}</h2><p>{b}</p></div>" for a, b in p["punti"])}</div></section>
{tel}<section class="sec avvisi"><div class="wrap">{limite}<div><h2>Usi già BusItinera?</h2><p>{usi}</p></div>
<div><h2>Tutti i dettagli</h2><p>Sono nella <a href="{self.su}{PDF}">documentazione da scaricare (PDF)</a>.</p></div></div></section>
{piu}'''

    def prezzi(self):
        t, s = (('Quanto costa per la tua azienda?', 'Quattro domande e vedi il prezzo.') if self.pr
                else ('Listino in arrivo', 'Intanto, con quattro domande, trovi il pacchetto adatto alla tua azienda.'))
        return f'''<section class="sec capo stretto"><div class="wrap"><h1 class="h2">{t}</h1><p class="sub">{s} Non devi lasciare nessun dato.</p>
<div class="scatola" id="domande"></div>
<noscript><p class="sub">Per rispondere alle domande serve JavaScript. Altrimenti scrivimi a <a href="mailto:busitinera@gmail.com">busitinera@gmail.com</a>.</p></noscript></div></section>'''

    def richiesta(self):
        return '''<section class="sec capo stretto"><div class="wrap"><h1 class="h2" id="titoloRichiesta">Richiedi una demo gratuita</h1><p class="sub">Ti ricontatto io, Andrea, entro 24 ore.</p>
<div class="scatola" id="modulo"></div>
<noscript><p class="sub">Per inviare il modulo serve JavaScript. Altrimenti scrivimi a <a href="mailto:busitinera@gmail.com">busitinera@gmail.com</a>.</p></noscript></div></section>'''

    # ── Cornice ──
    def menu(self, qui=None):
        ora = lambda i: ' aria-current="page"' if i == qui else ''
        sotto = f'<a href="{self.su}funzionalita.html"{ora("funzionalita")}>Panoramica</a>' + ''.join(
            f'<a href="{self.verso(p["id"])}"{ora(p["id"])}>{p["nome"]}{" <em>In arrivo</em>" if p.get("arrivo") else ""}</a>' for p in PAGINE)
        return f'''<nav id="nav">
  <div class="nav-in">
    <a href="{self.su}index.html" class="nav-logo"><span class="nav-badge"><img src="{self.su}logo-animato.svg?v=1" width="306" height="299" alt="BusItinera"></span><div class="nav-logo-t">Bus<span>Itinera</span></div></a>
    <div class="nav-links" id="navLinks">
      <a href="{self.su}index.html">Home</a>
      <div class="tendina">
        <button type="button" aria-expanded="false" aria-controls="sottomenu">Funzionalità <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
        <div class="sottomenu" id="sottomenu">{sotto}</div>
      </div>
      <a href="{self.su}prezzi.html"{ora("prezzi")}>Prezzi</a>
      <a href="{self.su}galleria.html">Galleria</a>
      <a href="{self.su}novita.html">Novità</a>
      <a href="{self.su}download.html">Download</a>
      <a href="https://ceolab.it/chi-sono" target="_blank" rel="noopener">Chi sono <span aria-hidden="true" style="font-size:.78em;vertical-align:1px">&#8599;</span></a>
      <a href="{self.su}richiesta.html" class="nav-cta"{ora("richiesta")}>Richiedi demo</a>
    </div>
    <button class="mob-tog" onclick="document.getElementById('navLinks').classList.toggle('open')" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
</nav>'''

    def intera(self, qui, titolo, descrizione, corpo, script=()):
        f = lambda n: f'{self.su}{n}?v={V[n]}'
        indice = ''
        if qui == 'funzionalita' or qui in PAG:
            voci = [('funzionalita', 'Panoramica', f'{self.su}funzionalita.html')] + [(p['id'], p['nome'] + (' <em>In arrivo</em>' if p.get('arrivo') else ''), self.verso(p['id'])) for p in PAGINE]
            indice = '<div class="indice" role="navigation" aria-label="Pacchetti">' + ''.join(f'<a href="{h}"{" aria-current=page" if i == qui else ""}>{n}</a>' for i, n, h in voci) + '</div>\n'
        codice = ''.join(f'<script src="{f(n)}" defer></script>\n' for n in (*script, 'sito.js', 'bus-notify.js'))
        return f'''<!DOCTYPE html>
<!-- Generata da pagine-src/genera.py: le modifiche si fanno lì. -->
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{titolo} — BusItinera</title>
<meta name="description" content="{escape(descrizione)}">
<meta name="theme-color" content="#070d18">
<link rel="icon" type="image/png" href="{self.su}logo.png">
<link rel="manifest" href="{self.su}manifest.json">
<link rel="stylesheet" href="{f("tema.css")}">
<link rel="stylesheet" href="{f("demo.css")}">
<link rel="stylesheet" href="{f("pacchetti.css")}">
</head>
<body class="pk">
{self.menu(qui)}
{indice}<main>
{corpo}
</main>
<footer>
  <div class="wrap">
    <p>© 2027 BusItinera Autotrasporti — Progetto di <strong>Andrea Ceol</strong> · <a href="mailto:busitinera@gmail.com">busitinera@gmail.com</a> · <a href="tel:+393274997730">+39 327 499 7730</a></p>
    <p style="margin-top:8px;font-size:.8rem;color:var(--muted)">© 2024–2027 Ceol Andrea — Tutti i diritti riservati · <a href="{self.su}copyright.html">Copyright e licenza d'uso</a> · <a href="{self.su}privacy.html">Informativa privacy</a> · <a href="{self.su}cookie.html">Cookie policy</a></p>
    <a class="di-ceolab" href="https://ceolab.it" target="_blank" rel="noopener"><span>Realizzato da</span><img src="{self.su}ceolab-animato.svg?v=1" alt="ceolab.it" width="946" height="392" loading="lazy"></a>
  </div>
</footer>
{codice}</body>
</html>
'''


def scrivi(nome, testo):
    f = PUB / nome
    f.parent.mkdir(exist_ok=True)
    if not f.exists() or f.read_text(encoding='utf-8') != testo:
        f.write_text(testo, encoding='utf-8')
        print('scritto', nome)


def main():
    a = argparse.ArgumentParser(description='Genera le pagine dei pacchetti.')
    a.add_argument('--prezzi', metavar='FILE.json', help='prezzario della console; senza, il sito dice «Listino in arrivo»')
    pr = leggi_prezzi(a.parse_args().prezzi)
    r, s = Pagina('', pr), Pagina('../', pr)
    scrivi('funzionalita.html', r.intera('funzionalita', 'Funzionalità', 'Le funzioni di BusItinera divise per pacchetto: Viaggi, Noleggi, Bilancio e Feedback dei passeggeri. Prendi solo quello che ti serve.', r.panoramica(), ['demo.js']))
    for p in PAGINE:
        scrivi(f'funzionalita/{p["id"]}.html', s.intera(p['id'], p['titolo'], p['frase'], s.scheda(p), [] if p.get('arrivo') else ['demo.js']))
    scrivi('prezzi.html', r.intera('prezzi', 'Prezzi' if pr else 'Trova il tuo pacchetto', 'Quattro domande per trovare il pacchetto BusItinera adatto alla tua azienda, senza lasciare nessun dato.', r.prezzi(), ['listino.js', 'pacchetti.js']))
    scrivi('richiesta.html', r.intera('richiesta', 'Richiedi una demo', 'Richiedi una demo gratuita di BusItinera, il gestionale per il trasporto persone.', r.richiesta(), ['listino.js', 'pacchetti.js']))
    scrivi('listino.js', '/* Generato da pagine-src/genera.py. null = listino in arrivo. */\nwindow.LISTINO = ' + json.dumps(pr) + ';\n')

    # Le pagine scritte a mano: il menu, e in home l'elenco dei pacchetti.
    for f in sorted(PUB.glob('*.html')):
        t = f.read_text(encoding='utf-8')
        if 'Generata da pagine-src' in t or '<nav id="nav">' not in t:
            continue
        n = re.sub(r'<nav id="nav">.*?</nav>', lambda _: r.menu(), t, count=1, flags=re.S)
        n = re.sub(r'(<!-- PACCHETTI[^>]*-->\n).*?(<!-- /PACCHETTI -->)', lambda m: m[1] + r.gruppi() + m[2], n, flags=re.S)
        for nome, v in V.items():
            n = re.sub(r'((?:src|href)=")' + re.escape(nome) + r'(?:\?v=\d+)?"', lambda m: f'{m[1]}{nome}?v={v}"', n)
        scrivi(f.name, n)
    print('Prezzi: ' + ('mostrati' if pr else 'nascosti, «Listino in arrivo»'))


if __name__ == '__main__':
    main()
