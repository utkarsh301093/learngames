"""python3 install.py <game>
Puts a game's checked recordings into the game. The first time, it also teaches the game's page to follow the new voice's timing
and stops its make-narration.mjs from recording with the Mac's voice. Then rebuilds learn-<game>.html."""
import json,re,shutil,subprocess,sys
from pathlib import Path
H=Path(__file__).resolve().parent
def once(s,a,b):
    if s.count(a)!=1: raise SystemExit(f'expected once, found {s.count(a)}: {a[:80]}')
    return s.replace(a,b)
def page(s):
    s=once(s,"const clipUrl=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;const id=h.toString(36);return window.CLIPS?.[id]||`audio/${id}.mp3`};","const clipId=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(36)};\nconst clipUrl=s=>window.CLIPS?.[clipId(s)]||`audio/${clipId(s)}.mp3`;")
    if 'act(tl,part);if(text)' in s: s=once(s,'act(tl,part);if(text)','act((tl||[]).map(([t,...f])=>[newTime(text,t),...f]),part);if(text)') # Taco Cat writes this differently
    else: s=once(s,'act(tl.map(([t,f])=>[t/(S.fast?1.2:1),f]),part)','act(tl.map(([t,f])=>[newTime(text,t)/(S.fast?1.2:1),f]),part)')
    s=once(s,'function tell(','''// audio/pace.js pairs word times in the old voice, which the timelines were written to, with the current one. Lines not in it keep their written times
function newTime(text,t){const p=text&&window.PACE?.[clipId(text)];if(!p)return t;
 for(let i=1;i<p.length;i++)if(t<=p[i][0]){const [a,b]=p[i-1],[c,d]=p[i];return b+(t-a)*(d-b)/(c-a)}
 const [a,b]=p[p.length-1];return b+t-a}
function tell(''')
    return once(s,'<script>\n/* What','<script src="audio/pace.js"></script>\n<script>\n/* What')
def script(s,g):
    if 'todo.pop' not in s: return s
    i=s.index('const html=') if 'const html=' in s else s.index('html=readFileSync');i=s.index('\n',i)
    head=f"""// Checks that every narrated line in index.html has a clip in audio/, and builds learn-{g}.html.
//   node make-narration.mjs
// The voice is Gemini 3.8 Flash TTS, Erinome. ../voice/README.md says how to record new or changed lines.
import {{readFileSync,writeFileSync,existsSync,rmSync,readdirSync}} from 'node:fs';
const html=readFileSync('index.html','utf8');"""
    s=head+s[i:]
    s=re.sub(r"mkdirSync\('audio',.*?\);\n",'',s)
    a=s.index('const todo=');b=s.index('for(const f of readdirSync')
    s=s[:a]+"const missing=Object.keys(map).filter(k=>!existsSync(`audio/${k}.mp3`));\n"+s[b:]
    s=once(s,'Object.keys(map).map(k=>[k,','Object.keys(map).filter(k=>!missing.includes(k)).map(k=>[k,')
    s,n=re.subn(r"html\.replace\('<script>\\n/\* What',\s*\(\)=>`<script>window\.CLIPS=\$\{JSON\.stringify\(clips\)\}</script>\\n<script>\\n/\* What`\)","""html.replace('<script src="audio/pace.js"></script>',()=>`<script>window.CLIPS=${JSON.stringify(clips)};${readFileSync('audio/pace.js','utf8')}</script>`)""".replace('\\','\\\\'),s)
    if n!=1: raise SystemExit('could not find where the clips are embedded')
    return s.rstrip()+"\nif(missing.length)console.log('Not recorded yet, so these use the device\\'s voice:\\n'+missing.map(k=>`  ${k}  ${map[k]}`).join('\\n'));\n"
def install(g,R=H.parent,rep=None):
    G=R/g;p=G/'index.html';m=G/'make-narration.mjs';s=p.read_text()
    new=s if 'function newTime(' in s else page(s);js=script(m.read_text(),g) # both worked out before anything is written
    if rep is None:
        rep=json.load(open(H/g/'report.json'))
        for k in rep: shutil.copy(H/g/f'audio/{k}.mp3',G/f'audio/{k}.mp3')
    (G/'audio/pace.js').write_text('window.PACE='+json.dumps({k:r['pts'] for k,r in rep.items()},separators=(',',':')))
    p.write_text(new);m.write_text(js)
    print(g,subprocess.run(['node','make-narration.mjs'],cwd=G,capture_output=True,text=True))
if __name__=='__main__': install(sys.argv[1])
