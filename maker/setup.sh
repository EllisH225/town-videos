#!/bin/bash
# Rebuilds the video maker at /home/claude/ten in a fresh workspace.
set -e
SRC=$(cd "$(dirname "$0")" && pwd); W=/home/claude/ten; T=/home/claude/tts
mkdir -p $W/{st,seg,out,run} $T; cp -r $SRC/* $W/
python3 -c "import kokoro_onnx,sherpa_onnx,scipy,playwright" 2>/dev/null || pip install -q --break-system-packages kokoro-onnx sherpa-onnx scipy numpy playwright
cd $W; [ -d node_modules/three ] || npm i --no-save --silent three@0.160.0
python3 - <<'P' || python3 -m playwright install chromium
from playwright.sync_api import sync_playwright
with sync_playwright() as p: p.chromium.launch().close()
P
cd $T; K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f kokoro-v1.0.onnx ] || curl -fsSL -o kokoro-v1.0.onnx $K/kokoro-v1.0.onnx
[ -f voices-v1.0.bin ] || curl -fsSL -o voices-v1.0.bin $K/voices-v1.0.bin
D=sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8
[ -d $D ] || { curl -fsSL -o pk.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$D.tar.bz2 && tar xjf pk.tar.bz2 && rm pk.tar.bz2; }
which montage >/dev/null || (apt-get install -y -q imagemagick >/dev/null 2>&1 || true)
cd $W && bash build.sh && echo READY
