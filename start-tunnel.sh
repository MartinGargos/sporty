#!/bin/bash
# Spustí cloudflared tunnel a zobrazí URL

echo "Spouštím cloudflared tunnel pro backend..."
cloudflared tunnel --url http://localhost:3000 2>&1 | while IFS= read -r line; do
    echo "$line"
    if echo "$line" | grep -qE "https://[a-z0-9-]+\.trycloudflare\.com"; then
        URL=$(echo "$line" | grep -oE "https://[a-z0-9-]+\.trycloudflare\.com" | head -1)
        echo ""
        echo "=========================================="
        echo "BACKEND TUNNEL URL: $URL"
        echo "=========================================="
        echo ""
        echo "Zkopíruj tento URL a pošli mi ho, nebo ho vlož do:"
        echo "src/services/api.config.ts na řádek 7 (NGROK_URL)"
        break
    fi
done

