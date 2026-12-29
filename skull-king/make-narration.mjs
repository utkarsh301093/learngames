// Checks which narrated lines in index.html have clips in audio/, removes unused clips,
// writes audio/lines.json, and builds learn-skull-king.html.
// Does NOT record audio. Voice clips are recorded in Google AI Studio (Erinome) and installed via ../voice/install.py.
//   node make-narration.mjs
import {readFileSync,writeFileSync,existsSync,rmSync,readdirSync,mkdirSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
const block=html.slice(html.indexOf('const SAY='),html.indexOf('/* end of narration */'));
const SAY=new Function(`${block};return SAY`)();
const lines=new Set([2,3,4,5,6,7,8].flatMap(n=>Object.values(SAY(n))).filter(Boolean));
const id=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(36)};
const map=Object.fromEntries([...lines].map(s=>[id(s),s]));
mkdirSync('audio',{recursive:true});
const missing=Object.keys(map).filter(k=>!existsSync(`audio/${k}.mp3`));
for(const f of readdirSync('audio'))if(f.endsWith('.mp3')&&!map[f.slice(0,-4)])rmSync(`audio/${f}`);
writeFileSync('audio/lines.json',JSON.stringify(map,null,1));
const clips=Object.fromEntries(Object.keys(map).filter(k=>!missing.includes(k)).map(k=>[k,'data:audio/mpeg;base64,'+readFileSync(`audio/${k}.mp3`,'base64')]));
const paceTag='<script src="audio/pace.js"></script>';
const paceJs=existsSync('audio/pace.js')?readFileSync('audio/pace.js','utf8'):'';
const out=html.includes(paceTag)
 ?html.replace(paceTag,()=>`<script>window.CLIPS=${JSON.stringify(clips)};${paceJs}</script>`)
 :html.replace('<script>\n/* What',()=>`<script>window.CLIPS=${JSON.stringify(clips)};${paceJs}</script>\n<script>\n/* What`);
writeFileSync('learn-skull-king.html',out);
console.log(`${lines.size-missing.length} of ${lines.size} lines have clips`);
if(missing.length)console.log('Not recorded yet, so these use the device\'s voice:\n'+missing.map(k=>`  ${k}  ${map[k]}`).join('\n'));
