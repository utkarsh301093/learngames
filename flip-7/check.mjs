// Replays every step of all three modes without a browser, for 3 to 8 players and both answers to "hit or stay".
// Checks that the example game is legal, that the modes cover the same topics and leave the same table, and that every tap has an answer.
// node check.mjs times   also compares each clip with its moves
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,V,setWay,build,flow,offer,SAY,all,pts,R1,R2,DECK,LATER,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},ks=l=>l.map(c=>c.k).join(' '),num=k=>/^\d/.test(k);
const snap=()=>{const G=T.G();return JSON.stringify([G.deck.length,G.row.map(ks),G.mods.map(ks),G.out,G.down,ks(G.used),G.held?.k,G.dealer,G.play,G.calc,G.flip7,G.sheet,G.one,G.two,G.demo.length])};
must(T.DECK.length===94,'94 cards');
const legal=(n,w)=>{const G=T.G(),all=[...G.deck,...G.used,...G.row.flat(),...G.mods.flat(),...(G.held?[G.held]:[])];
 must(all.length===94&&new Set(all).size===94,`${w}: a card is lost or doubled`);must(ks(all).split(' ').sort().join()===[...T.DECK].sort().join(),`${w}: the deck changed`);
 G.row.forEach((r,p)=>{const v=r.map(c=>c.k),dup=new Set(v).size<v.length;must(!dup||G.out[p]==='bust'||G.dup,`${w}: player ${p} has a pair but isn't bust`);must(G.out[p]!=='bust'||dup,'bust without a pair');must(p<n||!v.length,'cards for a missing player')})};
// turn order, read from the draws and stays of a silent replay
const log=[];for(const k of ['draw','stay','hold']){const f=T.V[k];T.V[k]=(...x)=>{const g=f(...x);return ()=>{const G=T.G(),p=k==='hold'?0:x[0];must(!G.out[p]||0,`player ${p} acts after leaving the round`);log.push([p,k,x[1]]);g()}}}
const times=[];
for(const n of [3,4,5,6,7,8])for(const esc of ['stay','hit']){T.S.n=n;T.S.esc=esc;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{const id=`${n} ${esc} ${w} step ${i} (${b.t})`;T.build(i);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&x[0]>=0&&typeof x[1]==='function'),`${id}: timeline`);
   for(const x of [...now].sort((p,q)=>p[0]-q[0])){x[1]();legal(n,id)}
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(k)must(say[k],`${id}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],Math.max(0,...now.map(x=>x[0]))]);if(b.r)times.push([n,w,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.tap){T.offer(b);const G=T.G();
    if(b.tap==='who'){const no=[...Array(n-1).keys()].map(p=>b.why(p+1));must(no.filter(x=>!x).length===1&&!no[1],`${id}: only Mia is right`);must(no.every(x=>!x||b.also[x]),`${id}: no reply`)}
    else if(b.tap==='double'){const no=T.hot().map(b.why);must(no.length===8&&no.filter(Boolean).length===1&&b.also.plus,`${id}: seven right, one wrong`)}
    else if(b.tap==='deck'||b.tap==='second')must(T.hot().length===1,`${id}: nothing to tap`);
    else must(!G.out[0],`${id}: you should still be in`);
    if(b.taps)must(b.taps===b.tl.length,`${id}: one card for each tap`)}
   T.build(i+1);legal(n,id);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join();
  log.length=0;T.build(F.length);
  // everyone still in acts once each time round; the dealer goes last
  for(const [R,first,from] of [[T.R1,0,0],[T.R2,1,log.findIndex(x=>x[2]==='S')-(n-1)]]){const seq=[...Array(n).keys()].map(j=>(j+first)%n),out={},want=[];const you=R===T.R1?[...R[0],...((w==='auto'?'stay':esc)==='hit'?['4','s']:['s'])]:R[0];
   for(let i=0;i<9;i++)for(const p of seq){const k=(p?R[p]:you)[i];if(!k||out[p])continue;want.push(p);if(k==='s')out[p]=1;else if(p&&(p?R[p]:you).slice(0,i).includes(k)&&num(k))out[p]=1}
   const got=log.slice(from,from+want.length).map(x=>x[0]);must(got.join()===want.join(),`${n} ${esc} ${w}: turn order\n${got}\n${want}`)}
  const G=T.G(),tot=[...Array(n).keys()].map(p=>[G.one[p],G.two[p],...T.LATER[p]].reduce((s,x)=>(s.push((s.at(-1)||0)+x),s),[]));
  must(G.two[0]===113&&G.one[0]===((w==='auto'?'stay':esc)==='hit'?30:26)&&G.one[1]===0,'your scores');must(tot.every(t=>t[3]<200),'the game would end early');must(tot[0][4]>=200&&tot[2][4]===203&&tot.slice(1).every(t=>t[4]<tot[0][4]),'you win');
  if(w==='play')console.log(n,esc,'round 1',G.one.slice(0,n).join(' '),'| round 2',G.two.slice(0,n).join(' '),'| final',tot.map(t=>t[4]).join(' '))}
 must(order.play===order.auto&&order.auto===order.text,`topics differ\n${Object.values(order).join('\n')}`);
 for(const w of esc==='stay'?['auto','text']:['text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`)}
console.log('Legal for 3 to 8 players. Same topics and tables in all three modes.');
if(process.argv[2]==='times'){
 const {execFile}=await import('node:child_process'),{promisify}=await import('node:util'),run=promisify(execFile),map=JSON.parse(readFileSync('audio/lines.json')),len={},ids=Object.keys(map);
 await Promise.all([1,2,3,4].map(async()=>{for(let k;k=ids.pop();)len[map[k]]=1000*(await run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`])).stdout}));
 const seen=new Set();for(const [n,w,k,s,end] of times){const id=k+s+end;if(seen.has(id)||n!==4&&n!==8)continue;seen.add(id);console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${Math.round(49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1))}, last move ${Math.round(end)}`)}}
