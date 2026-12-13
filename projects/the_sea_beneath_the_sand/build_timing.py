#!/usr/bin/env python3
"""Map the verified 229 s read onto the 250 s editorial timeline."""
import json
from pathlib import Path
P = Path(__file__).resolve().parent
orig = json.loads((P/'build/timing.json').read_text())
scenes = [
    (0.00, 35.00, 0.0, 1.40),
    (35.00, 53.30, 25.0, 1.00),
    (53.30, 59.80, 55.0, 1.00),
    (59.80, 85.00, 75.0, 1.00),
    (85.00, 121.00, 105.0, 1.20),
    (121.00, 156.50, 135.0, 1.19),
    (156.50, 184.00, 165.0, 1.00),
    (184.00, 202.50, 195.0, 1.00),
    (202.50, 229.00, 225.0, 1.06),
]
def map_t(t):
    for a,b,d,k in scenes:
        if a <= t < b or (t == b and b == 229):
            return d + (t-a)/k
    return 250.0
out=[]
for l in orig['lines']:
    out.append({'text':l['text'],'start':round(map_t(l['start']),3),'end':round(map_t(l['end']),3)})
for i in range(1,len(out)):
    out[i]['start']=max(out[i]['start'],out[i-1]['start']+.05)
    out[i]['end']=max(out[i]['end'],out[i]['start']+.05)
d={'source':'scene-retimed energy alignment','total':250.0,'lines':out}
(P/'build/timing.json').write_text(json.dumps(d,indent=1))
for i,l in enumerate(out): print(f'{i:2d} {l["start"]:6.2f}-{l["end"]:6.2f} {l["text"]}')
