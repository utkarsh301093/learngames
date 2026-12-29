// Plays every lesson in index.html without a browser, for 2, 3 and 4 players and all three modes.
// Stops on an illegal move, a wrong score, a choice with the wrong legal answers, or modes that leave the table different.
//   node check-game.mjs
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),cut=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b));
const errs=[];console.error=(...x)=>errs.push(x.join(' '));
const T=new Function(cut('const SAY=','/* end of narration */')+cut('/* ================= the example game','/* end of game */')+cut('/* ================= shared moves','/* end of lessons */')+';return{S,SAY,TEXT,AUDIO,V,fresh,legal,meets,cells,OPT,SHAPES,LOG,total,points,squares,G:()=>G}')();
const {S}=T,out=m=>{process.stdout.write(m+'\n');process.exit(1)},play=tl=>[...tl||[]].sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
if(T.SHAPES.map(c=>c.length).join('')!=='1'+'2'+'33'+'44444'+'5'.repeat(12))out('piece sizes');
const WANT={2:[17,33],3:[0,21,17],4:[0,21,17,12]};
for(const n of [2,3,4]){S.n=n;const end={};
 T.fresh();T.V.to(T.LOG.length)();if(errs.length)out(errs.join('; '));
 WANT[n].forEach((v,p)=>{if(T.total(p)!==v)out(`${n} players: total ${p} is ${T.total(p)}`)});if([0,1,2,3].map(T.points).join()!=='20,-21,-17,-12')out('points');
 for(const mode of ['play','auto','text']){S.mode=mode==='text'?'text':'audio';S.hands=mode==='play';T.fresh();
  (mode==='text'?T.TEXT():T.AUDIO()).forEach((b,i)=>{const at=`${n} players, ${mode}, step ${i+1} (${b.t})`;S.i=i;play(b.a||b.on);
   if(b.opts){const ok=b.opts.filter((_,j)=>T.legal(0,T.OPT[b.t][j])),want=b.t==='edge'?b.opts.filter(k=>k!==b.tap):[b.tap];if(ok.join()!==want.join())out(at+': legal answers are '+ok);
    if(b.t==='edge')T.OPT.edge.forEach((m,j)=>{const t=T.meets(0,T.cells(m));if(!t.corner.length||(j===2)!==t.side.length>0)out(at+': contacts of '+j)});
    if(T.OPT[b.t].some(m=>m[0]!==T.G().held||m[1]!==T.G().o))out(at+': held piece differs from the spaces')}
   if(b.opts)for(const k of b.opts)if(k!==b.tap&&!T.SAY(n)[b.no(k)]||!T.SAY(n)[b.hint])out(at+': no reply');
   play(b.tl);if(errs.length)out(at+': '+errs.join('; '));
   for(const k of ['s','r'])if(b[k]&&!T.SAY(n)[b[k]])out(at+': no narration '+b[k]);
   const g=T.G();(end[b.t]||={})[mode]=[g.i,g.held,g.cam,g.tray,g.seats,g.end,g.o].join('|')})}
 for(const [t,e] of Object.entries(end))if(!e.play||e.play!==e.auto||e.auto!==e.text)process.stdout.write(`${n} players: modes differ after "${t}": ${JSON.stringify(e)}\n`);
 console.log(`${n} players: legal in all three modes`)}
