// Replays every step of all three modes without a browser: each flow must cover the same topics,
// leave the same table after each topic, use real narration lines, and answer every possible tap.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,VOTES,cut,dealt,DECK,rolesFor,baseFor,setWay,build,flow,offer,SAY,all,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)};
const snap=()=>{const g=T.G();return JSON.stringify(g,(k,v)=>v===undefined?null:v)};
const times=[];
// the example deals use exactly the cards for that player count, and the votes give the result the narrator says
const say={two:2,three:3,four:4,five:5,six:6};
for(const n of [3,4,5,6,7,8,9,10]){T.S.n=n;const set=[...T.rolesFor(n)].sort().join();must(T.rolesFor(n).length===n+3,n+': wrong number of cards');
 for(const d of ['demo','game','wolves','none']){const at=T.dealt(d);must(Object.keys(at).length===n+3&&Object.values(at).map(i=>T.DECK[i]).sort().join()===set,`${n} ${d}: not the cards in the set`)}
 const got=v=>{const c=T.cut(T.VOTES[v]()),r=Array(n).fill(0);must(Object.keys(c).length===n,`${n} ${v}: someone didn't vote`);for(const p in c){must(+p!==c[p]&&c[p]<n,`${n} ${v}: illegal vote`);r[c[p]]++}return r};
 const top=r=>r.map((x,p)=>x===Math.max(...r)?p:-1).filter(p=>p>=0).join();
 for(let v=1;v<n;v++){T.S.vote=''+v;const r=got('game');must(top(r)==='0',`${n}: you should have the most votes`);must(T.SAY(n).count.includes(' '+Object.keys(say).find(k=>say[k]===r[0])+' '),`${n}: count line is wrong`)}
 T.S.vote='2';if(n>3){const r=got('tie');must(top(r)==='0,1'&&r[0]>1,n+': not a tie')}if(n===9)must(top(got('hunter'))==='8','hunter');must(top(got('wolves'))==='2',n+': Mia should die');must(got('round').every(x=>x===1),'round')}
console.log('Deals and votes are legal for 3 to 10 players');
for(const n of [3,4,5,6,7,8,9,10]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);T.all(now);
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,b.hint])if(k)must(say[k],`${w}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],Math.max(0,...now.map(x=>x[0]))]);if(b.r)times.push([n,w,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.todo){T.offer(b);const hot=T.hot();must(hot.length&&hot.every(Boolean),`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.ok){must(b.ok.some(x=>hot.includes(x)),`${b.t}: right answer can't be tapped`);must(hot.every(x=>b.ok.includes(x)||say[b.also(x)]),`${b.t}: a wrong pick has no reply`);must(!b.also||say[b.hint],`${b.t}: no hint`)}}
   T.build(i+1);ends[w][b.t.split(' ').at(-1)]=snap()});
  order[w]=[...new Set(F.flatMap(b=>b.t.split(' ')))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 const bad=[];for(const w of ['auto','text'])for(const t in ends[w])if(ends[w][t]!==ends.play[t]){const a=JSON.parse(ends[w][t]),b=JSON.parse(ends.play[t]);bad.push(`${w} ${t}: `+Object.keys(b).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(k=>`${k} ${JSON.stringify(a[k])} / play ${JSON.stringify(b[k])}`).join('; '))}
 must(!bad.length,`${n} players: tables differ\n${bad.join('\n')}`);
 console.log(n,'players: same topics and tables in all three modes')}
if(process.argv[2]==='times'){ // node check-flows.mjs times: how long each clip is, and when its last move happens
 const {execFileSync}=await import('node:child_process'),map=JSON.parse(readFileSync('audio/lines.json')),len={};
 for(const k in map)len[map[k]]=1000*execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`]);
 const seen=new Set();for(const [n,w,k,s,end] of times){const id=k+s+end;if(seen.has(id)||n!==5&&n!==10)continue;seen.add(id);console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${Math.round(49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1))}, last move ${Math.round(end)}`)}}
