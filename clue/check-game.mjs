// Checks the example game for every player count, from the data in index.html.   node check-game.mjs
import {readFileSync} from 'node:fs';
const h=readFileSync('index.html','utf8'),src=h.slice(h.indexOf('/* game data */'),h.indexOf('/* end of game data */'));
const D=new Function('S',src+';return {CARDS,id,ids,SOL,HANDS,ONBOARD,ROOM,DOORS,START,HOME,WALK,TOKEN,first,holds,inRoom:(x,y)=>Object.values(ROOM).some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)||(x>5&&x<11&&y>5&&y<11)}');
const must=(x,m)=>{if(!x)throw new Error(m)};
for(let n=2;n<=6;n++){const S={n},d=D(S),id=d.id,board=n===2?Object.keys(d.ONBOARD).map(id):[];
 const all=[...d.SOL,...board,...d.HANDS[n].flatMap(d.ids)];must(all.length===21&&new Set(all).size===21&&!all.includes(-1),n+': every card exactly once');
 const sizes=d.HANDS[n].map(x=>d.ids(x).length);must(Math.max(...sizes)-Math.min(...sizes)<=1&&sizes.every((s,i)=>!i||s<=sizes[i-1]),n+': dealt evenly, first player first');
 const sg=s=>d.ids(s);
 must(d.first(0,sg('Moss Hammer Gallery'))===(n===2?1:2)&&d.holds(n===2?1:2,id('Hammer')),n+': first suggestion');
 must(d.first(1,sg('Finch Shears Theater'))===0&&d.holds(0,id('Finch'))&&d.holds(0,id('Theater'))&&d.holds(1,id('Shears')),n+': only you can answer Sam');
 must(sg('Thorne Oar').every(c=>!d.HANDS[n].some((_,p)=>d.holds(p,c)))&&d.holds(0,id('Theater')),n+': nobody can answer the second');
 must(d.first(0,sg('Thorne Oar Greenhouse'))===1,n+': Sam shows the Greenhouse');
 if(n>2){const w=d.first(2,sg('Vale Umbrella Cellar'));must(w===1||w>2,n+': somebody other than you answers Mia')}
 for(const [k,p] of [['me',0],['sam',1],['mia',2]]){let at=d.START[d.TOKEN[p]];const seen=new Set([at+'']);for(const c of d.WALK[k]){must(Math.abs(c[0]-at[0])+Math.abs(c[1]-at[1])===1&&!d.inRoom(...c)&&!seen.has(c+'')&&!d.START.some(s=>s+''===c+''),k+': illegal step '+c);seen.add(c+'');at=c}
  must(d.DOORS.some(([,,x,y])=>x===at[0]&&y===at[1]),k+': ends at a door')}
 console.log(n,'players: hands',sizes.join(' '),'legal')}
