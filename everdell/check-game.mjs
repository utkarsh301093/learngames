// Plays every step of all three modes without a browser, for 2 to 4 players. Stops on an illegal move,
// a missing line, a topic missing from one mode, or modes that leave different tables after a topic.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,offer,SAY,fresh,G:()=>G,hot:()=>hot,CARD,SPACES,EVENTS,END,spaces,type};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any));
const must=(x,m)=>{if(!x)throw new Error(m)},{CARD,SPACES,EVENTS,type}=T,sorted=x=>[...x].sort().join('');
const held=G=>sorted(G.toks.filter(t=>t.at==='me').map(t=>t.k)),paid=G=>G.toks.filter(t=>t.at==='gone').map(t=>t.k);
const snap=()=>{const G=T.G();return JSON.stringify([G.hand,G.meadow,[...G.disc].sort(),G.mine,G.occ,held(G),G.pts,G.men,G.ev,G.evMine,G.fo,G.sp,G.cur,G.season,G.sheet,G.cam,G.city,G.kit,G.nohand,G.demo,G.look,G.full,G.other,G.sam])};
const less=(a,b)=>{const l=[...a];b.forEach(x=>l.splice(l.indexOf(x),1));return l};
for(const n of [2,3,4]){T.S.n=n;T.S.view='learn';const ends={},order={};
 for(const w of ['play','auto','text']){T.setWay(w);const F=T.flow(),say=T.SAY(n);ends[w]={};T.fresh();let before=[],seasons=[];
  F.forEach(s=>{const lists=w==='text'?[s.on,s.tl]:[s.a,s.tl];
   for(const l of lists)if(l){must(l.every(x=>Number.isFinite(x[0])&&typeof x[1]==='function'),`${w} ${s.t}: timeline`);if(w!=='text')must(l.every((x,j)=>!j||x[0]>=l[j-1][0]),`${n} ${w} ${s.t}: moves out of order ${l.map(x=>x[0])}`);
    for(const [,f] of [...l].sort((x,y)=>x[0]-y[0])){const G0=T.G(),mine=[...G0.mine],occ=G0.occ,men=JSON.stringify(G0.men),sea=G0.season;f();const G=T.G();
     if(G!==G0){before=paid(G);continue}if(s.t==='goal')continue;
     if(G.mine.length>mine.length){const t=G.mine.at(-1),[,kind,,c,,,u]=CARD[type(t)],got=sorted(less(paid(G),before)),free=kind==='R'&&mine.some(m=>CARD[type(m)][4].includes(CARD[type(t)][0]))&&!occ;
      must(got===sorted(c)||free&&!got||G.other&&got===sorted(c.slice(3)),`${n} ${w} ${t}: paid ${got} for ${c}`);must(!u||!mine.some(m=>type(m)===type(t)),t+' is Unique');must(T.spaces().length<=15,'city is full');must(G.cur===0,`${t}: not your turn`);before=paid(G)}
     if(JSON.stringify(G.men)!==men&&G.men[0].join()!==JSON.parse(men)[0].join()){for(const to of G.men[0]){if(to[0]==='J')must(G.season==='autumn','journey before autumn');if(to[0]==='E'){const e=EVENTS[+to[2]];must(G.mine.filter(m=>CARD[type(m)][2]===e[1].toLowerCase()).length>=e[2],'event not met')}}}
     if(G.season!==sea)seasons.push(G.season);
     must(G.hand.length<=8,'hand limit');const all=[...G.hand,...G.meadow.filter(Boolean),...G.disc,...G.mine];must(new Set(all).size===all.length,`${s.t}: a card is in two places`)}}
   for(const k of [s.s,s.r,s.hint,...Object.values(s.also||{})])if(w!=='text'&&k)must(say[k],`${w}: no line ${k}`);
   ends[w][s.t]=snap()});
  must(seasons.join()==='winter,spring,summer,autumn,',`${w}: seasons ${seasons}`);
  F.forEach((s,i)=>{T.build(i+1);if(!F[i+1]||F[i+1].t!==s.t)must(snap()===ends[w][s.t],`${w} ${s.t}: rebuilding differs`);
   if(s.tap){T.build(i);[...((w==='text'?s.on:s.a)||[])].sort((x,y)=>x[0]-y[0]).forEach(x=>x[1]());T.offer(s);const ids=T.hot().map(x=>x.id),G=T.G();must(ids.includes(s.tap),`${w} ${s.t}: nothing to tap`);must(Object.keys(s.also||{}).every(k=>ids.includes(k)),`${w} ${s.t}: a wrong answer is missing`);
    // every wrong answer really is wrong, and every choice on the table is offered
    const have=held(G),can=t=>{const l=[...have];return [...CARD[type(t)][3]].every(k=>{const i=l.indexOf(k);return i>=0&&l.splice(i,1)})||CARD[type(t)][1]==='R'&&!G.occ&&G.mine.some(m=>CARD[type(m)][4].includes(CARD[type(t)][0]))};
    if(s.t==='free'||s.t==='meadow'){const from=s.t==='free'?G.hand:G.meadow;must(sorted(from)===sorted(ids),`${s.t}: choices ${ids} but shown ${from}`);must(from.filter(can).join()===s.tap,`${s.t}: ${from.filter(can)} can be played`)}
    if(s.t==='events'){const ok=EVENTS.map((e,i)=>G.mine.filter(m=>CARD[type(m)][2]===e[1].toLowerCase()).length>=e[2]?'E'+i:'').filter(Boolean);must(ok.join()===s.tap,'events you can claim: '+ok)}}});
  order[w]=[...new Set(F.map(s=>s.t))].join()}
 must(order.play===order.auto&&order.auto===order.text,`${n}: topics differ\n${Object.values(order).join('\n')}`);
 for(const w of ['auto','text'])for(const t in ends[w])must(ends[w][t]===ends.play[t],`${n}: ${w} and play differ after ${t}\n${ends[w][t]}\n${ends.play[t]}`);
 // the final score matches the table
 const G=T.G(),E=T.END,events=G.evMine>=0?1:0,want=[G.mine.reduce((s,t)=>s+CARD[type(t)][5],0),G.pts,3+events,4,EVENTS[G.evMine][2]&&3];must(want.join()===E.You.join(),`your score: ${want} but shown ${E.You}`);
 const tot=Object.fromEntries(Object.entries(E).map(([k,v])=>[k,v.reduce((a,b)=>a+b)]));must(Object.entries(tot).every(([k,v])=>k==='You'||v<tot.You),'you should win')}
console.log('legal, and the same in all three modes, for 2 to 4 players');
