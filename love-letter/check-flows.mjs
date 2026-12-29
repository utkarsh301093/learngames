// Replays every step of all three modes without a browser: each flow must cover the same topics,
// leave the same table after each topic, use real narration lines, and answer every possible tap.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,all,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},card=c=>(c.up?'':'?')+c.v,row=g=>g.map(q=>q.map(card).join(' '));
const snap=()=>{const {deck,aside,ups,hand,pile,show,demo,...g}=T.G();must(deck.length+aside.length+ups.length+hand.flat().length+pile.flat().length===21,'21 cards');must(!deck.some(c=>c.up),'deck face down');return JSON.stringify({deck:deck.map(card),aside:aside.map(card),ups:ups.map(card),hand:row(hand),pile:row(pile),show:show.map(card),demo:demo.length,...g})};
const times=[];
for(const n of [2,3,4,5,6]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);T.all(now);
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(k)must(say[k],`${w}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],Math.max(0,...now.map(x=>x[0]))]);if(b.r)times.push([n,w,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.tap!==undefined){T.offer(b);const hot=T.hot();must(b.tap==='name'?T.G().names:hot.length&&hot.every(Boolean),`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.why){const no=(b.tap==='name'?[0,1,2,3,4,5,6,7,8,9]:hot.map(c=>c.v)).map(b.why);must(no.filter(x=>x==='').length===1&&no.length>1,`${b.t}: one right answer`);must(no.every(x=>!x||b.also[x])&&b.hint,`${b.t}: a wrong pick has no reply`)}}
   T.build(i+1);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 console.log(n,'players: same topics and tables in all three modes')}
if(process.argv[2]==='times'){ // node check-flows.mjs times: how long each clip is, and when its last move happens
 const {execFile}=await import('node:child_process'),{promisify}=await import('node:util'),run=promisify(execFile),map=JSON.parse(readFileSync('audio/lines.json')),len={};
 const ks=Object.keys(map);await Promise.all([1,2,3,4].map(async()=>{for(let k;k=ks.pop();)len[map[k]]=1000*(await run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`])).stdout}));
 let sum={};for(const [n,w,k,s] of times)sum[n+w]=(sum[n+w]||0)+len[s]/1000;console.log(sum);
 const seen=new Set();for(const [n,w,k,s,end] of times){const id=k+s+end;if(seen.has(id)||n===3||n===5)continue;seen.add(id);const est=49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1);console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${Math.round(est)}, last move ${Math.round(end)}${end>len[s]+600?'  LATE':''}`)}}
