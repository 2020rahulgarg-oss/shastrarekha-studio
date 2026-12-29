#!/bin/bash
# One-time setup for story reels in a fresh session. Run from the repo root.
set -e
(cd story && [ -d node_modules/@fontsource/baloo-2 ] || (cd story && npm install --silent --no-audit --no-fund >/dev/null))
python3 -c "import soundfile" 2>/dev/null || pip install -q --break-system-packages soundfile
mkdir -p story/build story/vo post
python3 - <<'P'
import playwright,numpy,scipy,soundfile,glob,os
assert os.path.exists('/usr/bin/google-chrome') or glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome'),'no Chromium found'
P
echo "story setup ok"
