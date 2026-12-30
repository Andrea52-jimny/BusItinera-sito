#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# BusItinera — cambia la coppia di chiavi delle notifiche (VAPID).
#
#   bash worker/nuova-chiave.sh
#
# La chiave privata nasce qui, va dritta nei secret di Cloudflare e non viene
# né mostrata né scritta su disco. La pubblica finisce in wrangler.toml e in
# ../public/bus-notify.js: dopo, fai commit e push del sito.
# Chi aveva già attivato le notifiche si riallaccia da solo alla prima visita.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail
cd "$(dirname "$0")"

WR="npx --yes wrangler"
$WR whoami >/dev/null 2>&1 || $WR login

COPPIA="$(node -e '
  const { privateKey } = require("crypto").generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const k = privateKey.export({ format: "jwk" }), b = (s) => Buffer.from(s, "base64url");
  console.log(Buffer.concat([Buffer.from([4]), b(k.x), b(k.y)]).toString("base64url") + " " + k.d);
')"
PUBBLICA="${COPPIA%% *}"
[ "${#PUBBLICA}" -eq 87 ] || { echo "Chiave non generata: non ho cambiato niente."; exit 1; }

printf '%s' "${COPPIA##* }" | $WR secret put VAPID_PRIVATE
sed -i.bak -E "s/^(VAPID_PUBLIC *= *\")[^\"]*/\1$PUBBLICA/" wrangler.toml && rm -f wrangler.toml.bak
sed -i.bak -E "s/(var VAPID_PUBLIC = ')[^']*/\1$PUBBLICA/" ../public/bus-notify.js && rm -f ../public/bus-notify.js.bak
$WR deploy

echo ""
echo "✅ Chiave cambiata. Adesso fai commit e push del sito: finché non è online,"
echo "   chi attiva le notifiche userebbe ancora la chiave pubblica di prima."
