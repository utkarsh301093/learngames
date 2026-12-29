// Replays the demo game in index.html for every player count and choice, and stops on any illegal move.
//   node check-game.mjs
import {readFileSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
const {BOARD,GAME}=new Function(html.slice(html.indexOf('const BOARD='),html.indexOf('/* end of game */'))+';return{BOARD,GAME}')();
const bad=m=>{throw Error(m)},ct={};BOARD.forEach(x=>ct[x]=(ct[x]||0)+1);
if(BOARD.length!==100||ct.FR!==4||Object.keys(ct).length!==49||Object.entries(ct).some(([k,v])=>k!=='FR'&&v!==2))bad('board');
const wins=[];for(let r=0;r<10;r++)for(let c=0;c<10;c++)for(const[a,b]of[[0,1],[1,0],[1,1],[1,-1]]){const w=[0,1,2,3,4].map(k=>[r+a*k,c+b*k]);if(w.every(([x,y])=>x<10&&y>=0&&y<10))wins.push(w.map(([x,y])=>x*10+y))}
let games=0;
for(const n of[2,3,4,6,8])for(const first of[33,11])for(const take of[71,72,73,74]){
 const g=GAME(n,first,take),on={},seen={},made=[],hand=g.mine.slice(0,g.k);let q=g.k;
 const say=`${n} players, first ${first}, take ${take}: `;
 for(const x of g.turns){
  if(x.p!==x.t%n||x.c!==x.p%g.C)bad(say+'turn order');
  if(!x.p){
   if(x.t===24){ // the dead card goes first
    if(BOARD.some((b,i)=>b==='8H'&&on[i]==null))bad(say+'8H is not dead');
    hand.splice(hand.indexOf('8H'),1);seen['8H']=(seen['8H']||0)+1;hand.push(g.mine[q++])}
   const i=hand.indexOf(x.card);if(i<0)bad(say+`turn ${x.t}: ${x.card} not in hand ${hand}`);hand.splice(i,1)}
  if((seen[x.card]=(seen[x.card]||0)+1)>2)bad(say+'third '+x.card);
  if(x.take!=null){if(on[x.take]!==1||made.some(m=>m.c===1&&m.w.includes(x.take)))bad(say+'take');delete on[x.take]}
  else{if(on[x.cell]!=null||BOARD[x.cell]==='FR')bad(say+'space '+x.cell+' turn '+x.t);
   if(!/^J[DC]/.test(x.card)&&BOARD[x.cell]!==x.card)bad(say+'wrong space');
   on[x.cell]=x.c;
   for(const w of wins)if(w.includes(x.cell)&&w.every(i=>on[i]===x.c||BOARD[i]==='FR'))made.push({c:x.c,w,t:x.t})}
  if(!x.p)hand.push(g.mine[q++]);
  if(hand.length!==g.k&&x.t<Math.max(...g.turns.map(y=>y.t)))bad(say+'hand size');
  const all={...seen};hand.filter(Boolean).forEach(c=>{all[c]=(all[c]||0)+1;if(all[c]>2)bad(say+'too many '+c+' at '+x.t)})}
 const got=made.map(m=>`${m.c}@${m.t}:${m.w}`).join(' '),want=g.C===3?`0@${g.at.wild}:42,43,44,45,46`:null;
 if(want?got!==want:made.length!==3||made[0].c!==1||made[1].t!==g.at.wild||made[2].t!==g.at.win||made.slice(1).some(m=>m.c))bad(say+'sequences '+got);
 games++}
console.log(`${games} games legal`);
