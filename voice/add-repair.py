# python3 add-repair.py <game>/<line> ... : puts lines on the list to record again (repairs/part-1.txt)
import json,shutil,sys
from pathlib import Path
T=Path(__file__).parent/'repairs';H=T.parent;L=json.load(open(T/'old/lines.json'))
for a in sys.argv[1:]:
    g,k=a.split('/');L[k]=json.load(open(H/g/'old/lines.json'))[k];shutil.copy(H/g/f'old/{k}.mp3',T/f'old/{k}.mp3')
json.dump(L,open(T/'old/lines.json','w'),ensure_ascii=False,indent=0);json.dump([list(L)],open(T/'batches.json','w'))
(T/'part-1.txt').write_text(' <long pause> '.join(v.replace('’',"'") for v in L.values()));print(len(L))
