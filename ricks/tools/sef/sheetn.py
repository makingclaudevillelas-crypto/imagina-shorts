import subprocess,glob,sys
d,out=sys.argv[1],sys.argv[2]
fs=sorted(glob.glob(d+'/f*.jpeg'),key=lambda s:int(s.split('/f')[-1][:-5]))
args=[];[args.extend(['-i',f]) for f in fs]; n=len(fs); C=8
fc=''.join(f'[{i}]scale=180:320,drawtext=text={fs[i].split("/f")[-1][:-5]}:x=4:y=4:fontsize=20:fontcolor=white:box=1:boxcolor=black[v{i}];' for i in range(n))
rows=[]
for r in range(0,n,C):
    m=min(C,n-r); seg=''.join(f'[v{i}]' for i in range(r,r+m))
    for j in range(C-m): fc+=f'color=black:s=180x320:d=1[p{r}_{j}];'; seg+=f'[p{r}_{j}]'
    fc+=f'{seg}hstack={C}[r{r}];'; rows.append(f'[r{r}]')
fc+=''.join(rows)+(f'vstack={len(rows)}' if len(rows)>1 else 'null')
subprocess.run(['ffmpeg','-v','error','-y',*args,'-filter_complex',fc,'-frames:v','1',out])
