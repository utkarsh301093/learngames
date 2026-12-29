// Replays the example game in index.html for 2, 3 and 4 players and stops on an illegal move.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf('const RACKS='),h.indexOf('/* end of game */'));
const {ROUNDS,ORDER,ALL,parts,isSet,deckFor,val,worth}=new Function(b+';return{ROUNDS,ORDER,ALL,parts,isSet,deckFor,val,worth}')();
const must=(x,m)=>{if(!x)throw new Error(m)};
must(ALL.length===106&&new Set(ALL).size===106,'106 tiles');
for(const [s,ok] of [["R1 R2 R3",1],["R12 R13 R1",0],["R12 R13 J",0],["J R1 R2",0],["R12 J",0],["K8 R8 R8'",0],["K8 R8 J O8",1],["R1 J R3",1]])must(isSet(s.split(' '))===!!ok,'isSet: '+s);
const points=a=>{const real=a.findIndex(c=>c[0]!=='J'),v=val(a[real]),group=a.filter(c=>c[0]!=='J').every(c=>val(c)===v);return a.reduce((s,_,i)=>s+(group?v:v-real+i),0)};
// the most points a rack could open with, without jokers
const best=rack=>{const u=[...new Set(rack.map(c=>c.replace("'",'')))],sets=[];
 for(const c of 'KRBO')for(let i=1;i<12;i++)for(let j=i+2;j<14;j++){const a=[];for(let k=i;k<=j;k++)a.push(c+k);if(a.every(x=>u.includes(x)))sets.push(a)}
 for(let v=1;v<14;v++){const a=u.filter(c=>val(c)===v);if(a.length>2)sets.push(a)}
 const go=(i,left)=>i>=sets.length?0:Math.max(go(i+1,left),sets[i].every(x=>left.includes(x))?points(sets[i])+go(i+1,left.filter(x=>!sets[i].includes(x))):0);return go(0,u)};
for(const n of [2,3,4]){
 const pool=deckFor(n);must(pool.length===106&&new Set(pool).size===106,n+': pool');
 const rack=Array.from({length:n},()=>[]);for(let k=0;k<14*n;k++)rack[k%n].push(pool.shift());
 const table={},open=Array(n).fill(false);let out=-1;
 ROUNDS.forEach((r,i)=>r.slice(0,n).forEach((t,p)=>{const w=`${n} players, round ${i+1}, player ${p}`;must(out<0,w+': the game is over');
  if(t[0]==='+'){if(!p&&!open[0])must(best(rack[0])<30,w+': could have opened with '+best(rack[0]));const c=pool.shift();must(c===t.slice(1),w+': drew '+c);rack[p].push(c);return}
  const before=Object.values(table).flat(),old=JSON.stringify(table),changed=[];
  parts(t).forEach(s=>s.forEach(([k,v])=>{table[k]=v;changed.push(v)}));
  const now=Object.values(table).flat(),added=now.filter(c=>!before.includes(c));
  must(new Set(now).size===now.length,w+': a tile is used twice');must(before.every(c=>now.includes(c)),w+': a tile left the table');
  must(added.length&&added.every(c=>rack[p].includes(c)),w+': plays a tile it doesn’t have');must(Object.values(table).every(isSet),w+': a set is not complete');
  if(!open[p]){must(changed.flat().every(c=>added.includes(c))&&changed.reduce((s,a)=>s+points(a),0)>=30,w+': first play');open[p]=true}
  const freed=before.filter(c=>c[0]==='J'&&!JSON.stringify(Object.entries(table).filter(([k])=>k in JSON.parse(old)).map(x=>x[1])).includes(c));
  for(const j of freed){const s=Object.values(table).find(a=>a.includes(j));must(s.filter(c=>added.includes(c)).length>=2,w+': joker needs a new set with rack tiles')} // enough for older boxes too
  rack[p]=rack[p].filter(c=>!added.includes(c));if(!rack[p].length)out=p;
 }));
 must(out===0,n+': you should go out');must(rack[0].every(c=>ORDER.includes(c)),'order');
 // nobody is left holding a tile that would simply fit on the table
 const easy=c=>Object.values(table).some(a=>isSet([...a,c])||isSet([c,...a]));
 rack.slice(1).forEach((r,p)=>{must(!r.some(easy),`${n}: player ${p+1} could still add ${r.filter(easy)}`);must(best(r)===0,`${n}: player ${p+1} holds a set`)});
 console.log(`${n} players: legal. Left: ${rack.slice(1).map(r=>r.reduce((s,c)=>s+worth(c),0)).join(', ')}`)}
