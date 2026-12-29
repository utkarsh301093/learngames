// Replays Age I of the example game for 3 to 7 players and stops on anything illegal.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf('const seated='),h.indexOf('/* ===',h.indexOf('const seated=')))+h.slice(h.indexOf('const CARD='),h.indexOf('const info='))+h.slice(h.indexOf('const START='),h.indexOf('const MON='))+h.slice(h.indexOf('const PLAN='),h.indexOf('/* end of game */'));
const {seated,CARD,LATE,START,seq,bare,handsFor,fights,SHIELDS,END,HAND2,AGE2}=new Function(b+';return{seated,CARD,LATE,START,seq,bare,handsFor,fights,SHIELDS,END,HAND2,AGE2}')();
const must=(x,m)=>{if(!x)throw new Error(m)};
const makes=(who,built)=>[START[who],...built.flatMap(t=>/brown|grey/.test(CARD[t][1])?(CARD[t][2].includes('/')?[CARD[t][2]]:[...CARD[t][2]]):[])];
const pays=(cost,src)=>!cost||src.some((s,i)=>s.includes(cost[0])&&pays(cost.slice(1),src.filter((_,j)=>j!==i))); // each symbol once
for(const n of [3,4,5,6,7]){
 const W=seated(n);let H=handsFor(n);
 const all=H.flat().sort().join(),want=Object.entries(CARD).flatMap(([t,c])=>c[6].filter(m=>m<=n).map(()=>t)).sort().join();
 must(H.flat().length===7*n&&all===want,`${n}: not the right cards\n${all}\n${want}`);
 const built=W.map(()=>[]),coins=W.map(()=>3);
 for(let t=0;t<6;t++){
  must(H.every(x=>x.length===7-t),`${n}: hand sizes`);const before=built.map(x=>[...x]),had=[...coins];
  W.forEach((w,p)=>{const a=seq(w)[t],c=bare(a),i=H[p].indexOf(c);must(i>=0,`${n}: ${w} has no ${c} on turn ${t+1}`);H[p].splice(i,1);
   if(a[0]==='-'){coins[p]+=3;return}
   const src=makes(w,before[p]);
   if(a[0]==='^'){must(pays('ws',src),`${w}: Wonder stage`);return}
   must(!before[p].includes(c),`${w} already has ${c}`);const cost=CARD[c][3];let owe=0;
   if(cost==='$')owe=1;else if(!pays(cost,src)){must(w==='You'&&c==='GT',`${n}: ${w} can't pay for ${c}`);
    must(makes('Sam',before[1]).includes('c'),'Sam has no clay');must(!makes('Mia',before[n-1]).some(x=>x.includes('c')),'Mia has clay too');owe=2;coins[1]+=2}
   must(had[p]>=owe,`${w}: coins`);coins[p]-=owe;if(CARD[c][2].startsWith('co'))coins[p]+=+CARD[c][2].slice(2);built[p].push(c)});
  if(t===3)must(had[0]<2,'the Workshop could have been bought');
  H.unshift(H.pop())}
 const sh=built.map(x=>x.filter(t=>CARD[t][1]==='red').length),F=fights(sh,1);
 must(sh[0]===1&&F[0][0]===-1&&F[0][1]===1,`${n}: the battle`);
 W.forEach((w,p)=>{const a=p?AGE2[p]:'AQ';must(!built[p].includes(a),'copy');if(p)must(coins[p]>=1,`${w} has no coin for Age II`)});
 const free=HAND2.filter(t=>!LATE[t][3]||built[0].some(b=>CARD[b][4]&&CARD[b][4]===LATE[t][5]));must(free.join()==='AQ',`${n}: free cards ${free}`);
 must(!HAND2.some(t=>t!=='AQ'&&t!=='SW'&&pays(LATE[t][3],makes('You',built[0]))),'another card is payable without coins');
 const fs=[F,fights(W.map(w=>SHIELDS[2][w]),3),fights(W.map(w=>SHIELDS[3][w]),5)],tot=W.map((w,p)=>END[w].reduce((s,v,i)=>s+(i===1?v/3|0:i===2?0:v),0)+fs.reduce((s,f)=>s+f[p][0]+f[p][1],0));
 must(tot.every((v,p)=>!p||v<tot[0]),`${n}: you should win ${tot}`);
 console.log(`${n} players: legal. Coins ${coins.join(' ')} | shields ${sh.join(' ')} | totals ${tot.join(' ')}`)}
