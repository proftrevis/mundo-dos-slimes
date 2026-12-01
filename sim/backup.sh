#!/usr/bin/env bash
# Cópia de segurança diária do mundo no ramo "backups" (guarda os últimos 30 dias).
# Uso: sim/backup.sh caminho/do/world.json   (precisa de GH_TOKEN e GITHUB_REPOSITORY)
set -euo pipefail
WORLD=$(realpath "$1")
DAY=$(TZ=America/Sao_Paulo date +%F)
HOUR=$(TZ=America/Sao_Paulo date +%-H)
if [ "${FORCE:-0}" != "1" ] && [ "$HOUR" -lt 5 ]; then echo "Ainda não são 5h em Brasília."; exit 0; fi
if [ -z "${REMOTE:-}" ] && gh api "repos/$GITHUB_REPOSITORY/contents/backups/$DAY.json?ref=backups" --silent 2>/dev/null; then echo "Cópia de $DAY já existe."; exit 0; fi
node -e "JSON.parse(require('fs').readFileSync('$WORLD','utf8'))" || { echo "world.json inválido, cópia não feita."; exit 1; }
TMP=$(mktemp -d); cd "$TMP"
git init -q
git remote add origin "${REMOTE:-https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git}"
if git fetch -q --depth 1 origin backups; then git checkout -q FETCH_HEAD; fi
git checkout -q --orphan novo
mkdir -p backups
cp "$WORLD" "backups/$DAY.json"
ls backups/*.json | sort | head -n -30 | xargs -r rm -f
cat > README.md <<'TXT'
# Cópias de segurança do Mundo dos Slimes

Todo dia às 5h (Brasília) a automação guarda aqui uma cópia do mundo, e mantém os últimos 30 dias.

Para restaurar um dia: copie o arquivo `backups/AAAA-MM-DD.json` desejado para o ramo `dados`
com o nome `world.json` (ou peça ao Claude para fazer isso).
TXT
git add -A
git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit -q -m "Cópias de segurança do mundo (últimos 30 dias)"
git push -q -f origin HEAD:backups
echo "Cópia de $DAY salva. Total: $(ls backups | wc -l) dias."
