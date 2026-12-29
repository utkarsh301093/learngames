// Draws the original map: prints each territory's outline for MAP in index.html, and checks which ones touch.
//   node make-map.mjs        (only needed if the map's shapes change)
const LAND={ // coastlines, as loose polygons
am:[[90,160,130,135,200,150,300,150,400,130,430,170,400,210,385,250,410,290,435,300,440,240,475,225,520,270,540,310,500,345,510,370,460,400,430,450,430,490,410,480,395,465,340,470,325,500,335,540,365,530,362,560,378,590,360,602,335,575,290,540,262,500,240,440,230,380,235,310,200,260,150,240,100,270,85,220],[355,585,400,562,470,575,520,610,540,640,600,660,622,690,595,740,580,780,540,810,515,850,485,880,475,920,470,960,495,988,455,988,420,950,408,880,405,800,390,750,355,700,340,660,345,620]],
gl:[[470,110,540,60,620,55,650,100,630,170,590,220,560,265,530,220,515,160,480,140]],
ic:[[655,235,690,218,738,235,725,272,685,287,655,265]],
gb:[[645,310,680,292,690,330,722,385,705,424,655,418,636,370]],
eu:[[760,250,800,200,860,170,940,185,1000,190,1045,170,1090,110,1180,85,1260,115,1380,125,1480,165,1500,190,1440,215,1430,270,1400,300,1385,262,1355,270,1350,310,1362,350,1330,390,1310,420,1335,470,1340,520,1310,570,1270,585,1300,640,1288,685,1262,702,1250,640,1215,600,1190,630,1165,705,1138,700,1115,630,1085,590,1050,590,1065,630,1010,690,975,690,940,620,915,578,900,545,866,540,862,505,900,485,970,490,975,460,920,450,880,455,852,490,845,535,820,525,800,485,780,480,812,535,790,548,750,490,720,510,700,560,655,555,650,505,690,500,690,440,730,420,760,370,800,345,850,340,857,300,845,250,825,290,800,316,770,304,748,290],
[690,580,760,560,800,585,850,600,905,580,930,582,935,625,960,690,985,715,1022,715,990,780,945,840,950,880,920,920,885,980,845,985,825,930,805,850,800,790,780,750,720,755,670,715,655,660,665,610]],
jp:[[1410,365,1446,380,1438,440,1400,485,1380,465,1410,420]],
md:[[1022,850,1012,910,980,958,962,930,975,880]],
id:[[1190,728,1225,745,1260,720,1290,708,1328,760,1320,808,1260,812,1225,785]],
ng:[[1350,706,1400,712,1452,745,1462,785,1410,778,1358,752]],
au:[[1270,880,1330,830,1380,815,1410,835,1440,800,1470,850,1502,900,1480,970,1430,992,1390,950,1330,955,1280,970]]};
const SEED=`Alaska,am,120,200,165,200|Northwest Territory,am,255,180,330,170,400,165|Alberta,am,250,270,285,270|Ontario,am,365,265,390,310,360,290|Quebec,am,470,270,505,310,460,310|Western United States,am,270,370,290,400,310,360|Eastern United States,am,400,400,370,440,440,370|Central America,am,290,500,335,545,362,572
Venezuela,am,368,606,395,592,440,595,480,600|Peru,am,365,670,385,730,430,775|Brazil,am,520,680,570,700,465,675,530,770|Argentina,am,435,865,450,940,470,835
Greenland,gl,550,120|Iceland,ic,690,250|Great Britain,gb,680,370
Scandinavia,eu,790,270,830,210|Russia,eu,920,240,930,350,960,420,890,320|Northern Europe,eu,800,390,765,410,830,370|Western Europe,eu,700,470,690,530,720,440|Southern Europe,eu,815,470,775,470,840,500
North Africa,eu,720,660,770,700,750,600,805,680|Egypt,eu,850,630,900,625|East Africa,eu,930,730,960,760,868,692,900,710,930,810|Congo,eu,840,790,830,765|South Africa,eu,865,920,880,880|Madagascar,md,990,900
Ural,eu,1070,250,1085,330,1118,378|Siberia,eu,1150,160,1160,260,1185,350|Yakutsk,eu,1275,160|Kamchatka,eu,1420,180,1375,215,1385,240,1360,290|Irkutsk,eu,1265,255,1290,270|Mongolia,eu,1260,370,1320,370|Japan,jp,1420,410|Afghanistan,eu,1050,410,1060,455|China,eu,1230,480,1290,510,1185,445,1140,425|Middle East,eu,960,540,1000,620,900,520|India,eu,1130,560,1140,640|Siam,eu,1255,610,1275,650
Indonesia,id,1260,765|New Guinea,ng,1405,745|Western Australia,au,1320,900|Eastern Australia,au,1440,900`.split(/[|\n]/).map(s=>{const [n,g,...p]=s.split(',');return{n,g,p:p.map(Number)}});
const C=6,W=256,H=172,inside=(P,x,y)=>{let r=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2){const a=P[i],b=P[i+1],c=P[j],d=P[j+1];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const grid=Array.from({length:H},(_,j)=>Array.from({length:W},(_,i)=>{const x=i*C+3,y=j*C+3,g=Object.keys(LAND).find(g=>LAND[g].some(P=>inside(P,x,y)));if(!g)return 0;
 let best=1e9,t=0;const south=y>578;SEED.forEach((s,k)=>{if(s.g!==g)return;for(let q=0;q<s.p.length;q+=2){const d=Math.hypot(x-s.p[q],y-s.p[q+1]);if(d<best){best=d;t=k+1}}});return t}));
// the Mediterranean and Red Sea: Africa's cells belong to Africa
const AF=new Set(['North Africa','Egypt','East Africa','Congo','South Africa']);
grid.forEach((r,j)=>r.forEach((t,i)=>{if(!t||SEED[t-1].g!=='eu')return;const x=i*C+3,y=j*C+3,af=inside(LAND.eu[1],x,y);if(af===AF.has(SEED[t-1].n))return;let b=1e9;SEED.forEach((s,k)=>{if(s.g!=='eu'||AF.has(s.n)!==af)return;for(let q=0;q<s.p.length;q+=2){const d=Math.hypot(x-s.p[q],y-s.p[q+1]);if(d<b){b=d;grid[j][i]=k+1}}})}));
const at=(i,j)=>grid[j]?.[i]||0,key=(x,y)=>x+','+y,N={},touch=new Set();
const link=(a,b)=>{(N[a]??=new Set()).add(b);(N[b]??=new Set()).add(a)};
const E={};
for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){const t=at(i,j),u=at(i,j-1),l=at(i-1,j);
 if(t!==u){const a=key(i,j),b=key(i+1,j);link(a,b);if(t)(E[t]??=[]).push([a,b]);if(u)(E[u]??=[]).push([b,a]);if(t&&u)touch.add([t,u].sort((x,y)=>x-y).join())}
 if(t!==l){const a=key(i,j),b=key(i,j+1);link(a,b);if(t)(E[t]??=[]).push([b,a]);if(l)(E[l]??=[]).push([a,b]);if(t&&l)touch.add([t,l].sort((x,y)=>x-y).join())}}
let P=Object.fromEntries(Object.keys(N).map(k=>[k,k.split(',').map(v=>v*C)]));
for(let r=0;r<7;r++){const Q={};for(const k in P){const n=[...N[k]],m=[0,1].map(d=>n.reduce((s,q)=>s+P[q][d],0)/n.length);Q[k]=[0,1].map(d=>P[k][d]*.4+m[d]*.6)}P=Q}
const keep=k=>{const [x,y]=k.split(',').map(Number);return N[k].size>2||(x+y)%3===0};
const OUT={};SEED.forEach((s,k)=>{const nx={};(E[k+1]||[]).forEach(([a,b])=>(nx[a]??=[]).push(b));let d='';for(const st in nx)while(nx[st]?.length){let c=st;const loop=[];do{loop.push(c);c=nx[c].pop()}while(c!==st&&nx[c]?.length);const q=loop.filter(keep).map(v=>P[v].map(Math.round).join(' '));if(q.length>3)d+='M'+q.join('L')+'Z'}OUT[s.n]=d});
console.log(JSON.stringify(OUT));
const WANT=`Alaska:Northwest Territory,Alberta|Northwest Territory:Alberta,Ontario|Alberta:Ontario,Western United States|Ontario:Quebec,Western United States,Eastern United States|Quebec:Eastern United States|Western United States:Eastern United States,Central America|Eastern United States:Central America|Central America:Venezuela|Venezuela:Peru,Brazil|Peru:Brazil,Argentina|Brazil:Argentina|Scandinavia:Russia|Russia:Northern Europe,Southern Europe,Ural,Afghanistan,Middle East|Northern Europe:Western Europe,Southern Europe|Western Europe:Southern Europe|North Africa:Egypt,East Africa,Congo|Egypt:East Africa,Middle East|East Africa:Congo,South Africa|Congo:South Africa|Ural:Siberia,China,Afghanistan|Siberia:Yakutsk,Irkutsk,Mongolia,China|Yakutsk:Irkutsk,Kamchatka|Kamchatka:Irkutsk,Mongolia|Irkutsk:Mongolia|Mongolia:China|Afghanistan:China,India,Middle East|China:India,Siam|Middle East:India,Southern Europe|India:Siam|Western Australia:Eastern Australia`.split('|').flatMap(r=>{const [a,b]=r.split(':');return b.split(',').map(c=>[a,c].sort().join('/'))});
const GOT=[...touch].map(t=>t.split(',').map(k=>SEED[k-1].n).sort().join('/'));
console.error('missing',WANT.filter(x=>!GOT.includes(x)),'extra',GOT.filter(x=>!WANT.includes(x)));
