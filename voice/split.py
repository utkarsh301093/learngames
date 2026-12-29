"""python3 split.py <game>
Cuts <game>/raw/1.wav, 2.wav... into one clip per line, checks each against its script,
and maps the old voice's word times to the new ones. Writes <game>/audio/ and <game>/report.json."""
import json,re,subprocess,difflib,sys
from pathlib import Path
H=Path(__file__).resolve().parent;GAME=sys.argv[1];T=H/GAME;G=T/'old' # old: the clips the lessons were timed to
L=json.load(open(G/'lines.json'));B=json.load(open(T/'batches.json'))
NUM=dict(zip('0 1 2 3 4 5 6 7 8 9 10'.split(),'zero one two three four five six seven eight nine ten'.split()))|dict(zip('1st 2nd 3rd 4th 5th 6th 7th 8th 9th 10th'.split(),'first second third fourth fifth sixth seventh eighth ninth tenth'.split()))|{'gray':'grey'}
SAME={'diffuse':'defuse','diffuses':'defuses','diffused':'defuse','note':'nope','won':'one','t':'tap'}
# wrong endings: (game, line): (seconds to keep, line to borrow the ending from, where that starts). The other line must have been split already
FIXES={('exploding-kittens','1ae9fzu'):(5.225,'lojvhj',.475), # "drop pile" for "draw pile"
 ('7-wonders','9ud6tn'):(7.88,'bca629',7.53),('phase-10','1a1j1au'):(2.25,'1xxfbo',2.6),
 ('sushi-go','wepb0s'):(5.15,'yun2ry',4.67),('sushi-go','79yl7r'):(5.53,'yun2ry',5.25)} # "H" for "Age"
SKIP={('avalon','16v10o6'):3.33,('hanabi','6264ct'):2.2,('one-night-werewolf','14dvct2'):16.75,('phase-10','1wykttl'):3.58} # said something twice: seconds to drop from the start
MISSING={('phase-10','1a1j1au'):'1tvirid'} # the voice left this line out: start from this clip, then FIXES swaps in the rest
STOP={('everdell','2n90ni'):8.4} # extra sound at the end: seconds to keep
TEN='ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TENS='twenty thirty forty fifty sixty seventy eighty ninety'.split()
def say(w): # 21 -> twenty one
    if not w.isdigit() or not 10<int(w)<100: return [NUM.get(w,w)]
    n=int(w);return [TEN[n-10]] if n<20 else [TENS[n//10-2]]+([NUM[str(n%10)]] if n%10 else [])
def norm(s): return [SAME.get(w,w) for t in re.findall(r"[a-z0-9']+",re.sub(r'\+',' plus ',re.sub(r'(?<![a-z0-9])-(?=\w)',' minus ',s.lower())).replace('’',"'")) for w in say(t)]
def words(f):
    out=[]
    for l in subprocess.check_output([str(H/'words'),str(f)],text=True).splitlines():
        if '\t' not in l: continue # nothing heard: can happen with a one-word clip
        a,b,w=l.split('\t');out+=[(float(a),float(b),x) for x in norm(w)]
    return out
def run(*a): return subprocess.run(a,capture_output=True,text=True,check=True)
def length(f): return float(run('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)).stdout)
def match(want,got): # script word number -> spoken word number
    m={}
    for a,b,n in difflib.SequenceMatcher(None,want,got,autojunk=False).get_matching_blocks():
        for i in range(n): m[a+i]=b+i
    return m
for d in ('audio','clean'): (T/d).mkdir(exist_ok=True)
for n in range(1,len(B)+1):
    if (T/f'raw/{n}.wav').exists(): subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',str(T/f'raw/{n}.wav'),'-c:a','pcm_s16le',str(T/f'clean/{n}.wav')],check=True) # AI Studio's file headers make ffmpeg seek to the wrong place
rep={}
for n,keys in enumerate(B,1):
    if not (T/f'raw/{n}.wav').exists(): print('part',n,'not recorded yet');continue
    gone=[k for k in keys if (GAME,k) in MISSING];keys=[k for k in keys if k not in gone]
    raw=T/f'clean/{n}.wav';W=words(raw);total=length(raw)
    err=subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i',str(raw),'-af','silencedetect=noise=-42dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    S=[float(x) for x in re.findall(r'silence_start: ([-\d.]+)',err)];E=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',err)]
    sil=list(zip(S,E+[total]*(len(S)-len(E))))
    want=[];first=[]
    for k in keys: first.append(len(want));want+=norm(L[k])
    m=match(want,[w[2] for w in W]);cuts=[(0,0)]
    for i in range(1,len(keys)):
        t=next(W[m[j]][0] for j in range(first[i],len(want)) if j in m)
        near=[s for s in sil if s[0]-.25<=t<=s[1]+.45] or [s for s in sil if s[0]-.6<=t<=s[1]+.6 and s[1]-s[0]>.3] or [min(sil,key=lambda s:abs(s[1]-t))]
        cuts.append(max(near,key=lambda s:s[1]-s[0]))
    cuts.append(sil[-1] if sil and total-sil[-1][1]<.05 else (total,total))
    w=norm(L[keys[-1]]);after=[x for x in W if x[0]>=cuts[-2][1]-.25] # the voice sometimes carries on and makes up more after the last line: cut that
    if len(after)>len(w)+4:
        mm=match(w,[x[2] for x in after[:len(w)+1]]);end=after[mm[max(mm)]+len(w)-1-max(mm)][1]
        cuts[-1]=next(x for x in sil if x[0]>=end-.3);print('part',n,'cut extra speech after the last line:',' '.join(x[2] for x in after if x[0]>=cuts[-1][1]-.1)[:120])
    ends=[c[0] for c in cuts[1:]] # where each line stops: earlier than the next line's start if something was said twice in between
    for i in range(len(keys)-1):
        last=W[m[max(j for j in range(first[i],first[i+1]) if j in m)]][1];extra=[x for x in W if x[0]>=last-.02 and x[1]<=cuts[i+1][0]+.3]
        if len(extra)>2:
            ends[i]=next(x for x in sil if x[0]>=last-.3)[0];print('part',n,'left out words said twice after',keys[i]+':',' '.join(x[2] for x in extra)[:120])
    for i,k in list(enumerate(keys))+[(None,k) for k in gone]:
        out=T/f'audio/{k}.mp3'
        if i is None: out.write_bytes((T/f'audio/{MISSING[GAME,k]}.mp3').read_bytes())
        else:
            a=max(0,cuts[i][1]-.06);b=min(total,ends[i]+.22,max(ends[i],next((x[1] for x in sil if x[0]==ends[i]),total)-.02));out=T/f'audio/{k}.mp3'
            run('ffmpeg','-nostdin','-loglevel','error','-y','-ss',f'{a:.3f}','-to',f'{b:.3f}','-i',str(raw),'-af',f'loudnorm=I=-16.5:TP=-1.5:LRA=11,aresample=24000,afade=t=in:d={0.004 if i==0 else 0.02},afade=t=out:st={b-a-.05:.3f}:d=0.05','-ac','1','-b:a','64k',str(out))
        if GAME!='repairs' and (H/f'repairs/audio/{k}.mp3').exists(): out.write_bytes((H/f'repairs/audio/{k}.mp3').read_bytes()) # recorded again, see README
        if (GAME,k) in SKIP: run('ffmpeg','-nostdin','-loglevel','error','-y','-ss',str(SKIP[GAME,k]),'-i',str(out),'-ac','1','-b:a','64k',str(T/'fix.mp3'));(T/'fix.mp3').replace(out)
        if (GAME,k) in STOP: run('ffmpeg','-nostdin','-loglevel','error','-y','-t',str(STOP[GAME,k]),'-i',str(out),'-ac','1','-b:a','64k',str(T/'fix.mp3'));(T/'fix.mp3').replace(out)
        if (GAME,k) in FIXES: # keep this line up to `cut`, then use the ending of another line that says the same words right
            cut,src,at=FIXES[GAME,k];tmp=T/'fix.mp3'
            run('ffmpeg','-nostdin','-loglevel','error','-y','-i',str(out),'-i',str(T/f'audio/{src}.mp3'),'-filter_complex',f'[0:a]atrim=end={cut},asetpts=N/SR/TB[a];[1:a]atrim=start={at},asetpts=N/SR/TB[b];[a][b]acrossfade=d=0.02','-ac','1','-b:a','64k',str(tmp));tmp.replace(out)
        old=G/f'{k}.mp3';w=norm(L[k]);o=words(old);c=words(out);mo=match(w,[x[2] for x in o]);mc=match(w,[x[2] for x in c]);OL,NL=length(old),length(out)
        pts=[[0,0]]
        for j in range(len(w)):
            if j in mo and j in mc:
                x,y=o[mo[j]][0]*1000,c[mc[j]][0]*1000
                if x>pts[-1][0]+30 and y>pts[-1][1]: pts.append([round(x),round(y)])
        while len(pts)>1 and (pts[-1][0]>=OL*1000 or pts[-1][1]>=NL*1000): pts.pop()
        pts.append([round(OL*1000),round(NL*1000)])
        got=[x[2] for x in c];bad=[] if ''.join(w)==''.join(got) else [(' '.join(w[p:q]),' '.join(got[r:s])) for op,p,q,r,s in difflib.SequenceMatcher(None,w,got,autojunk=False).get_opcodes() if op!='equal']
        rep[k]=dict(text=L[k],bad=bad,old=round(OL,2),new=round(NL,2),gap=round(cuts[i+1][1]-cuts[i+1][0],2) if i is not None else 1,pts=pts)
        if bad or not .7<NL/OL<1.45 or rep[k]['gap']<.25: print(n,k,bad,rep[k]['old'],rep[k]['new'],'gap',rep[k]['gap'],L[k][:60])
json.dump(rep,open(T/'report.json','w'),indent=0)
print(len(rep),'lines; old',round(sum(r['old'] for r in rep.values())),'s new',round(sum(r['new'] for r in rep.values())),'s')
