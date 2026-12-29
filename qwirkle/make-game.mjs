// Works out the example game for 2, 3 and 4 players: scripted opening turns, then a simple player finishes
// the game legally. Prints GAMES for index.html. Only needed if the opening turns change.
const SHAPES='osdcbx',COLORS='ROYGBP';
const w=s=>s.split(' ');
const HANDS=[w('Gs Go Gx Go Bo Yd'),w('Ro Yo Bc Bd Ob Rx'),w('Px Ox Rs Bs Yc Bb'),w('Ps Pd Rd Gc Yb Ox')];
const DRAWS=[['Rb','Oc','Ps','?','Po','?'],['Oo','?','?','?','?'],['Yx','?','?','?','?'],['Gd','?','Os','?','?']];
const OPEN=[['Gs0,0 Go1,0 Gx2,0','Ro1,1 Yo1,2','Px2,-1 Ox2,-2','Ps3,-1 Pd4,-1'],['Bo1,3','Bc0,3 Bd2,3','Rs0,-1 Bs0,-2','Rd4,-2 Gd4,-3'],['Yd2,2','Oo1,4','Yx2,-3','Os0,-3'],['Po1,5','swap 3']];
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const key=(x,y)=>x+','+y;
const line=(g,x,y,dx,dy)=>{const a=[g.get(key(x,y))];for(let i=1;g.has(key(x+i*dx,y+i*dy));i++)a.push(g.get(key(x+i*dx,y+i*dy)));for(let i=1;g.has(key(x-i*dx,y-i*dy));i++)a.unshift(g.get(key(x-i*dx,y-i*dy)));return a};
const ok=a=>a.length===1||a.length<=6&&new Set(a).size===a.length&&(a.every(t=>t[0]===a[0][0])||a.every(t=>t[1]===a[0][1]));
const fits=(g,t,x,y)=>{if(g.has(key(x,y)))return false;g.set(key(x,y),t);const r=ok(line(g,x,y,1,0))&&ok(line(g,x,y,0,1));g.delete(key(x,y));return r};
const score=(g,ps)=>{let s=0,five=0;const seen=new Set();for(const [,x,y] of ps)for(const [dx,dy] of [[1,0],[0,1]]){let sx=x,sy=y;while(g.has(key(sx-dx,sy-dy))){sx-=dx;sy-=dy}const id=key(sx,sy)+dx;if(seen.has(id))continue;seen.add(id);const l=line(g,x,y,dx,dy).length;if(l>1)s+=l===6?12:l;if(l===5)five++}return [s,five]};
const MAX=+process.argv[2]||13;
function plays(g,hand,out){
 const P=[...g.keys()].map(k=>k.split(',').map(Number)),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);let a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
 const inb=(x,y)=>Math.max(b,x)-Math.min(a,x)<MAX&&Math.max(d,y)-Math.min(c,y)<MAX;
 const F=new Set(P.flatMap(([x,y])=>[key(x+1,y),key(x-1,y),key(x,y+1),key(x,y-1)]).filter(k=>!g.has(k)));
 const seen=new Set();
 const ext=(ps,rest,dir)=>{const id=ps.map(String).sort().join();if(seen.has(id))return;seen.add(id);out.push([ps.map(p=>[...p]),...score(g,ps)]);
  for(const [dx,dy] of dir?[dir]:[[1,0],[0,1]])for(const s of [1,-1]){let [,x,y]=ps[0];while(g.has(key(x,y))){x+=dx*s;y+=dy*s}if(!inb(x,y))continue;
   for(const t of new Set(rest)){if(!ps.every(p=>p[0]!==t&&(p[0][0]===t[0]))&&!ps.every(p=>p[0]!==t&&p[0][1]===t[1]))continue;if(!fits(g,t,x,y))continue;g.set(key(x,y),t);const r=[...rest];r.splice(r.indexOf(t),1);ext([...ps,[t,x,y]],r,[dx,dy]);g.delete(key(x,y))}}};
 for(const k of F){const [x,y]=k.split(',').map(Number);if(!inb(x,y))continue;for(const t of new Set(hand))if(fits(g,t,x,y)){g.set(k,t);const r=[...hand];r.splice(r.indexOf(t),1);ext([[t,x,y]],r,null);g.delete(k)}}
}
function game(n,seed){
 const R=rng(seed),pool=[...COLORS].flatMap(c=>[...SHAPES].flatMap(s=>[c+s,c+s,c+s]));
 const take=t=>{const i=pool.indexOf(t);if(i<0)throw t;pool.splice(i,1);return t};
 const fixed=[];for(let p=0;p<n;p++)HANDS[p].forEach(t=>fixed.push(take(t)));
 // the draws of the opening turns, in the order they happen
 const q=DRAWS.map(d=>[...d]),plan=[];for(let r=0;r<4;r++)for(let p=0;p<n;p++){const m=OPEN[r][p];if(!m||m.startsWith('swap'))continue;if(r===3&&p>0)continue;for(let k=0;k<w(m).length;k++)plan.push(q[p].shift())}
 plan.filter(t=>t!=='?').forEach(take);for(let i=pool.length-1;i;i--){const j=Math.floor(R()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 // your unplanned early draws must not add another right answer to the first choice
 const deck=[...fixed,...plan.map(t=>t==='?'?pool.pop():t),...pool],bag=[...deck];
 const hand=Array.from({length:n},()=>bag.splice(0,6)),g=new Map(),pts=Array(n).fill(0),moves=[];
 for(let turn=0;turn<200;turn++){const p=turn%n,r=Math.floor(turn/n);let m=OPEN[r]?.[p];
  if(m?.startsWith('swap')){const out=hand[p].splice(0,3);moves.push('swap '+out.join(' '));hand[p].push(...bag.splice(0,3));bag.push(...out);continue}
  let ps;
  if(m)ps=w(m).map(s=>[s.slice(0,2),...s.slice(2).split(',').map(Number)]);
  else{const all=[];plays(g,hand[p],all);if(!all.length)return null;ps=all.map(a=>[a[1]-a[2]*5+R()*2+(bag.length?0:a[0].length*2),a[0]]).sort((a,b)=>b[0]-a[0])[0][1]}
  for(const [t,x,y] of ps){const i=hand[p].indexOf(t);if(i<0)throw new Error(n+' '+t+' not in hand '+p+' turn '+turn+' '+hand[p]);hand[p].splice(i,1);g.set(key(x,y),t)}
  if(m&&g.size>ps.length&&!ps.some(([,x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g.has(key(x+a,y+b))&&!ps.some(q=>q[1]===x+a&&q[2]===y+b))))throw new Error(n+' not connected '+m);
  const s=score(g,ps)[0];pts[p]+=s;moves.push(ps.map(([t,x,y])=>t+x+','+y).join(' '));
  if(!bag.length&&!hand[p].length){return {n,seed,deck,moves,pts:pts.map((v,i)=>v+(i===p?6:0)),last:p,lastN:ps.length,s,left:hand.map(h=>h.length),g}}
  hand[p].push(...bag.splice(0,6-hand[p].length));
 }return null}
const out={};
for(const n of process.argv[4]?[+process.argv[4]]:[2,3,4]){let best;for(let s=1;s<=(+process.argv[3]||400);s++){let r;r=game(n,s);if(!r||r.last||r.lastN!==1||r.pts.slice(1).some(v=>v>=r.pts[0]))continue;
  const K=[...r.g.keys()].map(k=>k.split(',').map(Number)),W=Math.max(...K.map(k=>k[0]))-Math.min(...K.map(k=>k[0]))+1,H=Math.max(...K.map(k=>k[1]))-Math.min(...K.map(k=>k[1]))+1;
  const v=W*3+H*3+r.moves.length*.2+(r.s<3?4:0)-Math.min(12,r.pts[0]-6-Math.max(...r.pts.slice(1)))*.3;if(!best||v<best.v)best={...r,v,W,H}}
 if(!best){console.error(n,'none');continue}
 console.error(n,best.seed,best.W+'x'+best.H,best.moves.length,'turns',best.pts,'last',best.s,'left',best.left);out[n]=best}
console.log('const GAMES={'+Object.values(out).map(b=>`\n${b.n}:{deck:'${b.deck.join('')}',\n turns:'${b.moves.join('/')}'}`).join(',')+'};');
