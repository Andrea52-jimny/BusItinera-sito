# -*- coding: utf-8 -*-
"""PDF 1 — Documentazione delle Funzionalità.
Aggiornato alla v1.47.2 (noleggi senza conducente, servizi aggiuntivi, blocco SDI,
Dashboard e Bilancio, pacchetti, prova gratuita di 14 giorni, guida rifatta).
«Il tuo pacchetto»: i clienti lo aprono dal proprio nome, le demo dal menu a sinistra.
"""

TOC = [
    ("s1",  "1. Introduzione, ruoli e dispositivi"),
    ("s2",  "2. Calendario e pianificazione"),
    ("s3",  "3. Viaggi"),
    ("s4",  "4. Assegnazione autisti"),
    ("s5",  "5. Noleggi"),
    ("s6",  "6. Appuntamenti"),
    ("s7",  "7. Preventivi"),
    ("s8",  "8. Acconto e saldo"),
    ("s9",  "9. Contabilità: flag di stato e congelamento"),
    ("s10", "10. Lista viaggi, filtri ed export CSV"),
    ("s11", "11. Centro notifiche, scadenze e promemoria"),
    ("s12", "12. Clienti"),
    ("s13", "13. Veicoli"),
    ("s14", "14. Utenti e permessi granulari"),
    ("s15", "15. Dati Azienda e banche"),
    ("s16", "16. Password, 2FA e accesso con impronta"),
    ("s17", "17. Registro attività"),
    ("s18", "18. Fatturazione elettronica (FatturaPA)"),
    ("s19", "19. Portale Autista, Mobile e notifiche"),
    ("s22", "20. Rifornimenti e consumi"),
    ("s23", "21. Feedback dei passeggeri (QR)"),
    ("s24", "22. Dashboard e Bilancio"),
    ("s20", "23. Moduli stampabili"),
    ("s25", "24. Pacchetti e prova gratuita"),
    ("s21", "25. Solidità e controlli"),
    ("legal", "Appendice — Avviso di Copyright"),
]

BODY = """
<h2 id="s1">1. Introduzione, ruoli e dispositivi</h2>
<p>BusItinera è un gestionale per aziende che fanno viaggi con autista, noleggi senza conducente o entrambe le cose: pianificazione su calendario, preventivi, contabilità, fatturazione elettronica FatturaPA e portale mobile dedicato agli autisti.</p>
<div class="new"><b>Questo documento descrive il gestionale con tutti i pacchetti accesi.</b> Ogni azienda sceglie i suoi (cap. 24): chi ha solo Viaggi o solo Noleggi trova menu, calendario, preventivi e guida fatti per quello che usa. La Dashboard con il Bilancio (cap. 22) e i Feedback dei passeggeri (cap. 21) sono aggiunte.</div>

<h3>1.1 I quattro ruoli (preset)</h3>
<p>Dalla versione 1.5.0 i permessi funzionano con un preset (il ruolo di base) più, se serve, alcuni interruttori per affinare cosa quella persona può fare.</p>
<table>
<tr><th>Ruolo</th><th>Cosa può fare</th><th>A chi serve</th></tr>
<tr><td><b>Amministratore</b></td><td>Tutto: operatività, contabilità, gestione utenti e permessi, sblocchi. Ha sempre tutti gli interruttori accesi.</td><td>Titolare, socio, IT di riferimento</td></tr>
<tr><td><b>Operatore</b></td><td>Operatività quotidiana (viaggi, preventivi, noleggi, appuntamenti, clienti), modulabile con gli interruttori.</td><td>Ufficio, addetti operativi</td></tr>
<tr><td><b>Autista</b></td><td>Solo il portale mobile in sola lettura sui propri viaggi assegnati.</td><td>Autisti aziendali</td></tr>
<tr><td><b>Consultazione</b></td><td>Sola lettura su tutta l'operatività. Nessuna scrittura.</td><td>Contabile esterno, revisore, direzione</td></tr>
</table>
<p><b>Menu su misura:</b> le voci e i pulsanti che un utente non può usare vengono nascosti del tutto, non solo disabilitati: ognuno vede solo ciò che gli compete.</p>

<h3>1.2 Dispositivi</h3>
<p>Il pannello amministratore completo si usa da <b>computer e da tablet</b> (iPad, tablet Android): i tablet sono equiparati al desktop. Dal <b>telefono</b> l'applicazione presenta invece l'interfaccia adatta al ruolo, riconosciuto al momento dell'accesso:</p>
<ul>
<li><b>Autisti</b> → <b>Portale Autista</b> (cap. 19), con i propri viaggi assegnati.</li>
<li><b>Amministratori e operatori</b> → <b>Home mobile</b> (par. 19.2), una schermata di sola lettura con la giornata e le scadenze. La gestione completa resta su computer e tablet.</li>
</ul>
<div class="note"><b>Cambio di dispositivo.</b> Il tipo di dispositivo viene rivalutato a ogni ripresa della sessione: una sessione aperta al computer e ripresa dal telefono (o viceversa) porta automaticamente all'interfaccia giusta, senza dover rifare l'accesso.</div>

<h2 id="s2">2. Calendario e pianificazione</h2>
<p>Viste Mese / Settimana / Giorno / Mezzi, pulsante Oggi, navigazione con le frecce e schermo intero. Il <b>colore del mezzo</b> fa da sfondo a viaggi e noleggi, e in alto a destra di ogni riquadro c'è il <b>numero del servizio</b>. I servizi chiusi sono grigi. Un triangolo segnala un mezzo fuori servizio, un autista sospeso o un documento scaduto nel periodo. Le scadenze stanno in fondo al giorno, dopo viaggi e noleggi.</p>
<h3>2.1 Le viste Mese, Settimana e Mezzi <span class="badge">NUOVO</span></h3>
<ul>
<li><b>Mese.</b> Una riga per servizio, con ora, destinazione, mezzo e numero; chi dura più giorni è una barra che li attraversa. Le settimane sono alte uguali e il mese usa tutto lo schermo: quello che non ci sta è in «+ altri», che apre il giorno.</li>
<li><b>Settimana.</b> Un servizio su più giorni è una <b>fascia unica</b> che li attraversa. Ogni riquadro mostra gli stessi dati nello stesso ordine: orari, percorso, mezzo e autista. Un rientro notturno entro le 06:00 resta sul giorno di partenza.</li>
<li><b>Mezzi.</b> Una riga per mezzo e una colonna per giorno, con i viaggi e i noleggi assegnati. I mezzi sono divisi per categoria (<b>Pullman, Scuolabus, NCC, Senza conducente</b>) e ogni categoria dice <b>quanti sono liberi</b> giorno per giorno. I gruppi si chiudono con un clic. I mezzi fuori servizio compaiono solo se in quella settimana hanno ancora un servizio. I filtri attenuano le caselle che non corrispondono invece di toglierle: un mezzo occupato non sembra mai libero.</li>
<li><b>Noleggi.</b> Si riconoscono dal bordo tratteggiato e dall'etichetta «Noleggio».</li>
<li><b>«Autista da assegnare»</b> compare per esteso sui viaggi a cui manca chi guida.</li>
</ul>
<h3>2.2 Date e orari</h3>
<p>Tutti i campi data usano il formato gg/mm/aaaa e gli orari il formato 24 ore. Ogni campo si compila da tastiera (le barre e i due punti si inseriscono da soli) o dal selettore grafico. I filtri compatti "Da / A" della lista viaggi si compilano solo dal selettore.</p>

<h2 id="s3">3. Viaggi</h2>
<p>Un viaggio rappresenta un servizio di trasporto con partenza, arrivo, tappe intermedie, veicolo e autisti. Si apre da <b>Pianifica &rarr; Nuovo Viaggio</b> nella topbar (solo admin/editor) o cliccando un giorno vuoto sul calendario.</p>
<div class="new"><b>Tre passi, sempre tutti raggiungibili.</b> Il modulo è diviso in <i>Il viaggio</i>, <i>Mezzo e persone</i>, <i>Costi e note</i>. Chi ha il Bilancio trova un quarto passaggio, con la prova di bilancio (par. 22.3). Sono schede, non una procedura guidata: si passa dall'una all'altra liberamente. Una barra in fondo riepiloga cliente, data, tratta, mezzo e prezzo e segna in giallo quello che manca. Ciò che serve di rado (mezzo di un'altra azienda, accompagnatore, chilometri, nota privata) sta dietro un interruttore, che si apre da sé quando quei dati ci sono già. Noleggi e preventivi seguono la stessa struttura.</div>
<ul>
<li><b>Cliente:</b> ricerca in anagrafica con card riepilogativa; possibilità di creare un cliente "al volo" senza uscire dal form.</li>
<li><b>Date:</b> il ritorno è quando il gruppo lascia il mezzo. Se il mezzo torna in sede più tardi si indica anche il <b>rientro in sede</b>, con data e ora: mezzo e autisti restano occupati fino a quell'ora. Il rientro compare nell'ordine di servizio e sul telefono dell'autista.</li>
<li><b>Percorso:</b> luogo di partenza e arrivo con autocompletamento Google Maps e nomi personalizzati; tappe intermedie con rinumerazione automatica. Per ogni tappa si indicano l'<b>orario di arrivo</b> e l'<b>orario di ripartenza</b>, che accompagnano il viaggio fino all'ordine di servizio e al portale autista. Sotto i campi di partenza e arrivo una <b>casella compila l'indirizzo della sede</b> al posto dell'operatore.</li>
<li><b>Indicazioni Maps per gli autisti:</b> un interruttore sotto le tappe, spento di serie. Acceso, sul telefono dell'autista compare il pulsante «Indicazioni Maps». Il percorso di Google Maps è calcolato per un'automobile e non conosce sagoma e peso di un pullman: chi pianifica decide viaggio per viaggio se è adatto al mezzo.</li>
<li><b>Veicolo:</b> ricerca per targa o soprannome fra pullman, scuolabus e NCC; badge OCCUPATO per i mezzi già impegnati; opzione veicolo esterno. Obbligatorio almeno un veicolo interno o un'azienda esterna.</li>
<li><b>Autisti:</b> uno o più; blocco dell'assegnazione se già impegnati, con messaggio d'errore contenente il nome.</li>
<li><b>Dati economici:</b> prezzo, CIG/ordine, metodo di pagamento, modalità (unico o acconto+saldo), <b>servizi aggiuntivi</b> scelti dall'elenco dell'azienda (cap. 15) con descrizione modificabile riga per riga, <b>sconto o storno</b> sempre in negativo, accompagnatore con recapito visibile all'autista.</li>
<li><b>Note:</b> Nota di Viaggio condivisa con gli autisti; Note Private visibili solo ad admin/editor (mai esposte agli autisti, nemmeno via risposta API grezza).</li>
<li><b>Codice evento</b><b>:</b> campo facoltativo che lega fra loro i servizi di una stessa manifestazione (una gita con dieci navette, una trasferta sportiva). Serve a raggruppare i servizi in fase di fatturazione (par. 18.2) e viene riportato in testata sulla fattura cumulativa.</li>
</ul>
<div class="new"><b>I prezzi si inseriscono IVA inclusa.</b> In tutto il programma — viaggio, noleggio, preventivo, servizi extra, editor fattura — il campo prezzo accetta il <b>lordo</b>, cioè la cifra concordata con il cliente. Sotto i campi economici compare il riepilogo che si aggiorna mentre si scrive: <i>Totale imponibile</i>, <i>IVA</i> e <i>Totale (IVA incl.)</i>, con lo scorporo per aliquota quando nello stesso documento ne convivono più d'una. Poiché l'IVA si arrotonda al centesimo per aliquota, alcuni totali tondi non sono raggiungibili: in quel caso il riquadro lo dichiara (<i>«digitato € 500,00: + € 0,01 per l'arrotondamento dell'IVA»</i>) invece di correggere in silenzio, così il totale del form, quello della stampa e quello della fattura coincidono sempre al centesimo.</div>

<h3>3.1 Numerazione interna</h3>
<p>Ogni viaggio prende un numero <b>V#/anno</b> e ogni noleggio un <b>N#/anno</b>, progressivi con azzeramento a ogni anno come già fanno i preventivi. Serve un riferimento stabile e leggibile da citare al telefono o scrivere su un foglio, al posto dell'identificativo tecnico del record.</p>
<ul>
<li>Il numero compare <b>in alto a destra nella scheda</b> dell'elenco Viaggi e noleggi e nel <b>dettaglio, a sinistra della X</b>, oltre che nei riquadri del calendario. Si può scrivere nella ricerca dell'elenco.</li>
<li>Viene assegnato alla creazione e <b>non cambia più</b>, nemmeno spostando la data dell'evento in un altro anno, e non viene riusato. Lo storico già in archivio è stato numerato a ritroso, anno per anno e in ordine di inserimento.</li>
<li>I servizi <b>nati da un preventivo</b> mostrano al suo posto il numero del preventivo, che è il riferimento conosciuto dal cliente; un numero interno ce l'hanno comunque, perché serve ai documenti. Cliccando quel numero si raggiunge il preventivo nel suo elenco, evidenziato.</li>
</ul>

<h3>3.2 Pianifica e bozze locali</h3>
<p>I tre pulsanti di creazione (Nuovo Viaggio, Nuovo Noleggio, Nuovo Appuntamento) sono stati sostituiti da un solo pulsante <b>Pianifica</b> che apre una tendina con le tre voci, liberando spazio nella testata.</p>
<p>Un form <b>non si chiude più cliccando fuori</b>: si chiude con Esc, con la X o con Annulla. Chiudendo con Esc o con la X quanto scritto viene conservato come <b>bozza locale</b>, che compare come chip nella barra in alto — visibile da qualunque schermata — e riapre il form precompilato con un clic; Annulla invece la scarta. Le bozze valgono per viaggio, noleggio, cliente e utente, restano <b>solo sul dispositivo</b> (cache del browser, per utente) e non raggiungono il server. La bozza dell'utente non contiene la password.</p>

<p>Al salvataggio il sistema controlla automaticamente conflitti di veicolo e autisti. Dal dettaglio si modifica (anche inline le località, con l'icona matita), si <b>duplica</b> (il nuovo viaggio nasce con gli stessi dati, da riposizionare nel tempo) o si elimina, con pulizia dei collegamenti (autisti, tappe, servizi).</p>

<h2 id="s4">4. Assegnazione autisti</h2>
<p>Nella sezione Autisti del form si cerca per nome; gli autisti già impegnati mostrano il badge OCCUPATO e finiscono in fondo alla lista, quelli sospesi non appaiono. Selezione multipla con chip rimovibili.</p>

<h2 id="s5">5. Noleggi</h2>
<p>Il noleggio è la locazione di un mezzo dell'azienda <b>senza conducente</b>: lo guida il cliente. Ha un numero di contratto, le date, il <b>luogo di ritiro</b> e quello di riconsegna, e il controllo automatico delle sovrapposizioni. Si possono scegliere solo i mezzi della categoria <b>Senza conducente</b>. Entrambi i luoghi hanno la casella che compila l'indirizzo della sede. Dispone dello stesso <b>Codice evento</b> dei viaggi (cap. 3) e si può <b>duplicare</b> dal dettaglio. Da lì si stampa anche il contratto di locazione, con la tabella degli utilizzatori autorizzati.</p>
<div class="new"><b>I servizi con autista si registrano come viaggi.</b> Dalla versione 1.43 il noleggio è solo senza conducente: un mezzo dato con il suo autista si registra come viaggio, con la numerazione e i documenti dei viaggi.</div>

<h3>5.1 Utilizzatori <span class="badge">NUOVO</span></h3>
<p>Gli <b>utilizzatori</b> sono le persone che il cliente autorizza a guidare il mezzo, e finiscono nel contratto con i dati della patente. Non sono utenti del gestionale: si inseriscono con righe ripetibili, una per persona, con cognome e nome, codice fiscale, luogo e data di nascita, residenza (la via ha l'autocompletamento che compila CAP, comune e provincia), <b>codice patente</b> con controllo di lunghezza sul formato italiano, data di emissione e di scadenza, con verifica che l'emissione preceda la scadenza, e telefono. Queste persone appartengono al singolo noleggio.</p>

<h3>5.2 Carburante alla consegna</h3>
<p>Il livello di carburante presente alla consegna del mezzo si registra su un <b>quadrante in ottavi</b> (da riserva a pieno) che si trascina come quello di un cruscotto, e risponde anche alle frecce della tastiera. Serve a ricordare a che livello il mezzo deve tornare: il valore compare nel dettaglio del noleggio ed è riportato nella casella «Carburante — Ritiro» del contratto stampato. Il livello può restare <b>non rilevato</b>; i noleggi inseriti prima di questa versione risultano appunto senza il dato.</p>

<h3>5.3 Carburante alla riconsegna e opzione «libero»</h3>
<p>Accanto al quadrante del livello alla consegna ce n'è un secondo per il livello a cui il mezzo va <b>restituito</b>. Parte uguale a quello della consegna, che è il caso più comune, ma appena lo si tocca va per conto suo. Quando non c'è un obbligo preciso, la casella <b>Libero</b> lo dice in modo esplicito invece di lasciare il campo a indovinare. Entrambi i livelli compaiono nel dettaglio del noleggio e nella casella «Carburante» del contratto stampato, dove la voce di riconsegna prima restava sempre in bianco.</p>

<h3>5.4 Numerazione e data del contratto</h3>
<p>Il numero del contratto <b>non si inserisce più a mano</b>: ha una numerazione progressiva tutta sua, separata da quella del noleggio, assegnata al salvataggio. Nel form resta la sola <b>data di emissione</b>, preimpostata a oggi. Il contratto stampabile riporta le tre informazioni che servono a ritrovarlo: numero del contratto, riferimento del noleggio (il numero del preventivo quando il noleggio nasce da uno, altrimenti il suo N#/anno) e data di emissione. I contratti già emessi con un numero scritto a mano conservano quel riferimento.</p>

<h3>5.5 Prezzo, km previsti e cauzione <span class="badge">NUOVO</span></h3>
<p>Il prezzo si scrive IVA inclusa, con l'aliquota al 22%. Al noleggio si aggiungono i <b>servizi aggiuntivi</b> dell'azienda, i <b>km previsti</b> e la <b>cauzione</b>, che valgono anche nel preventivo e compaiono nel contratto. La cauzione è rimborsabile: resta fuori dal totale e non va in fattura.</p>

<h2 id="s6">6. Appuntamenti</h2>
<p>Eventi generici (riunioni, manutenzioni, formazioni) non collegati a veicoli o autisti. Titolo obbligatorio, durata minima 15 minuti (default 60), icona campanella su sfondo giallo.</p>

<h3>6.1 Invitati</h3>
<p>Nel form un elenco a selezione multipla pesca dalla lista utenti le persone da invitare, e la casella <b>Invia a tutti</b> invita in un colpo tutti gli utenti attivi. Agli appuntamenti partecipano anche persone che non guidano, quindi l'elenco non è limitato agli autisti.</p>
<ul>
<li>Ogni invitato riceve una <b>notifica</b>, con lo stesso peso dell'assegnazione di un viaggio.</li>
<li>L'invitato <b>vede l'appuntamento nel proprio calendario</b> anche se non ha accesso a quello completo dell'azienda: un autista trova i propri appuntamenti senza vedere gli altri.</li>
<li>Se l'appuntamento viene <b>spostato o annullato</b>, gli invitati ricevono un secondo avviso, con un titolo che distingue i due casi.</li>
<li>Gli invitati vedono la scheda in <b>sola lettura</b>; modificarla resta di chi gestisce il calendario e <b>solo da computer</b>.</li>
</ul>
<div class="note"><b>«Invia a tutti» è una fotografia del momento.</b> Al salvataggio l'elenco degli utenti attivi viene registrato riga per riga, così un utente creato in seguito non si trova invitato a un appuntamento già passato. L'account <b>admin</b>, che è quello di installazione del gestionale e non una persona dell'azienda, resta fuori sia dall'elenco sia da «Invia a tutti».</div>

<h2 id="s7">7. Preventivi</h2>
<p>La sezione Preventivi formula offerte per viaggi e noleggi, ne segue lo stato e le trasforma in eventi reali. Un preventivo può contenere più blocchi indipendenti con ricalcolo del totale generale.</p>
<h3>7.1 Ciclo di vita e immutabilità</h3>
<p>Un preventivo nasce come <b>Bozza</b> (liberamente modificabile). Quando lo si <b>Invia</b> viene congelato: da quel momento non è più modificabile, così la copia ricevuta dal cliente non cambia. Stati: Bozza → Inviato → Convertito; una revisione sostituita diventa Sostituito; una chiusa senza conversione diventa Annullato (con motivo); Scaduto è automatico.</p>
<ul>
<li><b>Converti:</b> genera gli eventi reali (uno per blocco); dopo la conversione il pulsante sparisce. Il preventivo resta congelato nello storico.</li>
<li><b>Revisioni:</b> su un preventivo inviato si crea una nuova revisione; lo storico è mantenuto, la versione precedente passa a "Sostituito".</li>
<li><b>Eliminazione:</b> consentita solo su bozze mai inviate e solo all'amministratore.</li>
</ul>
<h3>7.2 Tappe nel preventivo</h3>
<p>Ogni blocco del preventivo ha il proprio elenco di <b>tappe intermedie</b>, con lo stesso componente della creazione diretta del viaggio: nome della tappa, indirizzo con autocompletamento, orario di arrivo e ora di ripartenza. Il percorso preventivato è così completo già in fase di offerta e, alla <b>conversione</b>, le tappe si travasano nel viaggio invece di andare perse e di essere reinserite a mano. I preventivi di <b>noleggio</b> non hanno tappe: al posto di partenza e arrivo ci sono <b>ritiro</b> e <b>riconsegna</b>, con km previsti, servizi aggiuntivi e cauzione.</p>
<p>L'elenco dei preventivi è diviso in due <b>schede, Viaggi e Noleggi</b>, in cima alla lista.</p>

<h3>7.3 Stampa e documento archiviato</h3>
<p>PDF Preventivo (senza banche/scadenze) e PDF Conferma (con scadenze e IBAN predefinito, dopo la conversione). All'invio viene archiviata la copia esatta del documento: resta identica anche se in futuro cambiano listino o dati aziendali.</p>

<h2 id="s8">8. Acconto e saldo</h2>
<p>Nei form di viaggio, noleggio e preventivo si sceglie tra pagamento unico (una scadenza, un flag Pagato) e acconto + saldo (due scadenze e due flag). La percentuale (tra 1 e 99) e l'importo in € si calcolano in modo bidirezionale; la scadenza dell'acconto deve precedere quella del saldo. In fattura il saldo è sempre il totale meno l'acconto già fatturato, e si può emettere anche prima di chiudere il servizio.</p>

<h2 id="s9">9. Contabilità: flag di stato e congelamento</h2>
<p>Ogni viaggio e noleggio ha tre flag: <b>Fatturato</b>, <b>Pagato</b>, <b>Busta</b>. Modifica istantanea, riservata ad admin ed editor; i viewer/autisti non li vedono.</p>
<div class="warn"><b>Servizi congelati:</b> quando un viaggio o un noleggio è fatturato o pagato viene congelato — non più modificabile né eliminabile dall'operatività normale. Solo chi ha l'interruttore "Può modificare viaggi già fatturati o pagati" (di norma l'amministratore) può forzare la modifica, e ogni forzatura resta scritta nel Registro attività. Anche la chiusura (lucchetto) blocca la modifica finché non si riapre.</div>
<p><b>Modifiche simultanee:</b> se due persone salvano quasi insieme lo stesso viaggio/cliente/preventivo, il secondo salvataggio viene fermato con un avviso (nessuna sovrascrittura silenziosa).</p>

<h2 id="s10">10. Lista viaggi, filtri ed export CSV</h2>
<p>Filtri combinabili (ricerca testuale, anche per <b>numero</b> del servizio o del preventivo, mese, intervallo date, autista, veicolo, stato) e pulsante Reset. Il selettore di <b>stato</b> sceglie fra <b>Solo aperti</b>, <b>Solo chiusi</b> e <b>Aperti e chiusi</b>: parte su «Solo aperti», che è come si lavora quasi sempre, ma i viaggi chiusi — prima irraggiungibili da questa schermata — ora lo sono, con sfondo grigio e lucchetto. La lista è ordinata per <b>data di partenza, dalla più recente</b>. L'<b>Esporta CSV</b> apre una modale con 8 gruppi di colonne selezionabili; il file usa separatore <b>;</b>, codifica UTF-8 e rispetta i filtri attivi. Le celle sono neutralizzate contro l'esecuzione come formula nei fogli di calcolo.</p>

<h2 id="s11">11. Centro notifiche, scadenze e promemoria automatici</h2>
<p>Il gestionale sorveglia le scadenze aziendali in due modi complementari: il <b>centro notifiche</b>, che si consulta quando si vuole, e i <b>promemoria automatici</b>, che arrivano da soli senza che nessuno debba ricordarsi di guardare.</p>

<h3>11.1 Il centro notifiche unificato</h3>
<p>Fino alla versione 1.27 c'erano <b>due campanelle affiancate</b>: gli <i>Avvisi</i> (scadenze, ricalcolate a ogni apertura) e le <i>Notifiche</i> personali (righe salvate, con letto e non letto). Due elenchi separati e due numeri da interpretare per cose che chiedono entrambe attenzione. Ora è <b>una sola campanella</b> e un solo elenco, ordinato per urgenza: prima ciò che è scaduto, poi ciò che scade oggi, poi le notifiche non lette, infine il resto.</p>
<ul>
<li><b>Filtri per categoria</b> — scadenze mezzi, scadenze autisti, pagamenti, operativo, azienda, sistema — ciascuno col proprio conteggio; le categorie vuote non compaiono. Un interruttore passa dalla lista unica alla vista <b>a sezioni</b>.</li>
<li><b>Le due nature restano distinte nel comportamento</b>, perché sono diverse per davvero: le notifiche si <b>segnano lette</b>, le scadenze no — sono condizioni che restano finché non le si risolve, quindi si <b>rimandano</b> con «Rimanda» e tornano a galla dopo una settimana. Un collegamento in fondo al pannello ripristina tutti gli avvisi rimandati.</li>
<li><b>Toccando una voce si va dove si risolve:</b> il viaggio o il noleggio si apre nel dettaglio, una scadenza apre il suo giorno nel calendario, con la finestra per segnarla pagata o rinnovata.</li>
<li><b>Il numero sulla campanella</b> conta le notifiche non lette più gli avvisi in attesa.</li>
<li><b>Gli avvisi restano riservati a chi gestisce:</b> un autista, o un utente di sola consultazione, nel proprio elenco trova le proprie notifiche e non i pagamenti dei clienti né le scadenze dell'intera flotta.</li>
</ul>
<p>Le scadenze aziendali sono raccolte con preavviso di 15 giorni. Le scadenze di bollo, assicurazione e licenza sono calcolate dai dati di veicoli e azienda (il Bollo l'ultimo giorno del mese successivo, regola italiana). "Segna come pagato" fa avanzare la data (Bollo +1 anno, Licenza +4 anni, Assicurazione secondo formula) e aggiorna la scheda del mezzo. I mezzi fuori servizio non generano scadenze; l'autista vede solo quelle del proprio mezzo. Per i <b>Pagamenti</b> ogni avviso ha il pulsante <b>Incassato</b>: segna pagato l'acconto, il saldo o il pagamento unico e lo toglie subito dall'elenco, <b>senza aprire né riaprire</b> il viaggio o il noleggio (i soli flag di pagamento restano modificabili anche sui documenti già chiusi e fatturati). Dal telefono il pulsante non compare, perché lì gli eventi del calendario sono di sola consultazione (par. 19.4).</p>

<h3>11.2 Avviso sui documenti scaduti durante il viaggio</h3>
<p>Il triangolo di avviso sulle schede guardava finora soltanto lo stato di adesso: mezzo fuori servizio o autista non più in servizio. Ora guarda anche le <b>date</b>: se nel periodo del viaggio o del noleggio risultano scadute la <b>patente</b> o la <b>CQC</b> di un autista assegnato, oppure una qualsiasi delle scadenze tracciate del mezzo (bollo, assicurazione, revisione, tagliando, cronotachigrafo, gomme), la scheda porta il triangolo e il dettaglio dice <b>quali</b> documenti sono, con targa e nome.</p>
<p>Vale per tutti i viaggi, non solo per quelli passati: un viaggio già pianificato con una scadenza che cade a metà percorso viene segnalato in anticipo, quando c'è ancora tempo per rimediare. L'avviso compare anche nel centro notifiche, fra le voci operative.</p>

<h3>11.3 Promemoria automatici</h3>
<p>L'applicazione esegue da sola un <b>giro di controllo giornaliero</b>, a un orario configurabile (di norma le 18:00), e invia i promemoria a chi di competenza. Non richiede alcun servizio esterno: gira dentro l'installazione, sul server dell'azienda o nel cloud.</p>
<ul>
<li><b>"Viaggio di domani" agli autisti.</b> La sera prima, ogni autista riceve l'elenco dei viaggi che lo riguardano il giorno seguente, con orario e tratta.</li>
<li><b>Scadenze in avvicinamento ai titolari.</b> Amministratori e operatori ricevono un preavviso su bollo, assicurazione, revisione, tagliando, patente, CQC e licenza. Le patenti e le CQC in scadenza vengono segnalate <b>anche all'autista interessato</b>.</li>
<li><b>Tre preavvisi, nessun assillo.</b> Di norma a <b>30, 7 e 1 giorno</b> dalla scadenza (soglie modificabili). Se una scadenza è già entro l'ultima soglia utile, parte solo quella: non si ricevono due avvisi per lo stesso motivo.</li>
</ul>
<div class="note"><b>Niente doppioni, niente buchi.</b> Ogni promemoria viene inviato una volta sola, anche se il controllo viene ripetuto. Se il server era spento all'ora prevista, il primo controllo utile recupera il giro mancato. Se una scadenza viene aggiornata, il ciclo di preavvisi riparte sulla nuova data.</div>
<p>I promemoria arrivano nella <b>campanella Notifiche</b> personale e, se le notifiche push sono attive, anche sul telefono ad applicazione chiusa (par. 19.3).</p>

<h2 id="s12">12. Clienti</h2>
<p>Creazione e modifica dell'anagrafica (con controllo formale di Partita IVA e Codice Fiscale, inclusa l'omocodia del CF). Non è possibile eliminare un cliente associato a servizi. L'amministratore può <b>unire clienti doppioni</b>: viaggi, noleggi, preventivi e fatture del doppione vengono migrati sul cliente principale; l'operazione è irreversibile e tracciata.</p>

<h2 id="s13">13. Veicoli</h2>
<p>Gestione flotta (solo amministratore): anagrafica completa (targa univoca, telaio, posti, colore identificativo nel calendario), <b>categoria</b> (Pullman, Scuolabus, NCC o Senza conducente: i primi tre si usano nei viaggi, l'ultima nei noleggi), autista assegnato, <b>alimentazione</b> (diesel, benzina, GPL, elettrico), dati di assicurazione e bollo con formula di scadenza. Nell'elenco, accanto a «Modifica», il menu <b>⋯</b> raccoglie le azioni che si usano di rado: cartello QR ed eliminazione. Un mezzo "Fuori servizio" non appare nelle ricerche né tra le scadenze. Non è eliminabile se associato a viaggi o noleggi.</p>
<p><b>Costo al km.</b> <span class="badge">NUOVO</span> Nella scheda del mezzo si scrive quanto costa ogni chilometro, carburante escluso e senza IVA. Chi ha il Bilancio può ricavarlo da una <b>calcolatrice</b> con assicurazione, bollo, gomme, manutenzione e chilometri dell'anno (par. 22.4). L'elenco mostra il costo e il consumo di ogni mezzo.</p>

<p>Se nei Dati Azienda è stato scritto il <b>Link sito tracking</b> (par. 15), in questa schermata compare un pulsante che apre quel sito, accanto a «Nuovo veicolo». Senza quell'indirizzo il pulsante non esiste.</p>

<h2 id="s14">14. Utenti e permessi granulari</h2>
<p>Sezione riservata all'amministratore. Alla creazione lo username è generato automaticamente in formato <b>nome.cognome</b>; password minima 8 caratteri; al primo accesso è obbligatorio cambiarla. Chi ha il ruolo <b>Autista</b> usa il portale mobile e ha le scadenze di patente e CQC; per chi guida pur avendo un altro ruolo c'è la spunta <b>Autista</b>.</p>
<p><b>La scheda utente</b> tiene in vista nome, cognome, email, ruolo e, per gli autisti, il costo dipendente. «Patente e CQC», «Password» e «Permessi» sono righe da aprire, con le scadenze già leggibili. Il <b>costo dipendente</b> (€/ora) è facoltativo e lo vedono solo gli amministratori. Con il Bilancio serve a calcolare quanto costa chi guida (cap. 22).</p>
<h3>14.1 Gli interruttori</h3>
<table>
<tr><th>Interruttore</th><th>Cosa consente</th><th>Preset</th><th>Default</th></tr>
<tr><td>Può gestire i preventivi</td><td>Creare, modificare, inviare i preventivi</td><td>Operatore</td><td>Acceso</td></tr>
<tr><td>Può convertire un preventivo in viaggio</td><td>Trasformare un preventivo inviato in un viaggio</td><td>Operatore</td><td>Acceso</td></tr>
<tr><td>Può registrare pagamenti</td><td>Segnare acconti, saldi, fatturato/pagato</td><td>Operatore</td><td>Acceso</td></tr>
<tr><td>Può emettere fatture elettroniche</td><td>Generare l'XML FatturaPA, note di credito, download</td><td>Operatore</td><td>Acceso</td></tr>
<tr><td>Può eliminare clienti, veicoli e autisti</td><td>Cancellare le anagrafiche</td><td>Operatore</td><td>Acceso</td></tr>
<tr><td>Può consultare il registro attività</td><td>Aprire il Registro attività in sola lettura</td><td>Operatore, Consultazione</td><td>Spento</td></tr>
<tr><td>Può consultare le fatture</td><td>Aprire il modulo Fatture in sola lettura (anteprima e download XML), senza emetterle</td><td>Operatore, Consultazione</td><td>Spento</td></tr>
<tr><td>Può modificare viaggi già fatturati o pagati</td><td>Forzare la modifica di viaggi e noleggi congelati (tracciato)</td><td>Operatore</td><td>Spento</td></tr>
<tr><td>Può vedere il bilancio dei viaggi</td><td>Aprire la Dashboard con il Bilancio, i conti dei servizi e la prova di bilancio. Compare solo con il Bilancio</td><td>Operatore, Consultazione</td><td>Spento</td></tr>
<tr><td>Può marcare i viaggi come completati (mobile)</td><td>Segnare come completato un viaggio assegnato, dal portale autista, dopo l'orario di rientro</td><td>Autista</td><td>Spento</td></tr>
</table>
<p><b>Vincolo "ultimo amministratore":</b> il sistema non permette di declassare, sospendere o eliminare l'unico amministratore rimasto. L'admin non può nemmeno modificare il proprio ruolo.</p>
<p><b>Limite di utenti.</b> <span class="badge">NUOVO</span> Ogni pacchetto comprende un numero di utenti: in Gestione utenti si legge quanti sono in uso. Al limite si ferma solo l'aggiunta, chi c'è continua a lavorare. L'account di installazione <b>admin</b> non conta.</p>
<p><b>Altre azioni:</b> <b>Sospendi</b> e <b>Riattiva</b> direttamente nell'elenco, per tutti i ruoli (la sospensione disconnette subito e conserva lo storico: serve anche a dare il posto a un'altra persona senza eliminare nessuno), reset password (senza richiedere quella attuale), disattivazione 2FA di un altro utente.</p>

<h2 id="s15">15. Dati Azienda e banche</h2>
<p>Anagrafica aziendale, contatti, dati fiscali (regime, licenza comunitaria, PEC) e gestione di più banche con flag "predefinita" (l'impostazione di una nuova deseleziona la precedente). IBAN e BIC/SWIFT vengono salvati in maiuscolo senza spazi. Nella card "Testi dei documenti" si personalizzano i testi di preventivo, conferma e contratto di noleggio (un campo vuoto mantiene il testo predefinito).</p>
<p><b>Servizi aggiuntivi.</b> <span class="badge">NUOVO</span> L'elenco delle voci extra (pasto, hotel, parcheggio, ZTL e quelle che servono all'azienda) si decide qui: si aggiungono, rinominano, spostano e tolgono. Vale per viaggi, noleggi e preventivi.</p>

<p>Il riquadro <b>Siti e carburante in sede</b> contiene il sito web, il <b>link sito tracking</b> (l'indirizzo del servizio di localizzazione dei mezzi, se l'azienda ne usa uno: una volta scritto, il collegamento compare nella schermata Veicoli) e i quattro <b>prezzi del carburante in sede</b>: benzina, diesel e GPL in euro al litro, elettrico in euro al kWh. Un prezzo lasciato vuoto significa che in sede quel carburante non si eroga (par. 20.2).</p>

<h2 id="s16">16. Password, 2FA e accesso con impronta</h2>
<p>Ogni utente può cambiare la propria password (min. 8 caratteri, attiva immediatamente). Il <b>2FA</b> (per Amministratore e Operatore) aggiunge un codice TOTP a 6 cifre generato da app come Google Authenticator: attivazione con QR o secret manuale, 8 codici di recupero monouso, opzione "Ricordami" per 15 giorni sullo stesso browser. Cambiando password i dispositivi fidati vengono invalidati. Ogni attivazione/disattivazione del 2FA è registrata nel Registro attività; i login e i codici inseriti non vengono tracciati.</p>

<h3>16.1 Accesso con impronta o Face ID (passkey)</h3>
<p>In alternativa a password e codice, si può entrare con l'<b>impronta digitale</b>, il <b>riconoscimento del volto</b> o il <b>codice di sblocco</b> del proprio dispositivo. È lo stesso gesto con cui si sblocca il telefono; la funzione è disponibile a tutti i ruoli, autisti compresi.</p>
<ul>
<li><b>Come si attiva:</b> una volta sola per dispositivo, da dentro l'applicazione (quindi già connessi, senza reinserire le credenziali). Dal pannello "Accesso con impronta" — raggiungibile dal menu del proprio nome nel gestionale, e dall'icona in alto nel portale autista e nella home mobile — si tocca "Registra questo dispositivo".</li>
<li><b>Come si entra:</b> nella schermata di accesso, il pulsante "Entra con impronta o Face ID" — il dispositivo propone l'account, senza digitare nome utente né password.</li>
<li><b>Più dispositivi:</b> se ne registrano quanti se ne vuole (telefono, tablet, computer), ognuno con un nome riconoscibile, rinominabile o rimovibile in qualsiasi momento.</li>
</ul>
<div class="note"><b>Sicurezza.</b> La passkey sostituisce sia la password sia il 2FA, senza indebolire l'accesso: per entrare servono il dispositivo registrato <b>e</b> la verifica biometrica di chi lo possiede (due fattori in un gesto). La chiave privata non lascia mai il dispositivo e sul server non è conservato alcun segreto riutilizzabile. <b>Password e 2FA restano sempre attivi come alternativa:</b> se un dispositivo si perde o si sostituisce, si accede come sempre e se ne registra uno nuovo. Ogni registrazione e rimozione è annotata nel Registro attività.</div>
<p>La funzione richiede una connessione sicura (HTTPS) ed è compatibile con iPhone/iPad (Face ID, Touch ID), Android (impronta), Windows Hello, Mac e chiavette di sicurezza.</p>

<h2 id="s17">17. Registro attività</h2>
<p>Diario di bordo immutabile: annota ogni azione di scrittura andata a buon fine (creazioni, modifiche, eliminazioni di viaggi, preventivi, noleggi, clienti, veicoli, utenti; pagamenti; cambi di ruolo/permessi; unione clienti; attivazioni 2FA), spesso con il dettaglio di cosa è cambiato. Le voci non si possono cancellare né modificare. Filtri per tipo e per data/utente/cliente/n. preventivo. Conservazione 24 mesi. Per riservatezza, login e logout non vengono tracciati.</p>

<h2 id="s18">18. Fatturazione elettronica (FatturaPA)</h2>
<p>Dalla voce <b>Fatture</b> si genera il file FatturaPA (XML per lo SdI) a partire da viaggi e noleggi. L'app produce il file (non lo invia allo SdI): lo si carica poi sul proprio canale o lo si passa al commercialista. Il tracciato prodotto segue la versione ufficiale ed è costruito internamente, senza servizi esterni.</p>
<table class="k" style="break-inside:avoid">
<tr><th>Regime</th><th>Come esce la fattura</th></tr>
<tr><td>RF01 — Ordinario</td><td>Con IVA (l'aliquota del viaggio/noleggio, es. 10%).</td></tr>
<tr><td>RF19 — Forfettario</td><td>Senza IVA: Natura N2.2 e, se l'importo supera 77,47 €, bollo da 2 €.</td></tr>
</table>
<p>Per la Pubblica Amministrazione il formato passa a <b>FPA12</b> con Codice Univoco Ufficio, scissione dei pagamenti, CIG e CUP; senza CIG e Codice Ufficio il viaggio non si chiude. La <b>scissione dei pagamenti</b> non riguarda però soltanto gli enti: l'art. 65 comma 2 del D.Lgs. 10/2026 (già art. 17-ter comma 1-bis del DPR 633/72) vi assoggetta anche soggetti privati — società ed enti controllati dallo Stato o da enti pubblici, non più le società quotate FTSE MIB, uscite dal 1° luglio 2025 — che ricevono una normale fattura <b>FPR12</b>, con codice destinatario SDI a 7 caratteri e senza CIG obbligatorio, ma con <code>EsigibilitaIVA = S</code>. È quindi una proprietà del <b>cliente</b> e non del suo essere ente: si spunta nella scheda, richiede la partita IVA e verso la PA resta sempre attiva perché lì è un obbligo di legge. Il testo digitato viene ripulito dai caratteri non ammessi dal tracciato (es. la freccia → e il trattino lungo — diventano un trattino semplice).</p>

<div class="new"><b>Nuovo Testo Unico IVA (D.Lgs. 10/2026), in vigore dal 1° gennaio 2027.</b> Aliquote e codici Natura restano gli stessi; cambiano gli articoli di legge citati. Il gestionale segue la <b>data del documento</b>: fatture e note di credito datate dal 2027 citano i nuovi articoli, nell'XML e nella stampa, mentre un documento datato 2026 conserva i riferimenti di allora anche se ristampato dopo. Preventivi e conferme d'ordine seguono il giorno della stampa.</div>

<h3>18.1 Ciclo di vita: bozza, poi XML creato</h3>
<p>Ogni documento — fattura o nota di credito — nasce come <b>bozza</b>, sullo stesso modello dei preventivi. Finché è una bozza <b>non ha né numero né file XML</b>: si rilegge, si modifica e all'occorrenza si elimina. Un unico pulsante <b>«Crea XML»</b> assegna il numero progressivo annuale, genera l'XML e porta il documento nello stato <b>«XML pronto»</b>. Il pulsante <b>«🔒 SDI»</b>, da premere dopo averlo inviato, lo rende <b>definitivo</b>.</p>
<div class="note"><b>BusItinera prepara il file e non lo trasmette all'Agenzia delle Entrate.</b> La trasmissione la fa l'azienda dal proprio canale, o il commercialista. Per questo il blocco si mette a mano: «🔒 SDI» dice al gestionale che il file è partito. Da quel momento il documento non lo modifica più nessuno, amministratori compresi.</div>
<ul>
<li>Il numero arriva solo alla creazione dell'XML: eliminare una bozza <b>non lascia buchi</b> nella numerazione.</li>
<li>I viaggi e i noleggi collegati a una bozza risultano già impegnati e non ricompaiono fra quelli da fatturare; eliminando la bozza tornano disponibili.</li>
<li><b>Finché non è bloccata, la fattura si corregge</b> con lo stesso numero, e l'XML si rigenera: se era già stato scaricato va riscaricato. Dopo «🔒 SDI» la correzione avviene con nota di credito.</li>
<li>Il <b>numero segue l'anno del documento</b>: una fattura datata 30 dicembre prosegue la serie di quell'anno anche se l'XML si crea a gennaio. Dal 2027 anche il <b>nome del file</b> contiene l'anno, così non si ripete mai.</li>
<li><b>Riapertura:</b> chi ha l'interruttore «Può modificare viaggi già fatturati o pagati» può riportare in bozza l'<b>ultima</b> fattura dell'anno — solo l'ultima, per non lasciare buchi, e solo se non è ancora bloccata — con traccia nel Registro attività.</li>
</ul>
<div class="note"><b>La nota di credito segue le stesse regole.</b> Anche la NC nasce come bozza: gli effetti dello storno — annullamento della fattura di origine e liberazione dei viaggi collegati — scattano quando si crea l'XML, non quando si salva la bozza. Una bozza di nota di credito non storna ancora nulla.</div>

<h3>18.2 La vista «Da fatturare»</h3>
<p>Una sotto-scheda della sezione Fatture elenca in <b>un solo elenco</b> i viaggi e i noleggi <b>non ancora fatturati</b>, con le etichette Viaggio, Noleggio e Aperto (per quelli non ancora chiusi), raggruppati per cliente con subtotali e totale generale. Per ogni riga: numero del servizio, descrizione, periodo, automezzo, imponibile, altre voci, IVA, totale, <b>acconto già emesso</b> e <b>importo ancora da fatturare</b>.</p>
<ul>
<li>Filtri per <b>cliente</b>, <b>periodo</b> e <b>codice evento</b>, più <b>Stampa elenco</b>.</li>
<li>Tre pulsanti mostrano <b>tutto</b>, solo i viaggi o solo i noleggi. Viaggi e noleggi dello stesso cliente <b>possono stare nella stessa fattura</b>.</li>
<li>Gli <b>acconti già fatturati vengono scomputati</b>: entra in fattura il solo saldo residuo.</li>
</ul>
<p>Selezionando i servizi si creano le bozze in blocco, in due modi: <b>una fattura per servizio</b>, oppure una <b>fattura cumulativa</b> che raccoglie i servizi con stesso cliente e stesso codice evento. La cumulativa è una normale fattura multi-riga — quindi <b>un solo XML</b> — con una riga per ciascun servizio.</p>

<h3>18.3 Frazionamento su più soggetti</h3>
<p>Quando un servizio viene pagato da più soggetti — la scuola e il comitato genitori, il committente e l'ente — il pulsante <b>Fraziona</b> divide una bozza in più fatture intestate a clienti diversi, scelti dall'anagrafica.</p>
<ul>
<li>Le quote si indicano <b>per importo in euro</b>, con verifica in tempo reale che la somma coincida col totale della bozza.</li>
<li>La ripartizione avviene <b>riga per riga in proporzione</b>: regge quindi anche <b>aliquote IVA diverse</b> nello stesso documento, e conserva CIG e CUP.</li>
<li>Ogni quota segue il <b>regime del proprio intestatario</b>: FPA12 verso la PA, FPR12 per i privati, e la scissione dei pagamenti secondo quanto previsto per ciascun cliente. Su ciascun documento compare la dicitura «quota parte».</li>
<li>Il frazionamento non è ammesso sui documenti con <b>marca da bollo</b> (cifra fissa per documento, non divisibile) né sulle note di credito.</li>
</ul>

<h3>18.4 Altre funzioni della sezione Fatture</h3>
<p><b>Editor con anteprima modificabile</b> prima del salvataggio: descrizioni, quantità, prezzi, aliquote, causale, data e modalità di pagamento, con totali e bollo ricalcolati in tempo reale; sono ritoccabili anche l'<b>importo dell'IVA</b> e il <b>totale documento</b>: scrivendo il totale concordato la correzione va sull'imposta, così imponibile più IVA danno sempre il totale. <b>Fattura dal dettaglio</b> del viaggio o del noleggio, con il riquadro <b>Fatturazione</b> che riporta totale, fatturato, differenza e documenti. <b>Acconto e saldo</b> separati: il servizio risulta fatturato solo dopo il saldo. <b>Se il prezzo cambia dopo la fattura finale</b>, la differenza diventa una fattura integrativa, con una scadenza sua, o una nota di credito. <b>Nota di credito TD04</b> collegata alla fattura di origine, con storno totale (che libera i viaggi) o parziale. <b>Numerazione progressiva annuale</b>, serie unica con le note di credito. <b>Stampa PDF della fattura</b>: una rappresentazione visuale del documento (cedente, cessionario, righe con CIG/CUP, riepilogo IVA per aliquota, <b>Totale fattura</b> e <b>Totale da pagare</b> distinti — con lo scorporo dell'IVA quando c'è la scissione dei pagamenti — pagamento e note di regime), da salvare o stampare dalla finestra del browser; disponibile sia sulle fatture emesse sia sulle bozze (marcate come tali). <b>Download ZIP degli XML</b> delle fatture scelte in elenco (§ 18.5).</p>
<div class="tip"><b>Conformità verificata:</b> in sede di collaudo gli XML generati sono stati validati con successo contro lo schema ufficiale FatturaPA v1.2 (fattura ordinaria privata con IVA, fattura PA con split payment e CIG/CUP, nota di credito TD04).</div>

<h3>18.5 Dopo l'emissione: XML scaricati, incassi, pagamento effettuato</h3>
<p>Una fattura emessa non è un documento concluso: il suo XML va consegnato al canale di trasmissione o al commercialista, e il documento va incassato. La sezione Fatture tiene traccia di entrambe le cose, al posto della memoria di chi le gestisce.</p>
<p><b>Archivio ZIP per selezione.</b> Una colonna di caselle a sinistra dell'elenco permette di spuntare le fatture da esportare — solo quelle con l'XML creato, perché le bozze non ne hanno — con la spunta «tutte» in testata. Il pulsante <b>ZIP XML</b> mostra il conteggio della selezione ed è disabilitato quando non è spuntato nulla; il limite è di 500 fatture per archivio.</p>
<p><b>Marcatura degli XML scaricati.</b> Di ogni fattura si registra se il file è uscito dal gestionale, quando e quante volte; in elenco compare la pastiglia <b>«scaricato»</b> accanto allo stato, con data e numero di scarichi nel suggerimento a comparsa. Vale sia per il download singolo sia per lo ZIP, e <b>non esiste alcun limite di scarico</b>: un XML si riscarica perché il file è andato perso, perché il commercialista lo richiede o perché si rifà l'archivio del trimestre — il contatore serve a ricostruire cosa è successo, non a mettere un blocco. La sola <b>anteprima</b> non conta come scarico, altrimenti basterebbe aprirla per vedersi comparire la pastiglia su una fattura mai uscita. Per lo ZIP la marcatura avviene sul server, nel momento in cui l'archivio è pronto e parte: è l'unico che il server conosca con certezza.</p>
<p><b>Flag di incasso sulla fattura.</b> La colonna <b>Incassato</b>, con il pulsante «Incassa», registra l'incasso del documento. La conferma dichiara cosa sta per succedere, perché l'effetto non si limita alla riga che si sta guardando: <b>tutti i viaggi e i noleggi coperti dalla fattura</b> vengono segnati pagati — flag di pagamento, acconto e saldo — e spariscono dagli avvisi «da incassare». Il flag vive sulla fattura e non sui servizi perché è il documento a essere pagato: una riepilogativa chiude più viaggi con un bonifico solo. <b>Togliendo l'incasso i viaggi restano pagati</b>, e il messaggio lo dice: «ho ricevuto i soldi di questo documento» e «questo servizio è pagato» sono due fatti distinti, che possono divergere legittimamente. L'azione richiede l'interruttore «Può gestire i pagamenti» ed è annotata nel Registro attività.</p>
<p><b>Modalità «Pagamento effettuato».</b> Per chi incassa alla partenza e fattura dopo. Se la parte che si sta fatturando risulta già incassata sul viaggio, l'editor apre questa modalità <b>già selezionata</b>; la scadenza viene disabilitata e svuotata — bloccata anziché nascosta, così si vede che è stata tolta di proposito. In stampa: <b>Totale da pagare 0</b>, nessuna scadenza, nessun IBAN e la nota che l'importo è già stato incassato; vale anche in combinazione con la scissione dei pagamenti. Creando l'XML di una fattura ordinaria così impostata, il documento nasce già incassato e i servizi che copre risultano pagati.</p>
<div class="note"><b>Nell'XML.</b> La causale riporta che il pagamento è già avvenuto, e il blocco facoltativo dei dati di pagamento non viene scritto: nessun importo a zero che un validatore possa segnalare.</div>
<p><b>Riapertura come bozza.</b> Riportando una fattura in bozza l'XML viene buttato, e con lui la storia dei suoi scarichi e l'incasso del documento: si riferivano a un numero di fattura che non esiste più. I flag di pagamento sui viaggi restano invece dove sono — lì il pagamento è un fatto, non una conseguenza del documento.</p>

<h2 id="s19">19. Portale Autista, Mobile e notifiche</h2>
<p>Dal telefono l'applicazione si presenta in forma adatta al ruolo di chi accede: <b>Portale Autista</b> per gli autisti, <b>Home mobile</b> per amministratori e operatori. I tablet sono equiparati al desktop e mostrano il pannello completo.</p>

<h3>19.1 Portale Autista</h3>
<p>Interfaccia dedicata che mostra solo i viaggi assegnati all'autista. Si naviga fra le viste <b>Giorno</b>, <b>Settimana</b> e <b>Mese</b> con i tab in fondo alla pagina; il quarto tab apre i <b>Rifornimenti</b> (cap. 20).</p>
<ul>
<li><b>Card "In corso" e "In partenza" (vista Giorno):</b> timeline con le tappe, i pulsanti «Indicazioni Maps» dove chi ha pianificato il viaggio li ha accesi, e countdown che si aggiorna da solo; da qui si inseriscono i km, si apre l'ordine di servizio e si segna il viaggio come completato. <b>Compare solo nella vista Giorno</b>: nelle viste Settimana e Mese &egrave; nascosta per lasciare spazio al calendario.</li>
<li><b>&laquo;I tuoi prossimi viaggi&raquo; nella vista Mese</b>: sotto il calendario a pallini, l'elenco scorrevole dei propri viaggi del mese dal pi&ugrave; vicino &mdash; data, ora, tratta e mezzo. Il calendario fa da navigatore e, toccando una voce della lista, si apre direttamente quel giorno. Nel mese in corso la lista mostra solo i viaggi da oggi in avanti.</li>
<li><b>Ingrandimento della scheda</b>: toccando una scheda di viaggio &mdash; la card "In corso" o una qualsiasi scheda delle viste &mdash; questa si apre a schermo intero con gli stessi dati ingranditi, comoda da leggere su telefoni piccoli. &Egrave; una vista di sola lettura, che si chiude con la X.</li>
<li><b>Km di partenza e ritorno:</b> inseriti dall'autista e salvati nel viaggio; bloccati dopo la chiusura.</li>
<li><b>Ordine di servizio</b> stampabile dal telefono; accompagnatore con chiamata diretta al referente a bordo.</li>
</ul>
<div class="new"><b>Viaggio completato.</b> L'autista abilitato (interruttore "Può marcare i viaggi come completati") trova nel portale una sezione "Da completare" con il pulsante <b>Viaggio completato</b> per i propri viaggi. Il pulsante è attivabile solo dopo la data e ora di rientro previste del viaggio; la regola è applicata anche lato server (un tentativo anticipato viene rifiutato). Ogni segnalazione è tracciata nel Registro attività. Il controllo è limitato ai soli viaggi effettivamente assegnati all'autista.</div>

<h3>19.1.1 Calendario completo per chi gestisce ed è anche autista</h3>
<p>Un amministratore o un operatore che è anche autista entra, dal telefono, nel portale dei propri viaggi. Da questa versione il <b>calendario</b> del portale — viste giorno, settimana e mese — mostra <b>tutti i viaggi dell'azienda</b> e non più soltanto i propri, così da avere il quadro completo senza passare al computer.</p>
<ul>
<li><b>I viaggi propri restano riconoscibili:</b> nelle viste giorno e settimana la scheda dei propri viaggi porta in basso a destra l'indicazione <b>Personale</b>.</li>
<li><b>Nella vista mese</b> i giorni sono segnati da pallini sotto il numero: <b>arancione</b> se nel giorno ci sono solo viaggi propri, <b>grigio</b> se solo viaggi di altri, <b>entrambi affiancati</b> se il giorno ne ha di tutti e due i tipi.</li>
<li><b>Il riquadro grande in cima</b> — "In corso", "In partenza" e "Da completare" — continua a riguardare <b>solo i viaggi personali</b>: è lo strumento di chi sta guidando, non una panoramica aziendale.</li>
</ul>
<p>Per gli <b>autisti semplici</b> non cambia nulla: continuano a vedere soltanto i viaggi a loro assegnati, e il badge «Personale» non compare. Restano nascosti, come prima, prezzi, dati di pagamento e note private.</p>

<h3>19.2 Home mobile per amministratori e operatori</h3>
<p>Aprendo l'applicazione dal telefono, chi gestisce l'azienda trova una schermata pensata per lo schermo piccolo, invece del gestionale desktop rimpicciolito. È una vista di <b>sola lettura</b>, per capire in pochi secondi come sta andando la giornata:</p>
<ul>
<li><b>Oggi e Domani:</b> i viaggi con orario, tratta, autisti e mezzo. Un segnale di avvertimento evidenzia gli impegni con un autista sospeso o un mezzo fuori servizio.</li>
<li><b>Scadenze imminenti:</b> ordinate per urgenza, con l'etichetta della categoria (Bollo, Revisione, Patente…) e i giorni che mancano.</li>
<li><b>Pagamenti in scadenza:</b> chi deve ancora pagare e quando.</li>
<li><b>Campanella Notifiche:</b> la stessa casella personale disponibile sul pannello completo.</li>
</ul>
<p>Per creare o modificare — viaggi, preventivi, fatture — si usa il computer o il tablet, dove il pannello è completo.</p>

<h3>19.3 Notifiche e app sul telefono</h3>
<p>La <b>campanella Notifiche</b> è la casella personale dell'utente (distinta dagli Avvisi) e raccoglie due tipi di messaggi:</p>
<ul>
<li><b>Al momento del fatto:</b> l'autista riceve un messaggio quando gli viene assegnato un nuovo viaggio o cambia orario, luogo o cliente di uno dei suoi.</li>
<li><b>In anticipo:</b> i promemoria automatici del giro giornaliero — "viaggio di domani" e scadenze in avvicinamento (par. 11.2).</li>
</ul>
<p>Con le <b>notifiche push</b> attivate l'avviso arriva anche ad app chiusa. L'app è <b>installabile sulla schermata Home</b> (PWA): su Android l'installazione è diretta, su iPhone/iPad un breve tutorial guida "Condividi → Aggiungi a Home" (su iOS le push funzionano dopo l'aggiunta alla Home). Se il telefono non mostra la richiesta di permesso, il pannello spiega come consentire le notifiche a mano; appena il permesso arriva, l'attivazione si completa da sola.</p>

<h3>19.4 Dal telefono si consulta, non si modifica</h3>
<p>Viaggi, noleggi e appuntamenti <b>non si modificano dal telefono</b>, e questo vale per <b>tutti i ruoli, amministratore compreso</b>: niente creazione, modifica, eliminazione, chiusura o riapertura, e niente interruttori contabili. Lo schermo è stretto, si usa spesso con una mano sola e in movimento: spostare un viaggio o chiuderlo con un tocco involontario è un danno vero e difficile da notare.</p>
<p>Il blocco è applicato <b>sul server</b> e non soltanto nell'interfaccia: nascondere un pulsante non impedisce la chiamata. Restano possibili le azioni che l'autista compie mentre il viaggio è in corso — <b>chilometri</b> e <b>«Viaggio completato»</b> — che non cambiano ciò che il viaggio è, ma ne registrano l'esecuzione.</p>
<p>Toccando un viaggio — da una notifica, dalla home mobile o da una scheda del calendario — si apre la <b>scheda ingrandita a tutto schermo</b>, in sola lettura: percorso, orari, tappe, mezzo, autisti, note, con il pulsante «Indicazioni Maps» se è stato acceso per quel viaggio e il riquadro di avviso sui documenti scaduti nel periodo. Si chiude con la X o toccando lo sfondo. Lo stesso vale per noleggi e appuntamenti. Nella schermata <b>Azienda</b> del portale tutte le voci si toccano: viaggi e pagamenti aprono la scheda del servizio, le scadenze si aprono ingrandite con di chi sono, per quando e dove si rinnovano.</p>
<p>Dal telefono la risposta del server è inoltre <b>ridotta</b> per chiunque: prezzi, dati di pagamento, flag contabili e note private non vengono inviati, perché la scheda ingrandita non li mostra e non servono in mobilità.</p>

<h2 id="s22">20. Rifornimenti e consumi</h2>
<p>Lo storico dei pieni, registrato da chi il pieno lo fa. Nel <b>Portale Autista</b> c'è la scheda <b>Rifornimenti</b>; la vista di controllo per chi gestisce è in <b>Veicoli &rarr; Rifornimenti</b>.</p>

<h3>20.1 Registrazione dal telefono</h3>
<ul>
<li><b>Quali mezzi compaiono:</b> quelli dei propri servizi, da <b>24 ore prima</b> dell'inizio a <b>24 ore dopo</b> la fine — il pieno si fa spesso al rientro. Una riga per mezzo anche con più servizi nella stessa finestra; fra i servizi vince quello in corso, a pari stato il più recente. I noleggi e i viaggi con mezzo di un'altra ditta non compaiono.</li>
<li><b>Chi vede cosa:</b> un autista vede solo i mezzi dei propri servizi; un amministratore o operatore che sia anche autista vede tutti i mezzi dell'azienda — i propri servizi in cima, poi gli altri, infine i mezzi fermi, ed è così che si rifornisce un mezzo in deposito.</li>
<li><b>Campi:</b> costo, litri e chilometri del mezzo. Il <b>prezzo al litro</b> si calcola mentre si scrive, con avviso quando esce da ogni scala plausibile (sotto 0,50 € o sopra 4 € al litro): è il modo più rapido per accorgersi di una virgola sbagliata prima di salvare.</li>
<li><b>Senza rete:</b> se il salvataggio non passa, o il form si chiude per sbaglio, quanto scritto resta come <b>bozza su quel telefono</b> e si ritrova in cima alla scheda con «Riprendi».</li>
<li><b>Ultimi tre pieni del mezzo</b> sotto il form, chiunque li abbia fatti, con data, km, litri e nome: serve a non ripetere un pieno appena fatto da un collega. I costi dei colleghi non arrivano al telefono.</li>
</ul>

<h3>20.2 Rifornimento in sede</h3>
<p>Per chi ha la cisterna in azienda il modulo ha la spunta <b>Rifornimento in sede</b>: spariscono costo e distributore, restano chilometri e litri. Il costo lo calcola il gestionale con il prezzo dichiarato nei Dati Azienda (cap. 15), scelto in base all'alimentazione del mezzo. La spunta compare solo dove quel prezzo esiste. Il prezzo aziendale non viene mostrato all'autista; l'amministratore vede costo, imponibile e prezzo al litro. Il costo resta quello del giorno del pieno, anche se il prezzo in sede cambia dopo.</p>

<h3>20.3 Vista di controllo, conti e anomalie <span class="badge">NUOVO</span></h3>
<p><b>Un riquadro per ogni mezzo</b> con consumo, spesa e chilometri; aprendolo si vede il consumo a ogni pieno e l'elenco dei rifornimenti. Filtri per autista e periodo, con i totali: litri, <b>spesa IVA inclusa</b> con l'imponibile scorporato al 22% (l'aliquota dei carburanti per autotrazione), prezzo medio al litro, chilometri percorsi e consumo medio. Con <b>+ Nuovo rifornimento</b> un pieno si registra anche dal computer, scegliendo mezzo, autista, data e ora.</p>
<div class="note"><b>Consumi fuori riga.</b> Quando il consumo di un tratto si discosta di oltre il <b>25%</b> dalla media di quel mezzo, la riga viene evidenziata con la spiegazione nel suggerimento. Il confronto parte da <b>tre tratti</b> in su, perché su due misure «anomalo» non significa niente. Un consumo che sale all'improvviso è spesso un guasto che non si è ancora manifestato.</div>
<p>L'elenco filtrato si scarica per il foglio di calcolo (CSV con punto e virgola e BOM, come l'export dei viaggi), con imponibile, IVA, consumo e marcatura delle anomalie in colonne separate.</p>
<p><b>Chilometraggio.</b> I km del rifornimento aggiornano il contachilometri del mezzo in anagrafica. Il valore non torna indietro: tre strade scrivono quel campo — chiusura di un viaggio, chiusura di un noleggio e rifornimento — e non arrivano in ordine di data.</p>
<p><b>Correzioni.</b> Un autista può correggere o eliminare i rifornimenti registrati da lui per le prime <b>48 ore</b>; dopo, quella riga è un dato su cui qualcuno ha fatto i conti e serve un amministratore. Inserimenti, modifiche ed eliminazioni finiscono nel Registro attività.</p>

<h2 id="s23">21. Feedback dei passeggeri (QR)</h2>
<p>È la prima funzione che riceve dati da <b>chi non ha fatto login</b>: un cartello con un QR code attaccato dentro il mezzo, il passeggero lo inquadra e vota. La schermata <b>Feedback</b> (solo amministratore, sotto Documentazione in menu) raccoglie i voti; la scheda <b>Cartelli QR</b> li produce.</p>

<h3>21.1 La pagina pubblica</h3>
<ul>
<li><b>Obbligatorio il solo voto generale</b> da 1 a 5. Subito sotto compaiono quattro voti facoltativi di dettaglio: pulizia, comfort, guida, cortesia — due sul mezzo e due sul servizio, tenuti distinti perché un voto basso dica <i>quale</i> delle due.</li>
<li><b>Con 1 o 2 stelle il commento si apre da sé</b> e chiede cosa è andato storto; all'invio senza commento c'è una conferma gentile, mai un blocco. Essendo il voto anonimo, il commento è l'unica informazione utilizzabile.</li>
<li><b>Il viaggio non sta nel codice:</b> il server lo deduce dall'ora della scansione, con finestra di <b>2 ore</b> da quando il gruppo lascia il mezzo (vince il servizio in corso, a pari stato il più recente). Se in quella finestra sul mezzo non risulta un servizio, si legge «Nessun viaggio da valutare» e <b>il modulo non compare</b>; il controllo è ripetuto all'invio.</li>
<li><b>Italiano e inglese</b> secondo la lingua del telefono, con link per cambiare e scelta ricordata. Il cartello resta uno solo.</li>
<li><b>Un marcatore tecnico</b> (cookie di 12 ore) mostra «grazie, ci siamo già» a chi riapre lo stesso codice, con il link <i>Non eri tu? Lascia un altro voto</i>, perché due amici possono passarsi un telefono.</li>
<li><b>La raccolta nasce spenta</b> e si spegne con un interruttore: a porta chiusa la pagina risponde «codice non in uso» e non tocca la banca dati. I voti già raccolti restano.</li>
</ul>

<h3>21.2 I cartelli</h3>
<p>In <b>Feedback &rarr; Cartelli QR</b> si spuntano i mezzi — o tutta la flotta — e si preme <b>Crea i cartelli</b>: esce un documento <b>A4, una pagina per mezzo</b>, dalla stessa strada dell'ordine di servizio, da stampare o salvare in PDF. Il pulsante per il mezzo singolo resta sulla riga e nel menu ⋯ dell'elenco Veicoli, per l'autobus nuovo.</p>
<p><b>Sospendere un solo mezzo.</b> Sulla riga di ogni mezzo c'è un interruttore che ferma la raccolta solo per quello: il bus in officina, quello venduto, quello col cartello staccato. L'interruttore generale resta e comanda su tutto. Il cartello resta valido: riaccendendo, la raccolta riprende.</p>
<p>Il cartello porta nome e logo dell'azienda, cinque stelle, la domanda grande, il QR (88 mm, correzione d'errore H perché dentro un bus il cartello si sporca e si graffia) e tre riquadri che smontano i motivi per cui di solito una recensione non la si lascia: <i>20 secondi · anonimo · niente app</i>.</p>
<p>L'elenco è anche una <b>diagnosi</b>: per ogni mezzo dice se il cartello esiste, quanti feedback ha portato, la media e la data dell'ultimo. «Creato, nessuna scansione» dopo settimane significa quasi sempre che il cartello non è mai stato attaccato o si è staccato. Il codice di un mezzo si può <b>rigenerare</b> con conferma esplicita: i cartelli già stampati di quel mezzo smettono di funzionare, i feedback ricevuti restano.</p>

<h3>21.3 La schermata dei voti</h3>
<p>Elenco <b>diviso per anni</b>, con media, numero di feedback, quota di voti 4–5 e distribuzione 1–5 ricalcolate sull'anno scelto; filtri per mezzo, voto, stato e intervallo di date; azioni per riga <i>Letto</i>, <i>Nascondi</i>, <i>Spam</i>, più «Segna tutto come letto» sull'anno in corso. La colonna <b>Servizio</b> porta numero del viaggio, autista e cliente, e il numero apre la scheda del servizio sopra l'elenco.</p>
<div class="note"><b>Un voto da 1 o 2 stelle accoda subito una notifica</b> a tutti gli amministratori attivi, con voto, mezzo e prime righe del commento, consegnata anche via push. Il feedback è anonimo: non c'è nessuno da richiamare, si può solo agire sul mezzo o sul servizio, e bisogna saperlo in giornata.</div>

<h3>21.4 Privacy e abusi</h3>
<p><b>Nessun dato personale, per scelta:</b> niente nome, telefono o email, e l'indirizzo IP <b>non viene salvato</b> sulla riga del voto — il suo hash vive solo nella tabella dei conteggi, serve a contare e non a identificare. Una casella facoltativa raccoglie il consenso alla pubblicazione del commento; quel consenso vale per chi lo dà e <b>non copre il nome di altre persone</b>, quindi un commento che nomina un autista non va pubblicato nemmeno se è un elogio.</p>
<p><b>Contro gli abusi,</b> nell'ordine in cui scattano: token casuale di 22 caratteri non derivabile dall'identificativo del mezzo; campo-trappola invisibile; tempo minimo di compilazione; e tre tetti distinti — <b>200 voti al giorno per mezzo</b> (il freno vero, tarato su una giornata piena di un granturismo), <b>60 all'ora per indirizzo IP</b> (guardia anti-alluvione larga quanto un pullman, perché col WiFi di bordo i passeggeri escono tutti dallo stesso IP) e <b>3 all'ora per coppia IP+mezzo</b>, che ferma il buontempone senza toccare i passeggeri veri. Un tetto superato finisce nel Registro attività.</p>
<p>La pagina pubblica è un <b>file a sé</b>: apre una connessione propria, non avvia la sessione dell'applicazione e non legge il cookie di accesso. Dietro la porta aperta ci sono poche centinaia di righe, non l'intero gestionale.</p>

<h2 id="s24">22. Dashboard e Bilancio</h2>
<p>Il Bilancio è un'aggiunta ai pacchetti Viaggi e Noleggi (cap. 24). Dice <b>quanto resta davvero</b> da ogni servizio, e quanto chiedere mentre si fa il prezzo. È una stima per servizio, non la contabilità dell'azienda. Lo vedono gli amministratori e chi ha il permesso «Può vedere il bilancio dei viaggi»; gli autisti non ricevono nessun costo.</p>

<h3>22.1 La Dashboard <span class="badge">NUOVO</span></h3>
<p>In cima, la giornata: servizi in strada, mezzi fuori, importo da fatturare, pagamenti scaduti e scadenze vicine. Sotto, il bilancio del mese o dell'anno, per i viaggi, per i noleggi o per tutti insieme: dal ricavo si scende, voce per voce, fino a quello che resta.</p>
<ul>
<li><b>Mese per mese</b> un grafico mette a confronto i costi e quello che resta.</li>
<li><b>L'elenco</b> si legge servizio per servizio, per cliente o per mezzo. Si ordina e si cerca per numero, luogo, cliente, mezzo, targa o autista.</li>
<li><b>Che cosa entra nel conto:</b> solo i servizi finiti, fatturati e con tutti i dati, nel mese in cui finiscono. Gli altri stanno in «Fuori dal conto», con scritto che cosa manca.</li>
</ul>

<h3>22.2 Il bilancio di un servizio <span class="badge">NUOVO</span></h3>
<p>Per ogni viaggio e noleggio gasolio, autisti, costo del mezzo, spese e gestione dell'azienda arrivano <b>già compilati</b> e si possono correggere tutti. Accanto a ogni importo c'è scritto se è con o senza IVA; i conti sono sempre senza. Alla chiusura del servizio i costi si fermano a quel giorno: un aumento del gasolio non cambia i viaggi già conclusi.</p>

<h3>22.3 La prova di bilancio <span class="badge">NUOVO</span></h3>
<p>È il quarto passaggio di preventivi, viaggi e noleggi. Dice quanto resta con il prezzo scritto, <b>sotto quale prezzo ci si rimette</b> e <b>quanto chiedere</b> per avere il margine voluto. Resta interna: non compare in nessun documento per il cliente. A servizio finito il previsto si legge accanto al vero.</p>

<h3>22.4 Costo al km e valori di partenza <span class="badge">NUOVO</span></h3>
<p>Il costo al km di ogni mezzo si scrive a mano o si ricava dalla calcolatrice nella sua scheda. Dopo un anno di dati il gestionale consiglia di correggerlo, se si allontana da quello vero. I <b>Valori di partenza</b> della Dashboard raccolgono ciò che vale per tutti finché non c'è un dato più preciso: prezzo del gasolio, costo orario di chi guida, percentuale per la gestione dell'azienda e margine che si vuole tenere.</p>

<h2 id="s20">23. Moduli stampabili</h2>
<p><b>Ordine di Servizio</b> (viaggi) con i dati presenti e le righe da compilare a mano; le voci mancanti mostrano "da compilare". Il programma del servizio riporta partenza, tappe — con l'orario di arrivo e quello di ripartenza —, rientro e, se indicato, rientro in sede. <b>Contratto di locazione</b> (noleggi) con anagrafica cliente, dati del veicolo, tabella degli utilizzatori e dati patente, livello di carburante, km previsti, servizi aggiuntivi, totale, cauzione e condizioni generali personalizzabili. La tabella degli utilizzatori riporta i dati completi delle persone autorizzate: nascita, residenza, codice fiscale, patente con le sue date e telefono.</p>

<h2 id="s25">24. Pacchetti e prova gratuita</h2>
<p>Una base uguale per tutti (calendario, preventivi, fatture, clienti, veicoli, scadenze, utenti e registro attività) e i pacchetti scelti dall'azienda.</p>
<ul>
<li><b>Viaggi:</b> viaggi con autista, assegnazione degli autisti, ordine di servizio, app per gli autisti.</li>
<li><b>Noleggi:</b> noleggi senza conducente, utilizzatori, cauzione, contratto di locazione.</li>
<li><b>Bilancio:</b> Dashboard, conti di ogni servizio, prova di bilancio, calcolatrice del costo al km (cap. 22).</li>
<li><b>Feedback:</b> voti dei passeggeri e cartelli QR (cap. 21). Richiede Viaggi.</li>
</ul>
<p>Le funzioni che non fanno parte del pacchetto non intralciano: spariscono, oppure restano in grigio nel menu dell'amministratore e spiegano a che cosa servono. I dati già inseriti restano sempre.</p>

<h3>24.1 «Il tuo pacchetto» e la prova di 14 giorni <span class="badge">NUOVO</span></h3>
<p>Nella pagina <b>«Il tuo pacchetto»</b>, riservata agli amministratori, si legge che cosa comprende il proprio pacchetto e che cosa si può aggiungere. Si apre cliccando il proprio nome, in basso a sinistra. Nelle demo sta nel menu a sinistra, con il prezzo al mese.</p>
<ul>
<li><b>Prova gratuita di 14 giorni</b> per ogni funzione che manca, utenti in più compresi. L'amministratore la attiva da solo e parte subito.</li>
<li><b>Una volta sola per voce.</b> Lo dice prima di attivarla. Per averne un'altra si scrive una mail.</li>
<li><b>Durante la prova</b> una riga in cima alla schermata dice quando finisce e che cosa succede dopo. Un avviso arriva 3 giorni prima e l'ultimo giorno.</li>
<li><b>Ogni scelta</b> resta scritta nel Registro attività.</li>
</ul>

<h2 id="s21">25. Solidità e controlli</h2>
<p>L'applicazione include protezioni pensate per il lavoro condiviso: congelamento dei documenti contabili, rilevamento delle modifiche simultanee, controllo formale di P.IVA/CF, unione clienti tracciata e irreversibile, registro attività immutabile. Gli accessi sono protetti da ruoli e permessi granulari, autenticazione a due fattori e sessioni irrobustite.</p>

<h3>25.1 Irrobustimenti delle versioni 1.15 e 1.16</h3>
<ul>
<li><b>Cambio password, sessioni chiuse ovunque.</b> Cambiando la propria password, le altre sessioni ancora aperte di quell'utente vengono terminate — il computer di casa, il telefono lasciato in ufficio. Resta attiva solo quella da cui si è fatto il cambio.</li>
<li><b>Freno ai tentativi ripetuti anche per rete di provenienza.</b> Al blocco per nome utente si affianca un limite per indirizzo di rete: una raffica di tentativi distribuita su molti nomi utente diversi viene fermata ugualmente. Vale anche per l'accesso con impronta.</li>
<li><b>Segreto del 2FA cifrato a riposo.</b> Il codice che genera le cifre temporanee può essere conservato cifrato nella banca dati, con una chiave tenuta fuori da essa: chi leggesse il database non otterrebbe un secondo fattore utilizzabile.</li>
<li><b>Export CSV a prova di formula.</b> Le celle che iniziano con i simboli usati dai fogli di calcolo per le formule vengono neutralizzate prima dell'esportazione: aprendo il file, il contenuto resta testo e non viene eseguito.</li>
<li><b>Nessuna libreria caricata da terzi.</b> Il codice che disegna il QR per il 2FA è servito dal server dell'applicazione e non più da una rete di distribuzione esterna: una libreria altrui compromessa non può entrare nelle pagine del gestionale.</li>
<li><b>Accesso senza segreti riutilizzabili sul server.</b> Con l'impronta o il Face ID (par. 16.1) la chiave privata non lascia il dispositivo e sul server non resta nulla che, se letto, consenta di entrare.</li>
</ul>
"""
