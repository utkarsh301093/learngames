#!/bin/bash
# ./save.sh <game> <part> [n]   Takes the newest (or nth newest) AI Studio download as that part, unless an earlier part already has it, then splits and checks the game.
cd "$(dirname "$0")"; f=$(ls -t ~/Downloads/Generated\ Audio*.wav | sed -n "${3:-1}p")
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); [ "${d%.*}" -lt 20 ] && { echo "NOT SAVED: only $d s long, record it again"; exit 1; }
for r in */raw/*.wav; do cmp -s "$f" "$r" && { echo "NOT SAVED: newest download is already $r"; exit 1; }; done
mkdir -p "$1/raw"; cp "$f" "$1/raw/$2.wav"; echo "saved $1 $2 from $(basename "$f")"; python3 split.py "$1" | grep "^$2 \|^part $2 \|lines;"
