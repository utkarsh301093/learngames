// node check-game.mjs  (run after changing the demo game in index.html)
// Replays every turn, stops on an illegal move, and checks the numbers the lesson says out loud.
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),block=h.slice(h.indexOf('/* ================= the demo game'),h.indexOf('/* end of game */'));
const errors=[],g=new Function('console',block+';return{PATCHES,RING,LOG,LAST,LEATHER,upto,start,pay,sew,step,holes,total,nextUp,seven,cellsOf}')({error:m=>errors.push(m)});
const is=(what,got,want)=>{if(JSON.stringify(got)!==JSON.stringify(want))errors.push(`${what}: ${JSON.stringify(got)}, not ${JSON.stringify(want)}`)};
const next3=st=>[0,1,2,3].map(j=>g.PATCHES[st.left[(st.tok+j)%st.left.length]][1]),me=k=>g.upto(k).P[0],sam=k=>g.upto(k).P[1];
is('33 different patches in the circle',new Set(g.RING).size,33);
is('smallest patch is last, just before the token',g.PATCHES[g.RING[32]][0],'##');
is('first prices',next3(g.start()),[7,3,10,2]);
is('after the first turn',[me(1).n,me(1).t],[2,2]);
is('Sam after one turn, still behind',[sam(2).t,g.nextUp(g.upto(2))],[1,1]);
is('Sam after two turns',[sam(3).t,g.nextUp(g.upto(3))],[3,0]);
is('you can afford none',next3(g.upto(3)).slice(0,3).every(c=>c>me(3).n),true);
is('passing',[me(4).t,me(4).n-me(3).n],[4,2]);
is('seven buttons, all spent',[me(7).n,g.PATCHES[g.LOG[7].p][1]],[7,7]);
is('income of four, one and three',[me(7).inc,me(8).inc,me(8).n],[1,4,4]);
is('you take a leather patch',g.LOG[26].lea&&g.LOG[26].w,0);
is('7x7 only on your last turn',[g.upto(35).special,g.upto(36).special],[-1,0]);
is('you reach the center first',[me(36).t,sam(36).t<g.LAST],[g.LAST,true]);
is('Sam has one space left, patch says three',[g.LAST-sam(36).t,g.PATCHES[g.LOG[36].p][2]],[1,3]);
const end=g.upto(37);
is('your score',[end.P[0].n,g.holes(end,0).length,g.total(end,0)],[32,6,27]);is('Sam’s score',[end.P[1].t,g.total(end,1)],[g.LAST,5]);
if(errors.length){console.error(errors.join('\n'));process.exit(1)}console.log(`${g.LOG.length} turns, all legal`);
