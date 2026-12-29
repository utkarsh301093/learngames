// Replays the example game for every player count and stops on anything illegal.
import {readFileSync,existsSync} from 'node:fs';
const src=readFileSync(existsSync('index.html')?'index.html':'game.tmp.js','utf8'),a=src.indexOf('const DEALT='),b=src.indexOf('/* end of game */');
const {DEALT,START,ROUNDS}=new Function(src.slice(a,b)+';return {DEALT,START,ROUNDS}')();
const must=(x,m)=>{if(!x)throw new Error(m)},num=c=>+c.slice(1),pts=c=>c==='W'?25:c==='S'?15:num(c)>9?10:5;
const isSet=cs=>{const n=cs.filter(c=>c!=='W');return n.length>0&&!n.includes('S')&&new Set(n.map(num)).size===1};
// can this hand make two sets of three?
const canLay=h=>{let w=h.filter(c=>c==='W').length;const k={};h.forEach(c=>{if(!/[WS]/.test(c))k[num(c)]=(k[num(c)]||0)+1});const need=Object.values(k).flatMap(n=>n>=6?[0,0]:[Math.max(0,3-n)]).sort((x,y)=>x-y);return need.length>1&&need[0]+need[1]<=w};
for(let n=2;n<=6;n++){
 const left={W:8,S:4};for(const c of 'bgry')for(let i=1;i<13;i++)left[c+i]=2;
 const use=c=>must(left[c]-->0,`${n}: too many ${c}`);
 const H=DEALT.slice(0,n).map(d=>d.split(' ')),D=[START],T=H.map(()=>null);
 H.forEach((h,p)=>{must(h.length===10,`player ${p} has ${h.length}`);h.forEach(use);must(!canLay(h),`player ${p} could lay down at once`)});use(START);
 let skip=-1,over=false;const notes=[];
 ROUNDS.forEach((r,k)=>r.slice(0,n).forEach((t,p)=>{if(over)return;const at=`${n} players, round ${k+1}, player ${p}`,h=H[p];
  if(t==='skip'){must(skip===p,`${at}: not skipped`);skip=-1;return}must(skip!==p,`${at}: should be skipped`);
  const take=c=>{const i=h.indexOf(c);must(i>=0,`${at}: doesn't hold ${c}`);h.splice(i,1)};
  const top=D.at(-1);let drew=false,gone=false;
  if(!t.startsWith('<')&&top!=='S'&&!T[p]&&canLay([...h,top]))notes.push(`${at}: ignored a useful ${top}`);
  if(!p&&k===1)must(!h.some(c=>c!=='S'&&num(c)===num(top)),`${at}: the discard ${top} matches your hand`);
  for(const m of t.split(' ')){
   if(m==='<'){must(top!=='S',at+': took a Skip');h.push(D.pop());drew=true}
   else if(m[0]==='+'){use(m.slice(1));h.push(m.slice(1));drew=true}
   else if(m[0]==='-'){must(drew,at+': no draw');if(!T[p])must(!canLay(h),`${at}: missed a Phase`);
    if(T[p])h.forEach(c=>T.forEach((s,q)=>s?.forEach(x=>{if(c!=='S'&&h.length>1&&isSet([...x,c]))notes.push(`${at}: could have hit ${c} on player ${q}`)})));
    take(m.slice(1));D.push(m.slice(1));gone=true;if(m==='-S')skip=(p+1)%n}
   else if(m.includes('>')){must(T[p],at+': hit before the Phase');const [c,q]=m.split('>'),[w,i]=q.split('.');take(c);T[w][i].push(c);must(isSet(T[w][i]),`${at}: ${m}`)}
   else{must(!T[p],at+': second Phase');T[p]=m.split('|').map(s=>{const cs=s.split(',');cs.forEach(take);must(cs.length===3&&isSet(cs),`${at}: ${s}`);return cs});must(T[p].length===2,at)}
  }
  must(gone,at+': no discard');if(!h.length)over=!p;else must(h.length===10-(T[p]?6:0)-(p?0:[0,0,3][k]||0),`${at}: ${h.length} cards`);
 }));
 must(over,n+': you never went out');
 console.log(n,'players: legal. Left:',H.map(h=>h.reduce((s,c)=>s+pts(c),0)).join(' '),'| Phase 1 done:',T.map(x=>x?'yes':'no').join(' '),notes.length?'\n  '+notes.join('\n  '):'');
}
