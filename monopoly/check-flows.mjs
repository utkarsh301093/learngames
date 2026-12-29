// Replays every step of all three modes without a browser, for every player count. Stops if a move breaks the rules,
// if the modes teach different topics or leave a different table after one, or if a line or a reply is missing.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,SAY,all,JOIN,G:()=>G};\n').replace(/^\{/,'');
const errs=[],con={error:(...m)=>errs.push(m.join(' '))};
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance','matchMedia','getComputedStyle'];
const T=new Function('console',...names,code.slice(0,code.lastIndexOf('}')))(con,...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)};
const snap=()=>{const {pos,jailed,cash,own,h,mort,free,out,on}=T.G();return JSON.stringify({pos,jailed,cash,own,h,mort,free,out,on})};
const times=[];
for(const n of [2,3,4,5,6])for(const esc of ['buy','auc']){T.S.n=n;T.S.esc=esc;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i} ${b.t}: timeline`);T.all(now);
   if(w!=='text')for(const [k,tl] of [[b.s,now],[b.r,b.tl]])if(k){must(say[k],`${w}: no line ${k}`);times.push([n,w,k,say[k],Math.max(0,...tl.map(x=>x[0]))])}
   if(b.opts){const bad=b.opts.filter(k=>![].concat(b.tap).includes(k));must(b.any||bad.length&&bad.every(k=>say[b.no(k)])&&say[b.hint],`${b.t}: a wrong pick has no reply`)}
   T.build(i+1);must(!errs.length,`${n} players, ${w}, step ${i} (${b.t}): ${errs}`);ends[w][b.t]=snap()});
  order[w]=[...new Set(F.map(b=>b.t))]}
 must(order.auto.join()===order.text.join(),`${n}: topics differ\n${order.auto}\n${order.text}`);
 must(order.auto.filter(t=>!T.JOIN[t]).join()===order.play.join(),`${n}: Play along topics differ\n${order.play}`);
 for(const t of order.play){const last=Object.keys(T.JOIN).find(k=>T.JOIN[k]===t)||t;for(const w of ['auto','text'])must(ends[w][last]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][last]}\n${ends.play[t]}`)}
 T.build(T.flow().length);must(T.G().cash[0]===1485,'final cash '+T.G().cash);
 if(esc==='auc')console.log(n,'players: legal, with the same topics and tables in all three modes')}
if(process.argv[2]==='times'){ // node check-flows.mjs times: how long each clip is, and when its last move starts
 const {execFile}=await import('node:child_process'),{promisify}=await import('node:util'),run=promisify(execFile),map=JSON.parse(readFileSync('audio/lines.json')),len={};
 await Promise.all(Object.keys(map).map(async k=>{len[map[k]]=1000*(await run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`])).stdout}));
 const seen=new Set();let sum={};for(const [n,w,k,s,end] of times){if(n===2)sum[w]=(sum[w]||0)+Math.max(len[s],end)/2000;const id=k+end;if(seen.has(id)||n>2)continue;seen.add(id);const est=Math.round(s.length*52+((s.match(/[,.!?]/g)||[]).length-1)*260);console.log(`${w} ${k}: clip ${Math.round(len[s])}, estimate ${est}, last move ${Math.round(end)}${end>len[s]-200?'  <-- late':''}`)}
 console.log('seconds in all',sum)}
