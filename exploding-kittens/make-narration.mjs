// Checks that every narrated line in index.html has a clip in audio/, and builds learn-exploding-kittens.html.
//   node make-narration.mjs
// The voice is Gemini 3.8 Flash TTS, Erinome. ../voice/README.md says how to record new or changed lines.
import {readFileSync,writeFileSync,existsSync,rmSync,readdirSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
const block=html.slice(html.indexOf('const SAY='),html.indexOf('/* end of narration */'));
const SAY=new Function(`${block};return SAY`)();
const lines=new Set([...[2,3,4,5].flatMap(n=>Object.values(SAY(n))),...[2,3,4,5,6,7,8,9,10].flatMap(n=>Object.values(SAY(n,true)))].filter(Boolean)); // both editions
const id=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(36)};
const map=Object.fromEntries([...lines].map(s=>[id(s),s]));
const missing=Object.keys(map).filter(k=>!existsSync(`audio/${k}.mp3`));
for(const f of readdirSync('audio'))if(f.endsWith('.mp3')&&!map[f.slice(0,-4)])rmSync(`audio/${f}`); // lines no longer used
writeFileSync('audio/lines.json',JSON.stringify(map,null,1));
// one file with the voice inside, for sending to someone or opening offline
const clips=Object.fromEntries(Object.keys(map).filter(k=>!missing.includes(k)).map(k=>[k,'data:audio/mpeg;base64,'+readFileSync(`audio/${k}.mp3`,'base64')]));
writeFileSync('learn-exploding-kittens.html',html.replace('<script src="audio/pace.js"></script>',()=>`<script>window.CLIPS=${JSON.stringify(clips)};${readFileSync('audio/pace.js','utf8')}</script>`));
console.log(`${lines.size-missing.length} of ${lines.size} lines have clips`);
if(missing.length)console.log('Not recorded yet, so these use the device\'s voice:\n'+missing.map(k=>`  ${k}  ${map[k]}`).join('\n'));
