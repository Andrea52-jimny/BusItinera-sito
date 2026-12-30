# Pagine dei pacchetti

`genera.py` scrive in `public/` le pagine Funzionalità, Prezzi e Richiesta, e tiene uguale il
menu in tutte le altre. Serve solo Python 3, senza installare niente.

```bash
python3 pagine-src/genera.py
```

## Mostrare i prezzi

Adesso il sito dice «Listino in arrivo» e non contiene nessuna cifra. Quando il listino è pronto:

```bash
python3 pagine-src/genera.py --prezzi ../BusItinera-DeployConsol/test/prezzario.json
```

Le cifre arrivano dal prezzario della console, quindi non c'è un secondo listino da tenere
aggiornato. Per nasconderle di nuovo si rilancia senza `--prezzi`. Poi commit e push.

Se nella console cambia un prezzo, prima si aggiorna `test/prezzario.json` (vedi il README dei test
della console), poi si rilancia questo comando.

## Che cosa cambia insieme

Gli id di pacchetti, aggiunte e risposte sono gli stessi in `public/pacchetti.js`, `worker/worker.js`
e nella console (`www/api/lib/pacchetti.php`).
