// Replays every step of all three modes without a browser: each flow must cover the same topics, leave the same table
// after each topic, use real narration lines, answer every possible tap, and keep the example game legal.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,all,ALL,cards,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},card=c=>c?(c.up?'':'?')+c.v:'-';
const snap=()=>{const {deck,hands,fire,disc,oops,...rest}=T.G();return JSON.stringify([deck.length,hands.map(x=>x.map(card).join(' ')),Object.values(fire).map(x=>x.map(card).join('')),disc.map(card).join(' '),card(oops),rest])};
const legal=where=>{const G=T.G(),all=[...G.deck,...G.hands.flat().filter(Boolean),...Object.values(G.fire).flat(),...G.disc,...(G.oops?[G.oops]:[])];
 must(all.length===50&&new Set(all).size===50,`${where}: ${all.length} cards`);must(all.map(c=>c.v).sort().join()===[...T.ALL].sort().join(),`${where}: wrong cards`);
 for(const s in G.fire)G.fire[s].forEach((c,i)=>must(c.v===s+(i+1),`${where}: ${s} firework`));
 must(G.clocks>=0&&G.clocks<=8&&G.fuses>1,`${where}: tokens`);must(G.hands[0].every(c=>!c||!c.up)&&G.hands.slice(1).flat().every(c=>!c||c.up),`${where}: who sees what`);must(G.deck.every(c=>!c.up)&&G.disc.every(c=>c.up),`${where}: piles`);
 for(const c of G.hands.flat())if(c&&G.know[c.i])must([...G.know[c.i]].every(k=>c.v.includes(k)),`${where}: clue about ${c.v}`)};
const times=[];
for(const n of [2,3,4,5]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);legal(`${n} ${w} ${b.t}`);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);
   [...now].sort((x,y)=>x[0]-y[0]).forEach((x,j)=>{x[1]();legal(`${n} ${w} ${b.t} move ${j}`)});
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(k)must(say[k],`${w}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],Math.max(0,...now.map(x=>x[0]))]);if(b.r)times.push([n,w,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.tap!==undefined){T.offer(b);const hot=T.hot();must(hot.length&&hot.every(Boolean),`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.why){const no=(b.tap==='chips'?['r','b','1','4']:hot).map(b.why);must(no.filter(x=>x==='').length===1,`${b.t}: one right answer`);must(no.every(x=>!x||b.also[x]),`${b.t}: a wrong pick has no reply`)}}
   T.build(i+1);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 const G=T.G();must(Object.values(G.fire).reduce((s,f)=>s+f.length,0)===17&&!G.deck.length,`${n}: should end on 17`);
 console.log(n,'players: legal, with the same topics and tables in all three modes. Discards:',G.disc.map(c=>c.v).join(' '))}
if(process.argv[2]==='times'){ // node check-flows.mjs times: how long each clip is, and when its last move happens
 const {execFile}=await import('node:child_process'),{promisify}=await import('node:util'),map=JSON.parse(readFileSync('audio/lines.json')),len={};
 await Promise.all(Object.keys(map).map(async k=>{len[map[k]]=1000*(await promisify(execFile)('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`])).stdout}));
 const seen=new Set();for(const [n,w,k,s,end] of times){const id=k+s+end;if(seen.has(id)||n!==2&&n!==5)continue;seen.add(id);console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${Math.round(49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1))}, last move ${Math.round(end)}`)}}
