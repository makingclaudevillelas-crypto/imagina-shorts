import sys, json, os, numpy as np, parselmouth, subprocess
def load(p):
    raw = subprocess.run(['ffmpeg','-v','quiet','-i',p,'-ac','1','-ar','22050','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw, np.float32)
def words_of(d):
    for f in ['work/phrases.json','work/lines.json']:
        q=os.path.join(d,f)
        if os.path.exists(q):
            j=json.load(open(q)); items=j if isinstance(j,list) else j.get('phrases',[])
            return sum(len(str(x.get('text','')).split()) for x in items if isinstance(x,dict))
    return None
out={}
for p in sys.argv[1:]:
    x=load(p); sr=22050; dur=len(x)/sr
    snd=parselmouth.Sound(x.astype(np.float64), sr)
    f0=snd.to_pitch(time_step=0.01, pitch_floor=60, pitch_ceiling=300).selected_array['frequency']; f0=f0[f0>0]
    st=12*np.log2(f0/np.median(f0))
    hop=int(sr*0.02); e=np.array([np.sqrt(np.mean(x[i:i+hop]**2)+1e-12) for i in range(0,len(x)-hop,hop)]); db=20*np.log10(e)
    thr=np.percentile(db,90)-30; sp=db>thr
    # pauses >=150ms
    runs=[];c=0
    for v in sp:
        if not v: c+=1
        else:
            if c: runs.append(c*0.02)
            c=0
    pauses=[r for r in runs if r>=0.15]
    speech=sp.sum()*0.02
    spec=np.abs(np.fft.rfft(x[:sr*20]*1.0)); fr=np.fft.rfftfreq(len(x[:sr*20]),1/sr); cent=(spec*fr).sum()/spec.sum()
    w=words_of(os.path.dirname(p))
    out[p]=dict(dur=round(dur,1), words=w, wpm=round(w/dur*60) if w else None, wpm_speech=round(w/speech*60) if w else None,
      f0_med=round(float(np.median(f0)),1), f0_range_st=round(float(np.percentile(st,95)-np.percentile(st,5)),1), f0_sd_st=round(float(st.std()),2),
      pauses=len(pauses), pause_mean=round(float(np.mean(pauses)),2) if pauses else 0, pause_per_min=round(len(pauses)/dur*60,1),
      energy_sd_db=round(float(db[sp].std()),1), centroid=round(float(cent)))
for k,v in out.items(): print(os.path.basename(os.path.dirname(k)) or k, v)
json.dump(out,open(sys.argv[0]+'.json','w'))
