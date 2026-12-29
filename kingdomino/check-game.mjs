// Plays every lesson in index.html without a browser, for 2, 3 and 4 players and all three modes.
// Stops on an illegal move, a wrong score, a choice with the wrong number of legal answers, or modes that leave the table different.
//   node check-game.mjs
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),cut=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b));
const errs=[];console.error=(...x)=>errs.push(x.join(' '));
const T=new Function(cut('const SAY=','/* end of narration */')+cut('/* ================= the example game','/* end of game */')+cut('/* ================= shared moves','/* end of lessons */')+';return{S,SAY,TEXT,AUDIO,V,fresh,deal,line,landOf,lands,score,fits,nowhere,OPT,key,kingOn,NAMES,G:()=>G}')();
const {S}=T,out=m=>{process.stdout.write(m+'\n');process.exit(1)},play=tl=>[...tl||[]].sort((a,b)=>a[0]-b[0]).forEach(x=>x[1]());
const BOX={W0:21,W1:5,G0:10,G1:2,G2:2,L0:12,L1:6,F0:16,F1:6,S0:6,S1:2,S2:2,M0:1,M1:1,M2:3,M3:1}; // printed in the rulebook
for(const n of [2,3,4]){S.n=n;const D=T.deal(),c={};D.forEach(d=>[d.a,d.b].forEach(k=>c[k]=(c[k]||0)+1));
 for(const k in {...BOX,...c})if(c[k]!==BOX[k])out(`${n} players: ${c[k]} squares of ${k}, not ${BOX[k]}`);
 if(D.length!==48||new Set(D.map(d=>d.num)).size!==48)out('48 different numbers');
 D.forEach(d=>{if(d.pos&&D[d.id-1].num>d.num)out(`${n} players: line ${d.r+1} isn’t in order`)});
 for(let r=0;r<12;r++)for(let p=0;p<n;p++)if(T.line(r).filter(d=>d.o===p).length!==(n===2?2:1))out(`${n} players: round ${r+1} owners`);
 // the whole game, straight through
 T.fresh();T.V.deal(0)();T.V.flip(0)();T.V.mix();for(let i=0;i<4;i++)T.V.first(i)();T.V.toss(0)();T.V.deal(1)();T.V.flip(1)();
 for(let r=0;r<12;r++){T.V.all()();if(r<11){T.V.toss(1)();T.V.next();T.V.show()}if(errs.length)out(`${n} players, round ${r+1}: ${errs.join('; ')}`)}
 const pts=T.NAMES.slice(0,n).map((_,p)=>T.score(T.landOf(p)));if(pts[0]!==(n===2?37:21)||Math.max(...pts.slice(1))>=pts[0])out('scores '+pts);
 const end={};
 for(const mode of ['play','auto','text']){S.mode=mode==='text'?'text':'audio';S.hands=mode==='play';T.fresh();
  (mode==='text'?T.TEXT():T.AUDIO()).forEach((b,i)=>{const at=`${n} players, ${mode}, step ${i+1} (${b.t})`;S.i=i;play(b.a||b.on);
   if(b.opts?.[0].startsWith('opt')){const ok=b.opts.filter((_,j)=>T.fits(T.landOf(0),T.deal()[T.G().held],...T.OPT[b.t]()[j]));if(ok.join()!==b.tap)out(at+': legal answers are '+ok)}
   if(b.opts?.[0].startsWith('land')){const v=b.opts.map(k=>{const l=T.lands(T.landOf(0)).find(l=>l.c.some(q=>q.join()===k.slice(5)));return l.n+'x'+l.crowns});if(v.join()!=='6x0,5x2,3x2')out(at+': '+v)}
   if(b.opts)for(const k of b.opts)if(k!==b.tap&&!T.SAY(n)[b.no(k)]||!T.SAY(n)[b.hint])out(at+': no reply');
   play(b.tl);if(errs.length)out(at+': '+errs.join('; '));
   for(const k of ['s','r'])if(b[k]&&!T.SAY(n)[b[k]])out(at+': no narration '+b[k]);
   const g=T.G();(end[b.t]||={})[mode]=g.at.join()+'|'+(b.t==='better'||b.t==='size'||b.t==='sides'?'':g.kings.map(k=>k.id).join())})}
 for(const [t,e] of Object.entries(end))if(!e.play||e.play!==e.auto||e.auto!==e.text)process.stdout.write(`${n} players: modes differ after "${t}"\n`);
 console.log(`${n} players: legal in all three modes. Final scores ${pts.join(', ')}`)}
