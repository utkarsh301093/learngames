#!/bin/bash
# ./recheck.sh <game>/<line> ...   Listens to doubtful lines again at three other speeds. A word that is wrong at every speed probably sounds wrong.
cd "$(dirname "$0")"; T=$(mktemp -d)
for k in "$@"; do echo "== $k"; for v in 0.8 0.9 1.1; do ffmpeg -nostdin -loglevel error -y -i "${k%/*}/audio/${k#*/}.mp3" -af atempo=$v "$T/t.wav"; ./words "$T/t.wav" | cut -f3 | tr '\n' ' '; echo; done; done; rm -rf "$T"
