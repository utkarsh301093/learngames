// Replays every step of all three modes without a browser, for 2 to 6 players and both answers to "yield or stay".
// Checks the example game against the rules, that the modes cover the same topics and leave the same table, and that every tap has an answer.
// node check.mjs times   also compares each clip with its moves
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,Rules,setWay,build,flow,offer,SAY,NAMES,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)};
const snap=()=>{const G=T.G();return JSON.stringify([G.P,G.dice.map(d=>d.f+d.k),G.view,G.deck.map(c=>c.k),G.slots.map(c=>c?.k),G.disc.map(c=>c.k),G.hand?.k])};
const legal=(n,w)=>{const G=T.G(),P=G.P.slice(0,n),up=P.filter(p=>!p.out).length;
 P.forEach((p,i)=>{must(p.hp>=0&&p.hp<=10&&p.pts>=0&&p.en>=0,`${w}: numbers for player ${i}`);must(p.out===(p.hp===0),`${w}: out means 0 Life Points`);must(!p.out||!p.at&&!p.en,`${w}: out but still has things`)});
 for(const at of ['city','bay'])must(P.filter(p=>p.at===at).length<2,`${w}: two in the ${at}`);
 must(!P.some(p=>p.at==='bay')||up>4,`${w}: the Bay is closed`);must(G.P.slice(n).every(p=>!p.at),`${w}: missing player in Tokyo`);
 const all=[...G.deck,...G.slots.filter(Boolean),...G.disc,...G.set,...(G.hand?[G.hand]:[])];must(new Set(all).size===10,`${w}: cards lost`)};
const turns=[],st=T.Rules.start;T.Rules.start=p=>{turns.push(p);st(p)};
const times=[],bad=[];
for(const n of [2,3,4,5,6])for(const esc of ['yield','stay']){T.S.n=n;T.S.esc=esc;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{const id=`${n} ${esc} ${w} step ${i} (${b.t})`;T.build(i);const now=[...(b.a||[]),...(b.on||[])];
   must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&x[0]>=0&&typeof x[1]==='function'),`${id}: timeline`);
   for(const l of [now,b.tl||[]])l.forEach((x,j)=>{if(j&&x[0]<l[j-1][0]&&b.t!=='first')bad.push(`${id}: move ${j} is before the one ahead of it`)});
   for(const x of [...now].sort((p,q)=>p[0]-q[0])){x[1]();legal(n,id)}
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(k)must(say[k],`${id}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],now]);if(b.r)times.push([n,w,b.r,say[b.r],b.tl])}
   if(b.tap){T.offer(b);const H=T.hot();
    if(b.why){const r=H.map(b.why),ok=r.filter(x=>!x).length;must(ok===({keep:2,card:1,score:4})[b.tap]&&r.every(x=>!x||b.also[x])&&b.hint,`${id}: answers ${r}`)}
    else if(b.tap==='choose')must(T.G().P[0].at==='city'&&T.G().P[0].hp===4,`${id}: you should be in Tokyo on 4`)
    else must(H.length===(b.tap==='me'?1:6),`${id}: nothing to tap`)}
   T.build(i+1);legal(n,id);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join();
  turns.length=0;T.build(F.findIndex(b=>b.t==='twenty'));
  must(turns.every((p,i)=>p===i%n),`${n} ${w}: turn order ${turns}`);
  const y=w==='auto'?'yield':esc,P=T.G().P;must(P[0].pts===(y==='yield'?9:11)&&P[0].hp===(y==='yield'?7:4)&&P[0].en===1,`${n} ${w}: your totals ${JSON.stringify(P[0])}`);
  if(w==='play')console.log(n,esc,P.slice(0,n).map((p,i)=>`${T.NAMES[i]} ${p.pts}/${p.hp}/${p.en}${p.at?' '+p.at:''}`).join(' | '));
  T.build(F.length-1);must(T.G().P[0].pts===20&&T.G().P[0].hp>0,'20 points');T.build(F.length);must(T.G().P.slice(1,n).every(p=>p.out),'last one standing')}
 must(order.play===order.auto&&order.auto===order.text,`topics differ\n${Object.values(order).join('\n')}`);
 for(const w of esc==='yield'?['auto','text']:['text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`)}
console.log(bad.length?bad.join('\n'):'Legal for 2 to 6 players. Same topics and tables in all three modes.');
if(process.argv[2]==='times'){
 const {execFile}=await import('node:child_process'),{promisify}=await import('node:util'),run=promisify(execFile),map=JSON.parse(readFileSync('audio/lines.json')),len={},ids=Object.keys(map);
 await Promise.all([1,2,3,4].map(async()=>{for(let k;k=ids.pop();)len[map[k]]=1000*(await run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`])).stdout}));
 const seen=new Set();for(const [n,w,k,s,tl] of times){const end=Math.max(0,...tl.map(x=>x[0])),id=k+s+end;if(seen.has(id)||![2,4,6].includes(n))continue;seen.add(id);console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${Math.round(49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1))}, moves ${tl.map(x=>Math.round(x[0])).join(' ')}`)}}
