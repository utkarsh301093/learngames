// Plays every step of all three modes without a browser, for 2 to 5 players. Stops on an illegal move,
// a missing line, a topic missing from one mode, or modes that leave different tables after a topic.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,fresh,G:()=>G,hot:()=>hot,CARD,FREE,EGGS,LATE,LEGGS,LCACHE,LTUCK,LGOAL,END,DEAL,TRAY,seated,asks};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},{CARD,FREE,EGGS}=T,sorted=x=>[...x].sort().join('');
const snap=()=>{const G=T.G();return JSON.stringify([G.hand,G.tray,[...G.disc].sort(),G.mat,G.tuck,G.bonus,sorted(G.toks.filter(t=>t.at!=='gone').map(t=>t.k+t.at)),G.eggs.filter(e=>e.at!=='gone'),G.cubes,G.used,G.dice,G.tiles,G.green,G.cur,G.first,G.sheet,G.mode,G.cam,G.top,G.nohand,G.demo,G.look,G.swift,G.turns])};
const less=(a,b)=>{const l=[...a];b.forEach(x=>l.splice(l.indexOf(x),1));return l}; // what was paid since the cube went down
const ways=c=>c.includes('/')?c.split('/'):[c.split('+').join('')];
for(const n of [2,3,4,5]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  // every event in order, checking each change against the rules
  T.fresh();let turns=0,food=0,eggs=0,slot=null,got=0,taken=0;
  const gone=()=>({f:T.G().toks.filter(t=>t.at==='gone').length,e:T.G().eggs.filter(e=>e.at==='gone').length});
  F.forEach((s,i)=>{const lists=w==='text'?[s.on,s.tl]:[s.a,s.tl];
   for(const l of lists)if(l){must(l.every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${s.t}: timeline`);if(w!=='text')must(l.every((x,j)=>!j||x[0]>=l[j-1][0]),`${n} ${w} ${s.t}: moves out of order ${l.map(x=>x[0])}`);
    for(const [,f] of [...l].sort((x,y)=>x[0]-y[0])){const G0=T.G(),hand=[...G0.hand],used=G0.used,mat=JSON.stringify(G0.mat),paidF=G0.toks.filter(t=>t.at==='gone').map(t=>t.k).join(''),paidE=gone().e;f();const G=T.G();if(G!==G0){food=eggs=0;continue}
     if(s.c===0||s.c===6)continue;
     if(G.used===used+1){turns++;must(G.cur===0,`${n} ${w} ${s.t}: not your turn (${G.cur})`);const [r,c]=G.cubes[used].split(':');if(r!=='P'){must(+c===G.mat[r].length,`${s.t}: wrong space`)}slot=G.cubes[used];food=G.toks.length;eggs=G.eggs.length;taken=G.dice.filter(d=>d.at==='out').length;T.paidF=[...paidF];T.paidE=paidE}
     if(JSON.stringify(G.mat)!==mat){const t=hand.find(t=>!G.hand.includes(t)),r=Object.keys(G.mat).find(r=>G.mat[r].includes(t)),col=G.mat[r].length-1;
      must(CARD[t][1].includes(r),`${t} can't live in ${r}`);must(slot==='P:'+col,`${t}: cube is on ${slot}`);must(ways(CARD[t][2]).some(x=>sorted(x)===sorted(less(paidF,T.paidF))),`${t}: paid ${less(paidF,T.paidF)} for ${CARD[t][2]}`);must(paidE-T.paidE===EGGS[col],`${t}: egg cost`)}
     for(const t in CARD)must(G.eggs.filter(e=>e.at===t).length<=CARD[t][4+1],`${t}: too many eggs`);
     if(slot&&G.used&&G.cubes[G.used-1]==='L:F'&&slot[0]==='F'){const c=+slot[2],k=G.toks.length-food;must(k===FREE.F[c]+G.mat.F.length,`gain food gave ${k}`);slot=null}
     if(slot&&G.used&&G.cubes[G.used-1]==='L:G'){must(G.eggs.length-eggs===FREE.G[+slot[2]],'eggs laid');slot=null}
     must(new Set([...G.hand,...G.tray.filter(Boolean),...G.disc,...Object.values(G.mat).flat(),...G.bonus]).size===[...G.hand,...G.tray.filter(Boolean),...G.disc,...Object.values(G.mat).flat(),...G.bonus].length,'a card is in two places')}}
   for(const k of [s.s,s.r,s.hint,...Object.values(s.also||{})])if(w!=='text'&&k)must(say[k],`${w}: no line ${k}`);
   ends[w][s.t]=snap()});
  must(turns===8,`${w}: ${turns} turns in round 1`);
  // rebuilding any step gives the same table, and something can be tapped
  F.forEach((s,i)=>{T.build(i+1);if(!F[i+1]||F[i+1].t!==s.t)must(snap()===ends[w][s.t],`${w} ${s.t}: rebuilding differs`);
   if(s.tap){T.build(i);const l=w==='text'?s.on:s.a;[...(l||[])].sort((x,y)=>x[0]-y[0]).forEach(x=>x[1]());T.offer(s);const ids=T.hot().map(x=>x.id);must(ids.includes(s.tap),`${w} ${s.t}: nothing to tap`);must(Object.keys(s.also||{}).every(k=>ids.includes(k)),`${w} ${s.t}: a wrong answer is missing`)}});
  order[w]=[...new Set(F.map(s=>s.t))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`)}
// the finished example
const birds=Object.values(T.LATE).flat(),sum=o=>Object.values(o).reduce((a,b)=>a+b,0),you=T.END.You,bowl=birds.filter(t=>CARD[t][4]==='bowl').length;
must(birds.every(t=>Object.entries(T.LATE).every(([r,l])=>!l.includes(t)||CARD[t][1].includes(r))),'a bird is in the wrong row');
must(Object.entries(T.LEGGS).every(([t,k])=>k<=CARD[t][5]),'too many eggs at the end');
must(T.LGOAL[0]===2&&T.LGOAL[1]===T.LATE.W.length&&T.LGOAL[2]===birds.filter(t=>CARD[t][4]==='cav'&&T.LEGGS[t]).length&&T.LGOAL[3]===Math.min(5,birds.length),'goals');
const want=[birds.reduce((s,t)=>s+CARD[t][3],0),bowl*2,sum(T.LGOAL),sum(T.LEGGS),sum(T.LCACHE),sum(T.LTUCK)];must(want.join()===you.join(),`your score: ${want} but shown ${you}`);
const tot=Object.fromEntries(Object.entries(T.END).map(([k,v])=>[k,v.reduce((a,b)=>a+b)]));must(Object.entries(tot).every(([k,v])=>k==='You'||v<tot.You),'you should win');
console.log('legal, and the same in all three modes, for 2 to 5 players. Totals',tot);
