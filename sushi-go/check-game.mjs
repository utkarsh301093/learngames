// Replays the example round in index.html for 2 to 5 players and stops on anything illegal.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf("const nigC="),h.indexOf('const pic='))+h.slice(h.indexOf('const PLAN='),h.indexOf('/* end of game */'));
const {PLAN,PUD,CARD,deckFor}=new Function(b+';return{PLAN,PUD,CARD,deckFor}')();
const must=(x,m)=>{if(!x)throw new Error(m)};
for(const n of [2,3,4,5]){
 const k=12-n,{deck}=deckFor(n),P=PLAN[n].map(s=>s.split(' '));
 must(deck.length===108,'deck size');for(const t in CARD)must(deck.filter(x=>x===t).length===CARD[t][3],`${n}: wrong number of ${t}`);
 let H=Array.from({length:n},()=>[]);for(let i=0;i<n*k;i++)H[(i+1)%n].push(deck[i]);
 const kept=P.map(()=>[]);
 for(let t=0;t<k;t++){must(H.every(x=>x.length===k-t),`${n}: hand sizes on turn ${t+1}`);
  if(t===2)console.log(`${n} players, the wasabi choice: ${H[0].join(' ')}`);
  P.forEach((p,q)=>{const picks=[...p[t]];if(picks.length>1)must(kept[q].includes('c'),'no chopsticks to use');
   for(const c of picks){const i=H[q].indexOf(c);must(i>=0,`${n}: player ${q} has no ${c} on turn ${t+1}`);H[q].splice(i,1);kept[q].push(c)}
   if(picks.length>1){kept[q].splice(kept[q].indexOf('c'),1);H[q].push('c')}});
  H.unshift(H.pop())}
 must(kept.every(x=>x.length===k),'kept');
 for(const r of [2,3]){const block=deck.slice((r-1)*n*k,r*n*k);must(block.filter(c=>c==='p').length===PUD[r].slice(0,n).reduce((a,b)=>a+b),`${n}: puddings in round ${r}`)}
 console.log(kept.map(x=>x.join('')).join('  '))}
console.log('The example game is legal for 2 to 5 players.');
