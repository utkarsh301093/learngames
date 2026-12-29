// Replays the example round in index.html for 2 to 8 players and stops on anything illegal.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),b=h.slice(h.indexOf('const GAMES={'),h.indexOf('/* end of game */'));
const {GAMES,LATER}=new Function(b+';return{GAMES,LATER}')(),P=x=>parseInt(x,12);
const must=(x,m)=>{if(!x)throw new Error(m)};
for(const n of [2,3,4,5,6,7,8]){
 const g=GAMES[n],D=[...g.deck].map(c=>c.charCodeAt(0)-99),moves=g.moves.split(' ');
 for(let v=-2;v<=12;v++)must(D.filter(x=>x===v).length===(v===-2?5:v===0?15:10),`${n}: number of ${v}s`);must(D.length===150,'150 cards');
 const deck=[...D],grid=Array.from({length:n},()=>[]);
 for(let i=0;i<12*n;i++)grid[(i+1)%n].push({v:deck.shift(),up:false});
 const disc=[{v:deck.shift(),up:true}];
 const pairs=g.flips.split(' ').map((f,p)=>[...f].map(P).reduce((s,x)=>{must(!grid[p][x].up,'two different cards');grid[p][x].up=true;return s+grid[p][x].v},0));
 must(pairs[0]===16&&pairs.slice(1).every(x=>x<16),`${n}: you go first (${pairs})`);
 must(moves.length===11*n,`${n}: number of turns`);let ended=-1;
 moves.forEach((m,k)=>{const p=k%n,G=grid[p],s=P(m[2]);must(G[s],`${n}: turn ${k} uses an empty space`);must(ended<0||p!==ended,'no extra turn for the player who ended');
  let c;if(m[0]==='t')c=disc.pop();else{must(deck.length,`${n}: draw pile ran out`);c={v:deck.shift()}}c.up=true;
  if(m[1]==='s'){const old=G[s];old.up=true;disc.push(old);G[s]=c}
  else{must(m[0]==='d','a card taken from the discard pile must be swapped');must(!G[s].up,'turn up a face-down card');disc.push(c);G[s].up=true}
  for(let i=0;i<12;i+=3){const q=G.slice(i,i+3);if(q.every(x=>x?.up&&x.v===q[0].v)){must(i===(s/3|0)*3,'only the changed column can match');for(let j=i;j<i+3;j++){disc.push(G[j]);G[j]=null}}}
  if(G.every(x=>!x||x.up)&&ended<0){ended=p;must(p===0&&k===10*n,`${n}: player ${p} ended the round on turn ${k}`)}});
 must(ended===0,'you end the round');must(150===deck.length+disc.length+grid.flat().filter(Boolean).length,'150 cards on the table');
 for(const G of grid)for(let i=0;i<12;i+=3){const q=G.slice(i,i+3);must(!q.every(x=>x&&x.v===q[0].v),`${n}: a column matches at the reveal, and the lesson doesn't clear it`)}
 const sum=grid.map(G=>G.reduce((a,x)=>a+(x?x.v:0),0));must(sum[0]===12&&sum[1]===9&&sum.slice(2).every(x=>x>9),`${n}: scores ${sum}`);
 const one=sum.map((x,p)=>p?x:24),t=r=>one.map((x,p)=>x+LATER[p].slice(0,r).reduce((a,b)=>a+b,0));
 must(Math.max(...t(3))<100,`${n}: the game would end early (${t(3)})`);must(Math.max(...t(4))>=100,'someone reaches 100');must(t(4).slice(1).every(x=>x>t(4)[0]),`${n}: you win (${t(4)})`);
 console.log(`${n} players: pairs ${pairs} | round 1 ${sum} | draw pile left ${deck.length} | final ${t(4)}`)}
console.log('The example game is legal for 2 to 8 players.');
