// Replays the example game in index.html for 2 to 5 players. Stops on an illegal move or a score the lesson doesn't say.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf('const T={'),h.indexOf('/* end of game */'));
const {T,edge,find,fits,trace,worth,parts,on,top,YOURS,SAMS,FARM,OTHERS}=new Function(b+';return{T,edge,find,fits,trace,worth,parts,on,top,YOURS,SAMS,FARM,OTHERS}')();
const must=(x,m)=>{if(!x)throw new Error(m)};
must(Object.values(T).reduce((s,t)=>s+t.n,0)===72,'72 tiles in the box');
for(const t in T)for(let e=0;e<8;e++){const k=edge(t,0,e>>1),n=(T[t].f||[]).filter(f=>f[0].includes(e)).length;must(n===(k==='city'?0:1),`tile ${t}: field at half-edge ${e}`)}
for(const n of [2,3,4,5]){
 const ts=[{t:'D',r:0,x:0,y:0}],used={D:1};let ms=[];const sc=Array(n).fill(0);
 const play=(p,mv,who)=>{must(mv,who+': no move');const [t,r,x,y,k,s]=mv;must(fits(ts,t,r,x,y),`${who}: ${t}${r} doesn’t fit at ${x},${y}`);
  used[t]=(used[t]||0)+1;must(used[t]<=T[t].n,`${who}: no ${t} tile left`);ts.push({t,r,x,y});const i=ts.length-1;
  if(k){must(!on(trace(ts,i,k,s),ms).length,who+': already claimed');must(ms.filter(m=>m.p===p).length<7,who+': no meeple left');ms.push({p,i,k,s})}
  const done=new Map();ts.forEach((o,j)=>{for(const [a,c] of parts(o.t)){const f=trace(ts,j,a,c);if(f.done)done.set(f.id,f)}});
  for(const f of done.values()){const q=on(f,ms);top(q).forEach(w=>sc[w]+=worth(f));ms=ms.filter(m=>!q.includes(m))}};
 const want=[0,4,4,12,12,21,27,27,27,27]; // your score straight after each of your turns
 for(let i=0;i<10;i++){const at=`${n} players, round ${i+1}`;
  play(0,YOURS[i],at+', you');must(sc[0]===want[i],`${at}: you have ${sc[0]}`);
  if(i<9)for(let p=1;p<n;p++)play(p,p===1?SAMS[i]:OTHERS[n][i*(n-2)+p-2],`${at}, player ${p+1}`);
  if(i===6){const t2=[...ts];must(fits(t2,...FARM),'farmer tile');t2.push({t:FARM[0],r:FARM[1],x:FARM[2],y:FARM[3]});const f=trace(t2,t2.length-1,'f',1);
   must(!on(f,ms).length&&f.cities.filter(c=>c.done).length===2&&f.cities.length===2,`${n} players: the farmer’s field touches ${f.cities.length}`)}}
 must((used.V||0)+1<=T.V.n,'farmer tile left');
 const mine=ms.filter(m=>!m.p).map(m=>worth(trace(ts,m.i,m.k,m.s),true)).sort().join();must(mine==='3,3,5','unfinished: '+mine);
 const fs=new Map();ms.forEach(m=>{const f=trace(ts,m.i,m.k,m.s);fs.set(f.id,f)});for(const f of fs.values())top(on(f,ms)).forEach(w=>sc[w]+=worth(f,true));
 must(sc[0]===38&&Math.max(...sc.slice(1))<38,'final '+sc);console.log(`${n} players: legal. Final scores ${sc.join(', ')}`);
}
