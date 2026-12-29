// Checks the example game's final board. Reads the data from index.html.   node check-game.mjs
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),src=h.slice(h.indexOf('/* board data */'),h.indexOf('/* end of board data */'));
const {ROUTES,CITY,FINAL,LASTCLAIM,TIX,PTS}=new Function(src+';return {ROUTES,CITY,FINAL,LASTCLAIM,TIX,PTS}')();
const N=['You','Sam','Mia','Leo','Zoe'];
const R=Object.fromEntries(ROUTES.map(r=>[r.id,r]));
console.log('connections',new Set(ROUTES.map(r=>r.a+r.b)).size,'routes',ROUTES.length,'cities',Object.keys(CITY).length);
export const longest=ids=>{let best=0;const e=ids.map(i=>R[i]);const go=(c,used,len)=>{best=Math.max(best,len);e.forEach((r,i)=>{if(!used.has(i)&&(r.a===c||r.b===c)){used.add(i);go(r.a===c?r.b:r.a,used,len+r.n);used.delete(i)}})};new Set(e.flatMap(r=>[r.a,r.b])).forEach(c=>go(c,new Set(),0));return best};
const joined=(ids,a,b)=>{const s=new Set([a]);for(let g=1;g;){g=0;for(const i of ids){const r=R[i];if(s.has(r.a)!==s.has(r.b)){s.add(r.a).add(r.b);g=1}}}return s.has(b)};
for(let n=2;n<=5;n++){const own={};console.log(`\n${n} players`);
 for(let p=0;p<n;p++){const all=[...FINAL[p],...LASTCLAIM[p]],tr=all.reduce((s,i)=>s+R[i].n,0),before=FINAL[p].reduce((s,i)=>s+R[i].n,0);
  for(const i of all){if(!R[i])throw i;if(own[i]!==undefined)console.log('CLASH',i,p,own[i]);own[i]=p;const t=R[i].twin;if(t&&own[t]!==undefined&&(n<4||own[t]===p))console.log('DOUBLE',i,t)}
  if(tr>45)console.log('TOO MANY TRAINS');if(p&&before>42)console.log('WOULD END EARLIER');
  const pts=all.reduce((s,i)=>s+PTS[R[i].n],0),tk=TIX[p].map(([a,b,v])=>joined(all,a,b)?v:-v);
  console.log(N[p],'trains',before,'+',tr-before,'route points',pts,'tickets',tk.join(' '),'longest',longest(all),'total before bonus',pts+tk.reduce((a,b)=>a+b,0))}}
