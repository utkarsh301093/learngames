// Replays the example rounds in index.html for 2 to 6 players and stops on anything illegal.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf('const DECK='),h.indexOf('/* end of game */'));
const {DECK,ROUNDS,ENDS,NEED,stackFor}=new Function(b+';return{DECK,ROUNDS,ENDS,NEED,stackFor}')();
const must=(x,m)=>{if(!x)throw new Error(m)},same=(a,b)=>[...a].sort((x,y)=>x-y).join()===[...b].sort((x,y)=>x-y).join();
must(NEED.slice(2).join()==='6,5,4,3,3','tokens to win');must(DECK.length===21,'21 cards');
// what you play on each of your turns, and what Sam must be holding when it is used on Sam
const MINE=[[[2,3],[1,3]],[[4],[3,5]],[[5,4],[2,9],[5,9]],[[6],[7,8],[8]]];
for(const n of [2,3,4,5,6]){ROUNDS.forEach((r,k)=>{const d=stackFor(k,n),w=`round ${k+1}, ${n} players: `;must(same(d,DECK),w+'cards');
  d.shift();if(n===2)d.splice(0,3);const hand=[];for(let i=1;i<=n;i++)hand[i%n]=[d.shift()];must(d.length===21-1-(n===2?3:0)-n,w+'deck size');
  const safe=new Set,out=new Set;
  MINE[k].forEach(([v,sam],t)=>{safe.delete(0);must(d.length,w+'deck ran out');hand[0].push(d.shift());
   must(hand[0].includes(v),w+`turn ${t+1}: you don't have ${v}, only ${hand[0]}`);if(hand[0].includes(8)&&(hand[0].includes(5)||hand[0].includes(7)))must(v===8,w+'Countess has to be played');
   hand[0].splice(hand[0].indexOf(v),1);if(sam!==undefined){must(!safe.has(1),w+'Sam is protected');must(hand[1].length===1&&hand[1][0]===sam,w+`Sam should have ${sam}, has ${hand[1]}`)}
   if(v===4)safe.add(0);if(v===1||v===3||v===5&&sam===9)out.add(1);
   if(v===3)must(hand[0][0]>hand[1][0],w+'Baron');
   if(v===5&&sam!==9){hand[1]=[d.shift()]}
   if(v===6){hand[0].push(d.shift(),d.shift());must(same(hand[0],[7,5,2]),w+'Chancellor cards '+hand[0]);hand[0]=[7];d.push(5,2)}
   if(v===7)[hand[0],hand[1]]=[hand[1],hand[0]];
   if(t===MINE[k].length-1)return;
   for(let p=1;p<n;p++){safe.delete(p);must(d.length,w+'deck ran out');const c=d.shift();must([0,1,2,4].includes(c),w+`seat ${p} draws ${c}`);if(c===4)safe.add(p)}
   must(d.length,w+'the round would already be over')});
 });
 const e=ENDS[n],all=[e.aside,...(e.ups||[]),...e.pile.flat(),...e.hand.filter(x=>x!==null),0];must(same(all,DECK),n+': last round cards');
 const alive=e.hand.map((v,p)=>v===null?-1:p).filter(p=>p>=0);must(e.hand[0]===8&&alive.every(p=>!p||e.hand[p]<8),n+': the Countess wins');must(!alive.some(p=>e.pile[p].includes(0)||e.hand[p]===0),n+': no other Spy still in');
 console.log(n,'players: all rounds are legal')}
// The last round was really played: deck, first player, and every turn as player, card, target, name.
const LOGS={
2:['530911746122811160543',0,'0,7,1 1,4,0 0,1, 1,1,0,3 0,6,1 1,1,0,3 0,1,1,4 1,1,0,3 0,6,1 1,4,0 0,3, 1,1,0,5 0,2,1 1,2,0'],
3:['912761154120186150343',1,'1,1,0,9 2,2,1 0,7,1 1,5,0 2,1,1,4 0,4,1 1,1,2,4 2,1,1,9 0,2,1 1,6,2 2,1,0,3 0,3,2 1,4,0 0,3, 1,1,0,0'],
4:['015316167484250391121',0,'0,1,3,0 1,5,2 2,7,0 3,4,0 0,6,2 1,1,2,4 2,6,0 3,1,2,9 0,1,1,0 1,2,3 3,1,1,8 0,4,3 1,2,3 3,1,1,0'],
5:['111352190586764014321',1,'1,1,0,0 2,1,3,3 4,5,4 0,2,4 1,1,4,6 2,7,4 4,6,1 0,1,1,2 1,4,0 2,5,4 0,2,2 1,1,2,0 2,4,1'],
6:['982410166021514537131',0,'0,6,1 1,2,3 2,1,3,4 3,1,4,0 5,1,2,4 0,4,1 1,2,3 3,5,3 5,1,3,8 0,3,3 1,1,5,6 5,1,0,5']};
for(const n in LOGS){const [D,start,L]=LOGS[n],d=[...D].map(Number),N=+n;must(same(d,DECK),n+': cards');const aside=d.shift(),ups=N===2?d.splice(0,3):[],hand=[],pile=Array.from({length:N},()=>[]),out=new Set,safe=new Set;
 for(let i=0;i<N;i++)hand[(start+i)%N]=d.shift();let t=start;const ko=p=>{out.add(p);pile[p].push(hand[p]);hand[p]=null};
 for(const x of L.split(' ')){const [p,c,q,g]=x.split(',').map(v=>v===''?null:+v),w=`${n} players, ${x}: `;while(out.has(t))t=(t+1)%N;must(p===t,w+'turn order');safe.delete(p);
  const two=[hand[p],d.shift()];must(two.includes(c),w+'card');if(two.includes(8)&&(two.includes(5)||two.includes(7)))must(c===8,w+'Countess');must(c!==9,w+'Princess');two.splice(two.indexOf(c),1);hand[p]=two[0];pile[p].push(c);
  const can=[...hand.keys()].filter(i=>i!==p&&!out.has(i)&&!safe.has(i));
  if([1,2,3,7].includes(c)){must(q===null?!can.length:can.includes(q),w+'target');if(q!==null){if(c===1){must(g!==1,w+'Guard');if(hand[q]===g)ko(q)}if(c===3){if(hand[q]<hand[p])ko(q);else if(hand[q]>hand[p])ko(p)}if(c===7)[hand[p],hand[q]]=[hand[q],hand[p]]}}
  if(c===4)safe.add(p);if(c===5){must(q===p||can.includes(q),w+'target');if(hand[q]===9)ko(q);else{pile[q].push(hand[q]);hand[q]=d.length?d.shift():aside}}
  if(c===6){const m=[hand[p],...d.splice(0,2)].sort((a,b)=>b-a);hand[p]=m.shift();d.push(...m)}
  must(N-out.size>1&&d.length,w+'the round is over');t=(t+1)%N}
 while(out.has(t))t=(t+1)%N;const e=ENDS[n];must(t===0&&d.join()==='0',n+': your turn, one Spy left');
 must(JSON.stringify([e.pile,e.hand,e.aside,e.ups||[]])===JSON.stringify([pile,hand,aside,ups]),n+': last round differs\n'+JSON.stringify([pile,hand,aside,ups]))}
console.log('the last round can really be reached, for every player count');
