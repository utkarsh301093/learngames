// Plays every step of all three modes without a browser, for 3 to 5 players. Stops if the example mission breaks a rule,
// a line is missing, a tap has no answer, or the modes teach different topics or leave different tables.
//   node check-game.mjs         node check-game.mjs times   (clip lengths against the last move of each line)
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,SAY,HANDS,AGAIN,DECK,G:()=>G};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},times=[];
const snap=()=>{const G=structuredClone(T.G());G.hands.forEach(x=>x.sort());G.won.forEach(x=>x.sort());delete G.deck;return JSON.stringify(G)};
const winner=t=>{const lead=t[0][1][0],r=t.map(([p,c])=>c[0]==='s'?100+ +c[1]:c[0]===lead?+c[1]:0);return r.indexOf(Math.max(...r))};
for(const n of [3,4,5]){T.S.n=n;T.S.view='learn';
 for(const H of [T.HANDS(n),T.AGAIN(n)]){must(H.length===n&&new Set(H.flat()).size===40&&H.flat().length===40&&H.flat().every(c=>T.DECK.includes(c)),n+': deck');
  must(H.map(x=>x.length).sort().join()==={3:'13,13,14',4:'10,10,10,10',5:'8,8,8,8,8'}[n],n+': hand sizes')}
 const ends={},order={};
 for(const pick of ['p2','p5'])for(const w of ['play','auto','text']){T.S.pick=pick;T.setWay(w);const id=w+' '+pick,F=T.flow(),say=T.SAY(n);ends[id]={};
  F.forEach((b,i)=>{T.build(i);const where=`${n} ${id} ${b.t}`;let before=structuredClone(T.G());
   for(const part of [b.on,b.a,b.tl]){if(!part)continue;must(part.every((x,j)=>Number.isFinite(x[0])&&typeof x[1]==='function'&&(!j||x[0]>=part[j-1][0])),where+': order '+part.map(x=>x[0]));
    for(const x of part){x[1]();const G=T.G(),all=[...G.deck,...G.hands.flat(),...G.trick.map(x=>x[1]),...G.won.flat()];
     must(all.length===40&&new Set(all).size===40,where+': cards');
     if(G.view===''&&G.trick.length>(before.trick.length||0)){const [p,c]=G.trick.at(-1),l=G.trick[0][1][0],had=[...G.hands[p],c];
      must(c[0]===l||!had.some(x=>x[0]===l),`${where}: ${p} should follow with ${l}`);if(G.trick.length>1)must(p===(G.trick.at(-2)[0]+1)%n,where+': clockwise')}
     if(G.best>=0&&G.trick.length===n)must(G.best===winner(G.trick),where+': wrong winner');
     for(let p=0;p<n;p++)if(G.view===''&&G.won[p].length>before.won[p].length&&before.trick.length)must(before.trick.length===n&&before.trick[winner(before.trick)][0]===p,where+': trick went to the wrong player');
     before=structuredClone(G)}}
   if(w!=='text'){for(const k of [b.s,b.r])if(k)must(say[k],where+': no line '+k);times.push([n,b.s,say[b.s],Math.max(0,...(b.a||[]).map(x=>x[0]))]);if(b.r)times.push([n,b.r,say[b.r],Math.max(0,...b.tl.map(x=>x[0]))])}
   if(b.why){const right=b.tap.filter(k=>!b.why(k));must(right.length===(b.pick?2:1),where+': right answers '+right);for(const k of b.tap)if(b.why(k))must(say[b.why(k)],where+': no reply to '+k);must(say[b.hint],where+': no hint');
    T.build(i);[...(b.on||[]),...(b.a||[])].forEach(x=>x[1]());const G=T.G();if(b.tap[0].startsWith('card'))must([...G.hands[0]].map(c=>'card:'+c).sort().join()===[...b.tap].sort().join(),where+': cards offered are not the hand')}
   T.build(i+1);ends[id][b.t]=snap()});
  order[id]=[...new Set(F.map(b=>b.t))].join()}
 must(new Set(Object.values(order)).size===1,n+': topics differ\n'+Object.values(order).join('\n'));
 for(const t in ends['auto p2']){const v=['p2','p5'].map(p=>new Set(['play','auto','text'].map(w=>ends[w+' '+p][t])));v.forEach(x=>must(x.size===1,`${n}: tables differ after ${t}\n${[...x].join('\n')}`));
  if(t==='complete')must(ends['auto p2'][t].replace(/"won".*?"kit"/,'')===ends['auto p5'][t].replace(/"won".*?"kit"/,''),n+': the two picks do not meet again')}
 console.log(n,'players: legal, and the same in all three modes')}
if(process.argv[2]==='times'){const {execFileSync}=await import('node:child_process'),map=JSON.parse(readFileSync('audio/lines.json')),len={},seen=new Set();
 for(const k in map)len[map[k]]=1000*execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',`audio/${k}.mp3`]);
 for(const [n,k,s,end] of times){const id=k+s+end;if(seen.has(id))continue;seen.add(id);console.log(n,k,'clip',Math.round(len[s]),'estimate',Math.round(49*s.length+322*((s.match(/[,.!?]/g)||[]).length-1)),'last move',Math.round(end),end+300>len[s]?'<< late':'')}
 console.log('Auto, 4 players:',Math.round(T.S&&(T.S.n=4,T.setWay('auto'),T.flow().reduce((t,b)=>t+len[T.SAY(4)[b.s]]+260,0)/1000)),'seconds')}
