#!/bin/bash
# One-time setup in a fresh session (about 1 minute). Run from the repo root.
set -e
cd engine && [ -d node_modules/@fontsource/baloo-2 ] || npm install --silent --no-audit --no-fund >/dev/null; cd ..
python3 -c "import soundfile" 2>/dev/null || pip install -q --break-system-packages soundfile
python3 -c "import playwright, numpy, scipy" && [ -x /usr/bin/google-chrome ] && echo "setup ok"
