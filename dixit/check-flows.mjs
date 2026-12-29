// Checks the example game and that all three modes agree, for every player count and every choice.
//   node check-flows.mjs
import {readFileSync} from 'node:fs';
const html=readFileSync('index.html','utf8'),js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const el=()=>new Proxy(function(){},{get:(t,k)=>k==='dataset'||k==='style'?{}:k==='classList'?{add(){},toggle(){},remove(){}}:k==='clientWidth'?0:k===Symbol.toPrimitive?()=>'':el(),set:()=>true,apply:()=>el()});
const hook=`\n;globalThis.T={S,TEXT,AUDIO,V,fresh,all,points,ORDER1,ORDER2,VOTES1,VOTES2,ownSlots,SIX,FITS,PICK,setWay,MIA,LAST,get G(){return G}};`;
const cut=js[1].slice(0,js[1].indexOf('/* ================= voice')).replace(/^\s*\{/,'')+hook;
const document={querySelector:el,createElement:el,querySelectorAll:()=>[]};
new Function('document','window','globalThis','ResizeObserver','requestAnimationFrame',js[0]+cut)(document,{},globalThis,class{observe(){}},()=>{});
const {S}=T;let bad=0,runs=0;const no=(m)=>{bad++;console.log('PROBLEM',S.n,S.play+'',S.vote,m)};
const snap=()=>{const G=T.G;return JSON.stringify([G.hand.slice(0,S.n).map(h=>[...h].sort()),[...G.slot],[...G.stack].sort(),[...G.disc].sort(),G.votes,G.pts,G.gain,G.teller,G.clue])};
function legal(where){const G=T.G,l=[...G.hand.flat(),...G.pile,...G.stack,...G.slot,...G.disc];
 if(l.length!==84||new Set(l).size!==84)no(where+': cards lost or doubled '+l.length);
 if(l.some(x=>!(x>=0)))no(where+': unknown card');
 if(G.slot.some(x=>x>23))no(where+': a card with no picture is face up');
 if(G.order.length)for(const p in G.votes)if(!G.view&&G.order[G.votes[p]]===+p||+p===G.teller)no(where+': illegal vote by '+p);}
for(S.n=3;S.n<=8;S.n++)for(const a of T.FITS)for(const b of S.n===3?T.FITS.filter(x=>x!==a):[T.FITS.find(x=>x!==a)]){S.play=[a,b];
 T.setWay('text');for(let v=0;v<(S.n===3?5:S.n);v++){if(T.ownSlots().includes(v))continue;S.vote=v;
  const end={};
  for(const w of ['text','play','auto']){T.setWay(w);runs++;if(w==='auto'&&(v!==2||a!=='clocks'||S.n===3&&b!=='dandelion'))continue;
   const f=w==='text'?T.TEXT():T.AUDIO();T.fresh();end[w]={};const topics=[];
   for(const s of f){T.all(s.on||[]);T.all(s.a||[]);T.all(s.tl||[]);legal(w+' '+s.t);T.all(s.out||[]);for(const t of s.t.split(' ')){topics.push(t);end[w][t]=snap()}
    if(s.t==='refill'||s.t==='first')for(let p=0;p<S.n;p++)if(T.G.hand[p].length!==T.SIX())no(w+' '+s.t+': hand of '+p+' is '+T.G.hand[p].length);
    if(s.t==='move'){const V1=T.VOTES1(),at=T.G.order[2];if(at!==T.MIA())no('Mia not number 3');const hits=Object.values(V1).filter(x=>x===2).length;if(!hits||hits===S.n-1)no('round 1 is all or nobody')}
    if(s.t==='score2'){if(T.G.order[3]!==0||T.G.gain[0]!==3)no('round 2 score');const L=T.LAST();for(let p=0;p<S.n;p++)if(L[p]<T.G.pts[p])no('points go down')}}
   end[w].topics=[...new Set(topics)].join()}
  for(const w of ['play','auto'])if(end[w])for(const t in end.text)if(end.text[t]!==end[w][t]&&!['deal','goal','goal2','goal3','ready'].includes(t))no(`${w} differs from text after ${t}\n  ${end.text[t]}\n  ${end[w][t]}`);
 }}
console.log(runs+' runs, '+bad+' problems');process.exit(bad?1:0);
