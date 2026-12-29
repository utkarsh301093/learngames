// Replays the demo game in index.html for 2, 3 and 4 players and stops on an illegal move.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf('const COL='),h.indexOf('/* end of game */'));
const {GAMES,YOU,RIVALS,COL,PEN,colOf,cellsOf,after,points}=new Function(b+';return{GAMES,YOU,RIVALS,COL,PEN,colOf,cellsOf,after,points}')();
const must=(x,m)=>{if(!x)throw new Error(m)};
for(const n of [2,3,4]){
 const g=GAMES[n],fac=g.f.map(f=>[...f]);must(fac.length===2*n+1&&fac.every(f=>f.length===4),n+': factories');
 for(const k of COL)must(fac.flat().filter(x=>x===k).length<=20,'too many '+k);
 let cen=[],marker=true;const P=Array.from({length:n},()=>({l:[1,2,3,4,5].map(size=>({size,k:'',q:0})),floor:0}));
 g.m.split(' ').forEach((s,t)=>{const p=P[t%n],[,src,k,line]=s.match(/^(\d|c)(.)(\d)$/),from=src==='c'?cen:fac[src],q=from.filter(x=>x===k).length,at=`${n} players, turn ${t+1} (${s})`;
  must(q,at+': nothing to take');
  if(src==='c'){cen=cen.filter(x=>x!==k);if(marker){marker=false;p.floor++}}else{cen.push(...from.filter(x=>x!==k));fac[src]=[]}
  if(line==='0'){p.floor+=q;return}
  const L=p.l[line-1];must(!L.q||L.k===k,at+': other color');must(L.q<L.size,at+': line full');
  L.k=k;const fit=Math.min(q,L.size-L.q);L.q+=fit;p.floor+=q-fit});
 must(!cen.length&&fac.every(f=>!f.length),n+': tiles left over');
 [YOU,...RIVALS[n]].forEach((q,p)=>{
  const full=P[p].l.flatMap((l,r)=>l.q===l.size?[(r+1)+l.k]:[]).join('');
  must(full===q.plan[0]&&P[p].floor===q.fl[0],`${n} players, player ${p}: round 1 ends with ${full}, floor ${P[p].floor}`);
  const seen=new Set();q.plan.forEach((rd,i)=>{const rows=cellsOf(rd).map(x=>x[0]);must(rows.every((r,j)=>!j||r>rows[j-1]),'rows out of order');
   for(const [r,k] of cellsOf(rd)){const c=`${r},${colOf(r,k)}`;must(!seen.has(c),'space used twice');seen.add(c)}
   const done=[0,1,2,3,4].some(r=>[0,1,2,3,4].every(c=>seen.has(r+','+c)));must(done===(i===5&&!p),`player ${p}: row finished in round ${i+1}`)});
  if(p){must([0,1,2,3,4].every(c=>![0,1,2,3,4].every(r=>seen.has(r+','+c)))&&[...COL].every(k=>![0,1,2,3,4].every(r=>seen.has(r+','+colOf(r,k)))),'rival has a bonus');must(after(q,6).score<75,'rival wins')}});
 for(const [rounds,extra] of [[3,'KYYYYRRR'],[6,'']])for(const k of COL){let q=[...extra].filter(x=>x===k).length;[YOU,...RIVALS[n]].forEach((o,p)=>{q+=after(o,rounds).tiles.filter(x=>x[1]===k).length;if(p&&rounds===3)for(const [r,c] of cellsOf(o.plan[3]))if(c===k)q+=r+1});must(q<=20,`${n} players, after round ${rounds}: ${q} of ${k}`)}
}
const s=[1,3,4,5].map(r=>after(YOU,r).score);must(s.join()==='4,16,24,43','your scores: '+s);
const w=after(YOU,5).w;w.add('2,'+colOf(2,'B'));must(after(YOU,6).score===56,'final score');w.add('3,'+colOf(3,'R'));must(points(w,3,colOf(3,'R'))===7,'last tile');
console.log('The demo game is legal for 2, 3 and 4 players.');
