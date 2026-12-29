// Replays every step of all three modes without a browser: each flow must cover the same topics,
// keep the game legal (15 cards, 50 coins, right hand sizes), use real narration lines,
// and leave the same table at the start of each chapter's shared topics.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const bad=[];const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,SAY,all,alive,isOut,G:()=>G};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance','console'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(n=>n==='console'?{error:(...x)=>bad.push(x.join(' '))}:any));
const must=(x,m)=>{if(!x)throw new Error(m)};
const legal=w=>{const G=T.G(),c=[...G.deck,...G.hands.flat()],m=[...G.bank,...G.purse.flat()];
 must(new Set(c).size===15&&c.length===15&&!c.includes(undefined),w+': cards');must(new Set(m).size===50&&m.length===50&&!m.includes(undefined),w+': coins');
 for(const t of ['du','as','ca','am','co'])must(G.t.filter(x=>x===t).length===3,w+': three of each');
 for(let p=0;p<6;p++)must(T.isOut(p)===(G.hands[p].length>0&&G.hands[p].every(c=>G.lost.includes(c))),w+': wrongly out');
 must(G.purse.every(p=>p.length<=10),w+': over 10 coins')};
const snap=()=>{const G=T.G(),k=p=>G.hands[p].map(c=>G.t[c]+(G.lost.includes(c)?'x':'')).sort().join();return JSON.stringify([k(0),k(1),G.hands.map(x=>x.length),G.purse.map(x=>x.length),G.deck.length,G.turn])};
for(const n of [2,3,4,5,6]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const pick of ['call','let'])for(const w of ['play','auto','text']){T.S.pick=pick;T.setWay(w);const id=w+' '+pick,F=T.flow(),say=T.SAY(n);ends[id]={};
  F.forEach((b,i)=>{T.build(i);for(const part of [b.pre,b.on,b.a,b.tl]){if(!part)continue;
    must(part.every((x,j)=>Number.isFinite(x[0])&&typeof x[1]==='function'&&(!j||x[0]>=part[j-1][0])),`${n} ${id} ${b.t}: order ${part.map(x=>x[0])}`);
    for(const x of part){x[1]();legal(`${n} ${id} ${b.t}`)}}
   if(w!=='text')for(const k of [b.s,b.r,b.hint,...(b.say||[]).map(x=>x[2])])if(k)must(say[k],`${id}: no line ${k}`);
   ends[id][b.t.split(' ').at(-1)]=snap()});
  order[id]=[...new Set(F.flatMap(b=>b.t.split(' ')))].sort().join()}
 must(new Set(Object.values(order)).size===1,`${n}: topics differ ${JSON.stringify(order,null,1)}`);
 // "what if" scenes may be shown in either order, so compare the real game only
 for(const t of ['coins','turn','income','aid','claim','wrong','exchange','block','spent','double','steal','dukeblock','coup','out','ten','end']){const v=new Set(Object.values(ends).map(e=>e[t]));must(v.size===1,`${n} players, ${t}: tables differ\n${[...v].join('\n')}`)}
 // the hands and coins of you and Sam, as lesson.md lists them
 const PLAN={coins:['am,co','as,ca',2,n===2?1:2],turn:['am,co','as,ca',2,2],income:['am,co','as,ca',3,2],aid:['am,co','as,ca',3,4],claim:['am,co','as,ca',6,4],exchange:['co,du','as,cax',6,4],block:['co,du','as,cax',6,1],steal:['co,du','as,cax',7,0],dukeblock:['co,du','as,cax',7,0],coup:['co,du','asx,cax',0,0],end:['co,du','asx,cax',0,0]};
 for(const t in PLAN){const [y,s,,m]=JSON.parse(ends['auto call'][t]);must(JSON.stringify([y,s,m[0],m[1]])===JSON.stringify(PLAN[t]),`${n} players, ${t}: ${[y,s,m[0],m[1]]} but the plan says ${PLAN[t]}`)}
 must(!bad.length,bad.join('\n'));
 if(n!==4)console.log(n,'ok');else for(const [t,v] of Object.entries(ends['auto call']))console.log(t.padEnd(11),v)}
