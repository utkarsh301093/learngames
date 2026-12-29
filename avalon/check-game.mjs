// Checks that the example game in index.html is legal for 5 to 10 players: sides, team sizes, votes, cards and leaders.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),[a,b]=[...h.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:any,apply:()=>any,construct:()=>any,set:()=>true});
const code=a+b.replace(/hotApi\?\.ready\?[^\n]*\n/,'return {S,setWay,build,flow,SAY,SIZE,EVIL,DEALS,evilOf,cardOf,TEAM1,TEAM2,TEAM3,VOTE1,VOTE2,VOTE3,R,G:()=>G};\n').replace(/^\{/,'');
const names=['document','window','Audio','ResizeObserver','addEventListener','setTimeout','requestAnimationFrame','performance'];
const T=new Function(...names,code.slice(0,code.lastIndexOf('}')))(...names.map(()=>any)),must=(x,m)=>{if(!x)throw new Error(m)};
// from the rulebook, typed in separately from the page
const size={5:'23233',6:'23434',7:'23344',8:'34455',9:'34455',10:'34455'},good={5:3,6:4,7:4,8:5,9:6,10:6};
for(let n=5;n<11;n++){T.S.n=n;const seats=[...Array(n).keys()],yes=v=>Object.values(v).filter(c=>c==='a').length;
 must(T.SIZE[n].join('')===size[n]&&n-T.EVIL[n]===good[n],n+': numbers');
 for(const d of ['demo','game']){const e=T.evilOf(d),cards=seats.map(p=>T.cardOf(d,p));must(e.every(p=>p<n)&&!e.includes(T.DEALS[d].merlin),d+': sides');
  must(new Set(cards).size===n&&cards.filter(c=>c<6).length===good[n]&&cards.filter(c=>c===0||c===6).length===2,`${n} ${d}: cards`)}
 [[T.TEAM1(),0],[T.TEAM2(),1],[T.TEAM3(),1]].forEach(([t,q])=>must(t.length===T.SIZE[n][q]&&new Set(t).size===t.length&&t.every(p=>p<n),`${n}: team ${t}`));
 for(const v of ['Approve','Reject']){T.S.vote=v;must(yes(T.VOTE1())>n/2,n+': vote 1 passes')}
 must(yes(T.VOTE2())<=n/2&&(n%2||yes(T.VOTE2())===n/2),n+': vote 2 is rejected, by a tie when even');must(yes(T.VOTE3())>n/2,n+': vote 3 passes');
 const evil=T.evilOf('game');for(const l of ['Success','Fail'])for(const w of ['play','auto','text']){T.S.leo=l;T.setWay(w);const F=T.flow();
  F.forEach((x,i)=>{T.build(i+1);const G=T.G(),f=Object.entries(G.plays).filter(([,c])=>c==='F').map(x=>+x[0]);must(f.every(p=>evil.includes(p)),`${n}: a Good player played Fail`);must(G.team.length<=5&&G.crown<n,'pieces')});
  // the leader token moves clockwise one seat after every quest and every rejected team: Sam, Mia, Leo, Ana
  const lead=t=>{T.build(F.findLastIndex(x=>x.t.split(' ').includes(t))+1);return T.G().crown};
  must(['tokens','score','reject'].map(lead).join()==='1,2,3',n+': leaders');T.build(F.length);
  const r=T.R();must(r.filter(x=>x==='S').length===3&&r[4]==='S'&&(n<7||r[3]==='S')&&(r[1]==='S')===(l==='Success'),'results');must(T.G().res.join('')===r.join(''),'final board')}
 console.log(n,'players: legal')}
