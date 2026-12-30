#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# BusItinera — pubblica il Worker (notifiche e richieste dal sito).
#
#   bash worker/deploy-worker.sh                 pubblica worker.js com'è adesso
#   bash worker/deploy-worker.sh --prima-volta   crea anche KV, password e chiavi
#
# La prima forma non tocca i secret: la console continua a leggere le richieste
# con il SEND_SECRET che ha già.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")"

WR="npx --yes wrangler"

echo "▶ Verifica login Cloudflare…"
if ! $WR whoami >/dev/null 2>&1; then
  echo "   Non risulti collegato: apro il login (si aprirà il browser)."
  $WR login
fi

if [ "${1:-}" != "--prima-volta" ]; then
  $WR deploy
  echo ""
  echo "✅ Worker pubblicato. I secret sono rimasti quelli di prima."
  exit 0
fi

echo "▶ 1/3  Creo il KV namespace 'SUBS' (se non esiste già)…"
KV_OUT="$($WR kv namespace create SUBS 2>&1 || true)"
echo "$KV_OUT"
KV_ID="$(printf '%s\n' "$KV_OUT" | grep -oE 'id"? *[=:] *"?[a-f0-9]{32}"?' | grep -oE '[a-f0-9]{32}' | head -1 || true)"
if [ -z "${KV_ID:-}" ]; then
  echo "   ⚠ Non sono riuscito a leggere l'id del KV: lo trovi con  $WR kv namespace list"
  read -rp "     Incolla qui l'id del KV (32 caratteri) e premi Invio: " KV_ID
fi
sed -i.bak -E "s/^(id *= *\").*(\")/\1$KV_ID\2/" wrangler.toml && rm -f wrangler.toml.bak

echo "▶ 2/3  Genero e imposto SEND_SECRET (la password con cui la console parla al Worker)…"
SEND_SECRET="$(openssl rand -base64 24 | tr -d '\n' | tr '+/' '-_')"
printf '%s' "$SEND_SECRET" | $WR secret put SEND_SECRET
echo ""
echo "   Mettilo nelle Impostazioni della console, poi non serve più:"
echo "   $SEND_SECRET"
echo ""

echo "▶ 3/3  Chiavi delle notifiche e pubblicazione…"
bash ./nuova-chiave.sh

echo ""
echo "✅ Fatto. L'URL del Worker va in ../public/bus-notify.js (WORKER_BASE), in"
echo "   ../public/pacchetti.js (WORKER) e nelle Impostazioni della console."
