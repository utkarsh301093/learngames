// Plays the example game and every lesson in index.html without a browser, for 2, 3 and 4 players and all three modes.
// Stops on an illegal move, a wrong score, a choice with the wrong number of legal answers, or a missing line.
//   node check-game.mjs
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),cut=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b));
const errs=[];console.error=(...x)=>errs.push(x.join(' '));
const X=new Function('const S={n:3,mode:"text",hands:true,i:0};'+cut('const SAY=','/* end of narration */')+cut('const NAMES=','/* end of game */')+cut('let G,hot=[]','let live=false')+cut('/* ================= shared moves','/* end of lessons */')+';return{S,SAY,TEXT,AUDIO,V,fresh,TILES,START,YOURS,OFFER,FILL,ROUND,LAST,LASTFILL,FINAL,POINTS,HK,near,edge,groups,bonus,totals,axial,G:()=>G}')();
const out=m=>{process.stdout.write('PROBLEM: '+m+'\n');process.exit(1)},must=(x,m)=>x||out(m),{S,TILES}=X;
// the finished landscape, scored from the rules of the five A cards
const land=[...X.START],on={};
for(const [t,k,c] of X.YOURS){must(X.near(t).some(d=>land.includes(d)),t+' touches nothing');must(!land.includes(t),t+' twice');land.push(t);
 const ok=land.filter(d=>!on[d]&&TILES[d][2].split(' ').includes(k));if(c){must(ok.includes(c),`${k} can’t go on ${c}`);on[c]=k}else must(!ok.length,k+' would fit on '+ok)}
must(land.length===23&&X.YOURS.length===20,'20 turns, 23 tiles');
for(const id in TILES){const [t,,w]=TILES[id];must(t.length===1?w.split(' ').length===1:[2,3].includes(w.split(' ').length),id+': animals shown')}
const at=a=>land.filter(c=>on[c]===a),nbs=(c,a)=>X.near(c).filter(d=>d&&on[d]===a&&land.includes(d)),blob=a=>{const s=new Set(),o=[];for(const c of at(a)){if(s.has(c))continue;const g=[],q=[c];s.add(c);while(q.length){const x=q.pop();g.push(x);nbs(x,a).forEach(d=>s.has(d)||(s.add(d),q.push(d)))}o.push(g)}return o};
const bears=blob('bear').filter(g=>g.length===2).length,runs=blob('salmon');runs.forEach(g=>g.forEach(c=>must(nbs(c,'salmon').length<3,'salmon '+c+' touches 3')));
const elk=left=>{if(!left.length)return 0;const c=left[0];let best=0;for(let e=0;e<6;e++){let l=[c],x=c;for(;;){best=Math.max(best,[0,2,5,9,13][l.length]+elk(left.filter(y=>!l.includes(y))));x=X.near(x)[e];if(!x||!left.includes(x)||l.length>3)break;l.push(x)}}return best};
const order=at('elk'),perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const got={bear:[0,4,11,19,27][bears],elk:Math.max(...perm(order).map(elk)),salmon:runs.reduce((s,g)=>s+[0,2,5,8,12,16,20,25][Math.min(7,g.length)],0),hawk:[0,2,5,8,11,14,18,22,26][at('hawk').filter(c=>!nbs(c,'hawk').length).length],fox:at('fox').reduce((s,c)=>s+new Set(X.near(c).filter(d=>d&&on[d]).map(d=>on[d])).size,0)};
must(JSON.stringify(got)===JSON.stringify(X.POINTS),'animal points '+JSON.stringify(got));
must(Object.values(got).reduce((a,b)=>a+b)===X.FINAL[0].a,'animals add up');
must(at('fox').every(c=>new Set(X.near(c).filter(d=>d&&on[d]).map(d=>on[d])).size===4),'each fox is worth 4');
must(X.HK.map(k=>X.groups(land,k)[0].length).join()===X.FINAL[0].h.join(),'habitats '+X.HK.map(k=>X.groups(land,k)[0].length));
must(Object.values(on).length===19,'19 tokens');const cones=Object.keys(on).filter(c=>TILES[c][0].length===1).length;must(cones-2===X.FINAL[0].c,`${cones} nature tokens gained, 2 spent`);
must(X.edge('a1',0)==='M'&&X.edge('a2',3)==='M'&&TILES.a1[0].includes('P')&&TILES.a2[0].includes('P'),'a1 and a2 meet at mountain');
for(const c of ['b1','c2','d4'])must(TILES[c][2].includes('bear'),c+' shows a bear');
for(const n of [2,3,4]){S.n=n;const t=X.totals(n);must(t[0].all===(n===2?93:94)&&t.slice(1).every(x=>x.all<t[0].all),'totals '+t.map(x=>x.all));
 const end={};
 for(const mode of ['play','auto','text']){S.mode=mode==='text'?'text':'audio';S.hands=mode==='play';X.fresh();
  const F=mode==='text'?X.TEXT():X.AUDIO();
  F.forEach((b,i)=>{const w=`${n} players, ${mode}, step ${i+1} (${b.t})`;S.i=i;const run=tl=>[...tl||[]].sort((a,b)=>a[0]-b[0]).forEach(([ms,f])=>{if(!(ms>=0)||typeof f!=='function')out(w+': bad timeline');f();
    const g=X.G(),ks=g.mk.filter(Boolean).map(k=>k.split('#')[0]);if(g.market&&ks.length===4&&new Set(ks).size===1)out(w+': four tokens the same')});
   run(b.a||b.on);const g=X.G();
   if(b.opts?.[0].startsWith('cell')){const a=g.held.k.split('#')[0],ok=g.land.filter(c=>!g.on[c]&&TILES[c][2].split(' ').includes(a));if(b.t==='token')must(ok.join()==='c4'&&b.opts.length===g.land.length,w+': '+ok);else must(ok.sort().join()===[...b.opts].map(o=>o.slice(5)).sort().join(),w+': bear fits '+ok)}
   if(b.t==='three'&&b.tap)must(g.mk.filter(k=>k.startsWith('elk')).length===3,w+': three elk');
   if(b.opts)for(const k of b.opts)if(k!==b.tap&&!X.SAY(n)[b.no(k)]||!X.SAY(n)[b.hint])out(w+': no reply');
   run(b.tl);if(errs.length)out(w+': '+errs.join('; '));
   if(b.t==='end')must(g.left===0&&g.mt.filter(Boolean).length===3,w+': stack should be empty with one gap, left '+g.left);
   if(mode!=='text'&&!X.SAY(n)[b.s]||b.r&&!X.SAY(n)[b.r])out(w+': no narration');
   (end[b.t]||={})[mode]=[g.land.join(),Object.entries(g.on).map(([c,k])=>c+k.split('#')[0]).sort().join(),g.cones,g.mt.join(),g.mk.map(k=>k&&k.split('#')[0]).join(),g.left].join('|')})}
 const T=['play','auto','text'];for(const [t,e] of Object.entries(end)){if(T.some(m=>!e[m]))out(`${n} players: "${t}" is missing in a mode`);if(e.play!==e.auto||e.auto!==e.text)console.log(`${n} players: tables differ after "${t}"`)}
 console.log(`${n} players: legal in all three modes. Final scores ${t.map(x=>x.all).join(', ')}`)}
