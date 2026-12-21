"""gera web/story.js a partir de story.tpl.js: marcas {nome} no roteiro -> quadros (work/words.json)."""
import json,re,sys
marked=open('marked.txt').read().strip()
toks=marked.split(); names=[]; words=[]
for t in toks:
    ms=re.findall(r'\{(\w+)\}',t); w=re.sub(r'\{\w+\}','',t)
    for m in ms: names.append((m,len(words)))
    words.append(w)
open('script.txt','w').write(' '.join(words)+'\n')
if len(sys.argv)>1: sys.exit()
ws=json.load(open('work/words.json')); assert len(ws)==len(words),(len(ws),len(words))
F={m:round(ws[i]['s']*30) for m,i in names}
total=json.load(open('work/phrases.json'))['frames30']
print(total,F)
s=open('story.tpl.js').read().replace('/*FRAMES*/',f'const T_ = {json.dumps(F)}; export const TOTAL = {total};')
open('web/story.js','w').write(s)
