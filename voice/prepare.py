"""python3 prepare.py [game ...]   (no names: every game not started yet)
Backs up a game's current clips to <game>/old/ and writes the text to record: <game>/part-1.txt, part-2.txt..."""
import json,math,shutil,sys
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parent;MAX=4200 # letters in a part, about 4 minutes of speech: the longest tried, and every line came out right
games=sys.argv[1:] or sorted(p.parent.parent.name for p in R.glob('*/audio/lines.json') if not (H/p.parent.parent.name/'batches.json').exists())
total=0
for g in games:
    T=H/g
    if (T/'batches.json').exists(): print(g,'already prepared');continue
    if not (T/'old').exists(): shutil.copytree(R/g/'audio',T/'old')
    L=json.load(open(T/'old/lines.json'));size=sum(map(len,L.values()));each=size/math.ceil(size/MAX);B=[[] for _ in range(math.ceil(size/MAX))];n=0 # parts of about equal length
    for k,t in L.items(): B[min(len(B)-1,int((n+len(t)/2)/each))].append(k);n+=len(t)
    for i,b in enumerate(B,1): (T/f'part-{i}.txt').write_text(' <long pause> '.join(L[k].replace('’',"'") for k in b))
    json.dump(B,open(T/'batches.json','w'));total+=len(B);print(f'{g}: {len(L)} lines, {len(B)} parts')
print(total,'parts to record')
