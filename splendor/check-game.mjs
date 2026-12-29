// Plays every lesson in index.html without a browser, for 2, 3 and 4 players and all three modes.
// Stops on an illegal move, a missing gem, a gap in the market, or modes that leave the table in different states.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),cut=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b));
const errs=[];console.error=(...x)=>errs.push(x.join(' '));
const T=new Function(cut('const SAY=','/* end of narration */')+cut('/* ================= the demo game','/* end of game */')+cut('/* ================= lessons','/* end of lessons */')+';return{S,SAY,TEXT,AUDIO,V,fresh,chips,cards,nobles,gemsOf,score,G:()=>G}')();
const {S,chips,cards,nobles,gemsOf}=T,play=tl=>[...tl||[]].sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
const bad=m=>{process.stdout.write(m+'\n');process.exit(1)};
const count=(l,f)=>{const o={};l.forEach(x=>{const k=f(x);o[k]=(o[k]||0)+1});return Object.keys(o).sort().map(k=>k+o[k]).join(' ')};
for(const n of [2,3,4]){S.n=n;const end={};
 for(const mode of ['play','auto','text']){S.mode=mode==='text'?'text':'audio';S.hands=mode==='play';T.fresh();const F=mode==='text'?T.TEXT():T.AUDIO();
  F.forEach((b,i)=>{const at=`${n} players, ${mode}, step ${i+1} (${b.t})`;play(b.a||b.on);
   if(b.pick||b.ok){const g=T.G();if(b.ok?.[0]==='sG'&&chips.filter(t=>t.k==='G'&&t.at.z==='sup').length<4)bad(at+': fewer than four green')}
   play(b.tl);if(errs.length)bad(at+': '+errs.join('; '));
   if(b.s&&!T.SAY(n)[b.s]||b.r&&!T.SAY(n)[b.r])bad(at+': no narration');
   if(b.c>1){const q=n===4?7:n+2;for(const k of 'WUGRKY'){const c=chips.filter(t=>t.k===k&&t.at.z!=='box').length;if(c!==(k==='Y'?5:q))bad(at+': wrong number of '+k)}
    if(b.t!=='buy')for(const l of [1,2,3]){const s=new Set(cards.filter(c=>c.lv===l&&c.at.z==='mkt').map(c=>c.at.i));if(s.size!==4)bad(`${at}: ${s.size} cards in row ${l}`)}
    if(b.t!=='pick')for(let p=0;p<n;p++)if(gemsOf(p).length>10&&b.t!=='pick')bad(at+': over ten gems')}
   (end[b.t]||={})[mode]=[count(chips,t=>t.k+t.at.z+(t.at.p??'')),cards.map(c=>c.id+c.at.z+(c.at.z==='mkt'?c.at.i:'')).join(),nobles.map(x=>x.at.z).join(),T.score(0),T.G().pts.join()].join('|')})
  if(T.score(0)!==16)bad('final score '+T.score(0))}
 for(const [t,e] of Object.entries(end))if(!(e.play&&e.play===e.auto&&e.auto===e.text))bad(`${n} players: the modes differ after "${t}"\n`+Object.entries(e).map(x=>x.join(': ')).join('\n'))}
console.log('The demo game is legal, and all three modes match, for 2, 3 and 4 players.');
