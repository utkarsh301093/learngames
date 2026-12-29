// Replays every step of all three modes without a browser: each flow must cover the same topics,
// leave the same table after each topic, use real narration lines, and answer every possible tap.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,all,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},card=c=>c?(c.up?'':'?')+c.v:'-';
const snap=()=>{const G=T.G();return JSON.stringify([G.deck.length,G.grid.map(g=>g.map(card).join(' ')),G.discard.map(card),card(G.held),G.play,G.pairs,G.sums,G.dbl,G.ring,G.sheet,G.demo.length])};
const times=[];
for(const n of [2,3,4,5,6,7,8]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);T.all(now);
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(k)must(say[k],`${w}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],Math.max(0,...now.map(x=>x[0]))]);if(b.r)times.push([n,w,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.tap!==undefined){T.offer(b);const hot=T.hot();must(hot.length&&hot.every(Boolean),`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.why){const g=T.G().grid[0],no=g.map((c,s)=>c&&b.why(s));must(no.filter(x=>x==='').length===1,`${b.t}: one right answer`);must(no.every(x=>!x||b.also[x]),`${b.t}: a wrong pick has no reply`)}
    if(typeof b.tap==='number')must(!T.G().grid[0][b.tap].up,`${b.t}: the lit card should be face down`);if(b.tap==='last')must(hot.length===1,'one card left')}
   T.build(i+1);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 console.log(n,'players: same topics and tables in all three modes')}
if(process.argv[2]==='times'){ // node check-flows.mjs times: how long each clip is, and when its last move happens
 const {execFileSync}=await import('node:child_process'),map=JSON.parse(readFileSync('audio/lines.json')),len={};
 for(const k in map)len[map[k]]=1000*execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`]);
 const seen=new Set();for(const [n,w,k,s,end] of times){const id=k+s+end;if(seen.has(id)||n!==4&&n!==8)continue;seen.add(id);console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${Math.round(49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1))}, last move ${Math.round(end)}`)}}
