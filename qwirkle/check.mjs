// node check.mjs [times]: run after changing index.html. No browser needed.
// Replays the example game for every player count (stops on an illegal move or a wrong score), then every step of
// all three modes: same topics, same table after each topic, real narration lines, and a reply for every tap.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?undefined:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,V,GAMES,TURNS,setWay,build,flow,offer,SAY,all,fresh,G:()=>G,hot:()=>hot};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)};
const bad=console.error;console.error=(...m)=>{throw new Error(m.join(' '))};

// the example game, with its own copy of the rules
for(const n of [2,3,4]){
 const {deck,turns}=T.GAMES[n],bag=deck.match(/../g),count={};bag.forEach(t=>count[t]=(count[t]||0)+1);
 must(bag.length===108&&Object.keys(count).length===36&&Object.values(count).every(k=>k===3),n+': the deck');
 const hand=Array.from({length:n},()=>bag.splice(0,6)),g={},pts=Array(n).fill(0),first=[];
 const best=h=>Math.max(...[0,1].flatMap(i=>h.map(t=>new Set(h.filter(x=>x[i]===t[i])).size)));
 must(best(hand[0])===3&&hand.slice(1).every(h=>best(h)===2),n+': who starts');
 const L=(x,y,d)=>{while(g[[x-d[0],y-d[1]]]){x-=d[0];y-=d[1]}const k=[x,y,...d].join(),l=[];for(;g[[x,y]];x+=d[0],y+=d[1])l.push(g[[x,y]]);return [k,l]};
 const list=turns.split('/');list.forEach((m,i)=>{const p=i%n,no=t=>`${n} players, turn ${i+1}, ${m}: ${t}`;
  const out=t=>{const j=hand[p].indexOf(t);must(j>=0,no('not in hand'));hand[p].splice(j,1)};
  if(m.startsWith('swap')){const o=m.split(' ').slice(1);must(o.length<=bag.length,no('trade'));must(o.join()===hand[p].slice(0,3).join(),no('traded tiles'));o.forEach(out);hand[p].push(...bag.splice(0,o.length));bag.push(...o);return}
  const ps=m.split(' ').map(s=>[s.slice(0,2),...s.slice(2).split(',').map(Number)]);
  must(!i||ps.some(([,x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[[x+a,y+b]])),no('not connected'));
  ps.forEach(([t,x,y])=>{must(!g[[x,y]],no('taken'));out(t);g[[x,y]]=t});
  const seen={};let s=0;for(const [,x,y] of ps)for(const d of [[1,0],[0,1]]){const [k,l]=L(x,y,d);if(l.length<2||seen[k])continue;seen[k]=1;must(l.length<=6&&new Set(l).size===l.length&&[0,1].some(q=>l.every(t=>t[q]===l[0][q])),no('line '+l));s+=l.length===6?12:l.length}
  if(ps.length>1){const d=ps.every(q=>q[2]===ps[0][2])?[1,0]:[0,1];must(new Set(ps.map(q=>L(q[1],q[2],d)[0])).size===1,no('two lines'));must([0,1].some(q=>ps.every(t=>t[0][q]===ps[0][0][q])),no('tiles don’t match'))}
  if(i===0)s=ps.length;pts[p]+=s;if(i<3*n+1)first.push(s);
  const end=!bag.length&&!hand[p].length;must(end===(i===list.length-1),no('the end'));if(end){must(p===0&&ps.length===1,no('you go out'));pts[p]+=6}
  hand[p].push(...bag.splice(0,6-hand[p].length))});
 must(pts.slice(1).every(v=>v<pts[0])&&T.SAY(n).score.includes(pts[0]),n+': final score '+pts);
 T.S.n=n;T.fresh();T.G().hand.forEach((_,p)=>{if(p<n)for(let k=0;k<6;k++)T.V.deal(p)()});
 list.forEach((m,i)=>{if(m[0]==='s'){T.V.aside(i)();T.V.asideDraw(i)();T.V.asideBack()}else T.V.turn(i)()});T.V.bonus();
 must(T.G().pts.slice(0,n).join()===pts.join(),n+': the page counts '+T.G().pts);
 console.log(n,'players: legal,',pts.join('-'),'| opening',first.join(' '))}

const snap=()=>{const {last,...G}=T.G();return JSON.stringify(G)},times=[];
for(const n of [2,3,4]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};
  F.forEach((b,i)=>{T.build(i);const now=[...(b.a||[]),...(b.on||[])];must([...now,...(b.tl||[]),...(b.out||[])].every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${i}: timeline`);T.all(now);
   if(w!=='text'){for(const k of [b.s,b.r,b.hint,...Object.values(b.also||{})])if(k)must(say[k],`${w}: no line ${k}`);
    times.push([n,w,b.s,say[b.s],Math.max(0,...now.map(x=>x[0]))]);if(b.r)times.push([n,w,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.tap!==undefined){T.offer(b);const hot=T.hot();must(hot.length&&hot.every(Boolean),`${n} ${w} step ${i} (${b.t}): nothing to tap`);
    if(b.why){const no=hot.map(c=>b.why(c));must(no.filter(x=>x==='').length===1,`${b.t}: one right answer, ${no}`);must(no.every(x=>!x||b.also[x]),`${b.t}: a wrong pick has no reply`);must(Object.keys(b.also).every(k=>no.includes(k)),`${b.t}: a reply that can’t happen`)}}
   T.build(i+1);if(!F[i+1]||F[i+1].t!==b.t)ends[w][b.t]=snap()});
  order[w]=[...new Set(F.map(b=>b.t))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 console.log(n,'players: same topics and tables in all three modes')}
if(process.argv[2]==='times'){ // how long each clip is, and when its last move happens
 const {execFile}=await import('node:child_process'),{promisify}=await import('node:util'),run=promisify(execFile),map=JSON.parse(readFileSync('audio/lines.json')),len={};
 await Promise.all(Object.keys(map).map(async k=>{len[map[k]]=1000*(await run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`])).stdout}));
 const seen=new Set();for(const [n,w,k,s,end] of times){const id=k+s+end;if(seen.has(id)||n===3)continue;seen.add(id);const est=Math.round(49*s.length+322*((s.match(/[,.!?:]/g)||[]).length-1));console.log(`${n} ${w} ${k}: clip ${Math.round(len[s])}, estimate ${est}, last move ${Math.round(end)}${end>len[s]-300?'  <-- late':''}`)}}
