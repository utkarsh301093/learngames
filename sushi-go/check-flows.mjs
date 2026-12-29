// Replays every step of all three modes without a browser: each flow must cover the same topics,
// leave the same table after each topic, use real narration lines, and light up only cards that exist.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,all,G:()=>G,hot:()=>hot,seconds:tl=>Math.max(0,...tl.map(x=>x[0]))};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},g=a=>a.map(x=>x.t).sort().join('');
const snap=()=>{const G=T.G();return JSON.stringify([G.hands.map(g),G.table.map(t=>t.map(x=>x.k+':'+x.c.map(c=>c.t).join('')).sort()),G.down.map(g),g(G.discard),G.deck.length,G.play,G.t,G.sheet])};
const dur=JSON.parse(readFileSync('audio/lines.json'));
for(const n of [2,3,4,5]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const all=[...(b.a||[]),...(b.on||[])];must(all.every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);T.all(all);
   for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(w!=='text'&&k)must(say[k],`${w}: no line ${k}`);
   if(b.tap||b.score){T.offer(b);const hot=T.hot();must(hot.length,`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.also&&b.tap){const hand=[...new Set(T.G().hands[0].map(c=>c.t))];must(hand.every(t=>t===b.tap||b.also[t]),`${n} ${w}: no reply for ${hand}`)}
    if(b.score)must(T.G().table[0].every(x=>b.score.includes(x.k)||b.also[x.k]),`${n} ${w}: scoring reply`)}
   T.build(i+1);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])if(ends.play[t])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 const G=T.G();console.log(n,'players: same topics and tables in all three modes. Round 1:',G.one.join(' '),'| puddings:',G.table.slice(0,n).map(t=>t.find(x=>x.k==='p')?.c.length||0).join(' '))}
