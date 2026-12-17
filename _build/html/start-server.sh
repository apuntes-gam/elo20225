#!/bin/bash

cd "$(dirname "$0")"

echo "Starting YM2149 Web Player server: http://localhost:8001 ..."
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python3 -m http.server 8001 --bind 0.0.0.0
