// Replays every step of all three modes without a browser: each flow must cover the same topics,
// leave the same table after each topic, use real narration lines, and light up only pieces that exist.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,all,G:()=>G,hot:()=>hot,info,near:()=>[...G.city[1],...G.city[S.n-1]]};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},g=a=>a.map(x=>x.t).sort().join(' ');
const snap=()=>{const G=T.G();return JSON.stringify([G.hands.map(g),G.city.map(g),G.under.map(g),G.down.map(g),g(G.discard),G.purse.map(x=>x.length),G.d1.length,G.d2.length,G.play,G.age,G.t,G.sheet,G.late])};
for(const n of [3,4,5,6,7]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const all=[...(b.a||[]),...(b.on||[])];must([...all,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);
   for(const l of [b.a,b.tl])if(w!=='text'&&l)must(l.every((x,j)=>!j||x[0]>=l[j-1][0]),`${n} ${w} ${b.t}: moves out of order ${l.map(x=>x[0])}`);
   T.all(all);
   for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(w!=='text'&&k)must(say[k],`${w}: no line ${k}`);
   if(b.tap||b.buy){T.offer(b);const hot=T.hot();must(hot.length,`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.also&&b.tap)must(T.G().hands[0].every(c=>c.t===b.tap||b.also[c.t]),`${n} ${w}: no reply for a card`);
    if(b.buy){const good=hot.filter(c=>(c.start||T.info(c.t)[2]).includes('c')&&(c.start||T.near().includes(c)));must(good.length===1&&good[0].t==='CP',`${n} ${w}: ${good.length} right answers`)}}
   T.build(i+1);must(T.G().hands[0].every(c=>T.info(c.t)),`${n} ${w} ${b.t}: a card in your hand has no face`);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])if(ends.play[t])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 console.log(n,'players: same topics and tables in all three modes')}
