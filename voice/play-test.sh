#!/bin/bash
# ./play-test.sh <game> [<game>]   Plays Auto and Play along to the end in a hidden Chrome and reports errors. Two games at a time at most: more is too slow to finish. Takes about 10 minutes, and keeps the screen on, because lessons pause when it switches off.
cd "$(dirname "$0")/.."; T=$(mktemp -d); P=()
cat > "$T/bot.html" <<'B'
<script>{const T0=performance.now(),P=HTMLMediaElement.prototype.play;let n=0;HTMLMediaElement.prototype.play=function(){n++;return P.call(this)};speechSynthesis.speak=u=>console.log('BOT device voice: '+u.text);addEventListener('error',e=>console.log('BOT error: '+e.message));
const mode=location.hash.slice(1);document.querySelector(`[data-start=${mode}]`).click();
let was='',q=0;const t=setInterval(()=>{const c=document.querySelector('#cap')?.textContent||document.body.className;q=c===was?q+1:0;was=c;if(q===45)console.log('BOT stuck at: '+c.slice(0,80)+' | buttons: '+[...document.querySelectorAll('#ctl button,#ctl .todo,dialog[open]')].map(x=>x.className+':'+(x.ariaLabel||x.textContent.slice(0,30))).join(', '));if(document.querySelector('#guide').open){console.log(`BOT ${mode} finished: ${n} clips, ${Math.round((performance.now()-T0)/1000)}s, ${Object.keys(window.PACE||{}).length} lines timed`);clearInterval(t);return}
document.querySelector('#ctl .go')?.click();if(mode==='play'&&document.querySelector('#ctl .todo'))document.querySelector('#ctl [data-next]')?.click();if(mode==='play'&&q>20)document.querySelector('#ctl [aria-label="Skip this"]')?.click()},1000)}</script>
B
for g in "$@"; do cat "$g/learn-$g.html" "$T/bot.html" > "$T/$g.html"; for m in auto play; do
"${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}" --headless=new --mute-audio --autoplay-policy=no-user-gesture-required --window-size=390,844 --user-data-dir="$T/$g-$m" --remote-debugging-port=0 --enable-logging=stderr "file://$T/$g.html#$m" 2>"$T/$g-$m.log" & P+=($!); done; done
caffeinate -d sleep "${SECS:-560}"; kill "${P[@]}"; wait 2>/dev/null
for g in "$@"; do for m in auto play; do echo "$g: $(grep -o 'BOT [^"]*' "$T/$g-$m.log" | sed 's/^BOT //' | tr '\n' ';' | sed 's/^$/DID NOT FINISH/')"; grep -q finished "$T/$g-$m.log" || echo "   $g $m DID NOT FINISH"; done; done; rm -rf "$T"
