#!/usr/bin/env python3
"""Materiais PBR proprios (albedo sRGB, normal GL, ORM = AO/rugosidade/metal) a partir de campos de altura. mat.py <outdir> <nome>"""
import sys, numpy as np, cv2
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as edt
out, which = sys.argv[1], sys.argv[2]
def fbm(n, p0, oct=6, seed=0, gain=.5, aniso=(1,1)):
    r=np.random.default_rng(seed); a=np.zeros((n,n),np.float32); amp=1; tot=0
    for o in range(oct):
        py,px=int(p0*aniso[0]*2**o),int(p0*aniso[1]*2**o); py=max(1,py); px=max(1,px)
        if max(py,px)>n: break
        g=r.standard_normal((py,px)).astype(np.float32)
        g=np.pad(g,2,mode='wrap'); sy,sx=n/py,n/px
        M=np.float32([[1/sx,0,2-.5+.5/sx],[0,1/sy,2-.5+.5/sy]])
        a+=amp*cv2.warpAffine(g,M,(n,n),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP); tot+=amp*amp; amp*=gain
    return a/np.sqrt(tot)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def lerp(a,b,k): return a+(b-a)*k[...,None]
C=lambda h: np.array([int(h[i:i+2],16)/255 for i in (1,3,5)],np.float32)
def save(name,alb,h,size,rough,ao_r=.02,metal=0,nk=1.0):
    n=h.shape[0]; d=size/n
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*d)*nk; gy=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*d)*nk
    l=1/np.sqrt(gx*gx+gy*gy+1); N=np.stack([-gx*l,gy*l,l],-1)*.5+.5
    ao=np.ones_like(h)
    for r in (ao_r,ao_r*.35,ao_r*.1): ao*=np.clip(1-np.maximum(0,G(h,r/d,mode='wrap')-h)/r*1.6,.25,1)
    orm=np.stack([ao,np.clip(rough,.03,1),np.full_like(h,metal)],-1)
    w=lambda s,a,q=92: cv2.imwrite(f'{out}/{name}_{s}.jpg',(np.clip(a[...,::-1],0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,q])
    w('c',alb); w('n',N,95); w('o',orm); np.save(f'{out}/{name}_h.npy',h.astype(np.float32))
N=2048
def paver():   # intertravado 20x10 cm, 2 m
    size=2.; y,x=np.mgrid[0:N,0:N].astype(np.float32)*size/N; r=np.random.default_rng(5)
    warp=fbm(N,6,5,1)*.0012; warp2=fbm(N,6,5,2)*.0012; X=x+warp; Y=y+warp2
    bw,bh=.2,.1; row=np.floor(Y/bh).astype(int)%20; ox=(row%2)*bw/2; col=np.floor((X-ox)/bw).astype(int)%10
    u=((X-ox)%bw); v=(Y%bh); idx=row*10+col
    dx=np.minimum(u,bw-u); dy=np.minimum(v,bh-v); R=.012
    qx=np.maximum(R-dx,0);qy=np.maximum(R-dy,0); e=np.where((dx<R)&(dy<R),R-np.hypot(qx,qy),np.minimum(dx,dy))-.0025
    chip=fbm(N,24,5,3); e=e-np.maximum(0,chip-1.1)*.004
    rnd=lambda s: np.random.default_rng(s).random(200)[idx]
    top=1-np.exp(-np.maximum(e,0)/.0032); hh=rnd(1); tx=(rnd(2)-.5)*.045; ty=(rnd(3)-.5)*.06
    grain=fbm(N,64,5,4,.65); pits=np.minimum(0,fbm(N,90,4,6)+1.35)
    h=top*(.0085+ (hh-.5)*.005+(u-bw/2)*tx+(v-bh/2)*ty)+top*(grain*.00022+pits*.0009)
    sand=ss(.55,.1,top); h+=sand*fbm(N,200,3,7)*.0004
    pal=np.stack([C('#8f4a38'),C('#a3553d'),C('#7a4136'),C('#b0674a'),C('#935a48'),C('#6f4a42')]); alb=pal[(rnd(8)*6).astype(int)]*(.82+.34*rnd(9))[...,None]
    big=fbm(N,3,6,10); alb=alb*(1+.09*grain+.07*big)[...,None]; alb=lerp(alb,C('#c9a184'),ss(.7,2.2,fbm(N,40,5,11))*.35)
    wear=ss(.004,.0,np.maximum(e,0))*top; alb=lerp(alb,C('#b98870'),wear*.35)
    alb=lerp(alb,C('#6d6152')*.8,sand*.92); moss=sand*ss(.2,1.3,fbm(N,4,4,12)); alb=lerp(alb,C('#4c5a2c'),moss*.75)
    alb*=(1-.22*ss(.6,1.8,fbm(N,5,5,13)))[...,None]
    save('paver',alb,h,size,.80+.05*grain-.1*wear+.12*sand,.012)
def asphalt():
    size=2.; r=np.random.default_rng(2); m=26000; pts=r.random((m,2)); rad=(.002+.0045*r.random(m)**2)
    lab=np.zeros((N,N),np.int32); H=np.full((N,N),-1,np.float32); ord_=np.argsort(rad)
    yy=[];
    for i in ord_:
        cx,cy=pts[i]*N; R=rad[i]*N/size; k=int(R+2); ix,iy=int(cx),int(cy); ys,xs=np.mgrid[-k:k+1,-k:k+1]
        a=r.random()*3.14; q=.65+.35*r.random(); X=xs+ix-cx;Y=ys+iy-cy; c,s=np.cos(a),np.sin(a); d=((X*c+Y*s)/R)**2+((-X*s+Y*c)/(R*q))**2
        val=np.sqrt(np.maximum(0,1-d**1.6))*rad[i]*.8; J=(ys+iy)%N; I=(xs+ix)%N; p=H[J,I]; w=(d<1)&(val>p); p[w]=val[w]; H[J,I]=p; l=lab[J,I]; l[w]=i+1; lab[J,I]=l
    st=lab>0; h=np.where(st,H,0)*.8; h=G(h,.7,mode='wrap'); big=fbm(N,3,6,3); h+=fbm(N,2,3,4)*.0016+fbm(N,128,4,5)*.0002
    tone=np.r_[0,.55+.9*r.random(m)**1.5][lab]; hue=np.r_[0,r.random(m)][lab]
    bind=C('#2b2b2d')*(1+.12*fbm(N,40,5,6))[...,None]; stone=np.stack([.31+.05*hue,.305+.02*hue,.30-.02*hue],-1)*tone[...,None]
    alb=np.where((st&(H>.0011))[...,None],stone,bind); alb*=(1+.10*big)[...,None]; alb=lerp(alb,C('#1a1a1c'),ss(1.,2.2,fbm(N,3,5,8))*.6)
    w=np.abs(fbm(N,2,7,9,.55)); cr=ss(.022,.004,w)*ss(.0,.8,fbm(N,2,2,10)); h-=cr*.006; alb=lerp(alb,C('#121212'),cr*.8)
    save('asphalt',alb.astype(np.float32),h,size,.86-.12*ss(1.,2.2,fbm(N,3,5,8))+.05*tone,.01)
def stucco():
    size=3.; h=fbm(N,60,6,1,.6)*.0007+fbm(N,5,4,2)*.0016+np.maximum(0,fbm(N,120,3,3)-.8)*.0009
    w=np.abs(fbm(N,2,7,4,.55)); cr=ss(.012,.002,w)*ss(.3,1.1,fbm(N,2,3,5)); peel=ss(1.95,2.0,fbm(N,3,7,6,.55)); h-=cr*.003+peel*.004
    v=.93+.035*fbm(N,4,6,7)+.02*fbm(N,80,4,8); alb=np.repeat(v[...,None],3,-1)*np.array([1,.99,.97])
    st=ss(.2,2.2,fbm(N,16,6,9,.6,(.12,1))); alb*=(1-.22*st)[...,None]*np.array([1,.985,.96])**(st[...,None]); alb=lerp(alb,C('#a39c90'),peel*.8); alb*=(1-.5*cr)[...,None]
    save('stucco',alb.astype(np.float32),h,size,.88+.04*fbm(N,20,4,10)-0*h,.02)
def brick():
    size=1.6; y,x=np.mgrid[0:N,0:N].astype(np.float32)*size/N; X=x+fbm(N,8,5,1)*.0015;Y=y+fbm(N,8,5,2)*.0015; bw,bh=.2,.08; row=np.floor(Y/bh).astype(int)%20; ox=(row%2)*.1
    col=np.floor((X-ox)/bw).astype(int)%8; u=(X-ox)%bw; v=Y%bh; e=np.minimum(np.minimum(u,bw-u),np.minimum(v,bh-v))-.005-np.maximum(0,fbm(N,30,5,3)-1)*.003
    top=ss(0,.004,e); k=row*8+col; rnd=lambda s:np.random.default_rng(s).random(160)[k]; g=fbm(N,70,5,4,.65)
    h=top*(.007+(rnd(1)-.5)*.003+g*.0005)+(1-top)*fbm(N,150,4,5)*.0006
    pal=np.stack([C('#9a4a34'),C('#a85a3e'),C('#7f3d30'),C('#b56b4c')]); alb=pal[(rnd(2)*4).astype(int)]*(.8+.35*rnd(3)+.08*g)[...,None]; alb=lerp(C('#b3a898')*(.9+.08*g)[...,None],alb,top)
    alb*=(1-.2*ss(.5,2,fbm(N,3,6,6)))[...,None]; save('brick',alb,h,size,.86-.04*g,.012)
def concrete():
    size=2.; g=fbm(N,50,6,1,.6); p=np.minimum(0,fbm(N,70,3,2)+1.7); h=g*.0004+p*.0025+fbm(N,4,4,3)*.0012
    alb=np.repeat((.60+.035*fbm(N,3,6,4)+.025*g+.12*p)[...,None],3,-1)*np.array([1,.975,.93]); st=ss(.3,2.2,fbm(N,14,6,5,.6,(.12,1))); alb*=(1-.28*st)[...,None]
    save('concrete',alb.astype(np.float32),h,size,.84+.05*g,.01)
def bark():
    size=1.; a=fbm(N,7,6,1,.6,(.3,1)); b=fbm(N,16,5,2,.6,(.3,1)); r=1-np.abs(a)*1.15; r2=1-np.abs(b)*1.2; fis=ss(.72,.98,r)*.75+ss(.72,1,r2)*.4
    g=fbm(N,40,6,3,.65,(.5,1)); h=(1-np.clip(fis,0,1))*.016+g*.0012; k=np.clip(1-fis,0,1)
    alb=lerp(np.broadcast_to(C('#33261c'),(N,N,3)),C('#8a7763'),k*.85)*(1+.12*g+.10*fbm(N,3,5,4))[...,None]; li=ss(.9,1.9,fbm(N,6,6,5))*k; alb=lerp(alb,C('#8d9880'),li*.55)
    save('bark',alb,h,size,.93-.05*k,.02)
def wood():
    size=1.6; y,x=np.mgrid[0:N,0:N].astype(np.float32)*size/N; pw=.1; c=np.floor(x/pw).astype(int)%16; r=lambda s:np.random.default_rng(s).random(32)
    off=r(1)[c]*size; yy=(y+off)%size; seg=(yy>size/2).astype(int); k=c+16*seg; e=np.minimum(np.minimum(x%pw,pw-x%pw),np.minimum(yy%(size/2),size/2-yy%(size/2)))
    n1=fbm(N,20,6,2,.55,(.06,1)); n2=np.roll(fbm(N,3,5,3,.5,(.15,1)),0); ring=np.sin((n2*2.2+x*40+r(4)[k]*9)*6.28*1.4)*.5+.5
    top=ss(0,.0018,e); h=top*(.0022+(r(5)[k]-.5)*.0006)+n1*.00006
    pal=np.stack([C('#8a5a34'),C('#9c6a40'),C('#77492a'),C('#a87648')]); alb=pal[(r(6)[k]*4).astype(int)]*(.86+.16*ring+.07*n1)[...,None]; alb=lerp(C('#24150d')*np.ones((N,N,1)),alb,top)
    save('wood',alb.astype(np.float32),h,size,.42+.10*ring+.06*n1+.3*(1-top),.004)
def fabric():
    size=.5; y,x=np.mgrid[0:N,0:N].astype(np.float32)/N; k=100; a=x*k;b=y*k; ck=(np.floor(a)+np.floor(b))%2
    w=np.where(ck>0,np.sin((a%1)*np.pi)*.75+.25*np.sin((b%1)*np.pi),np.sin((b%1)*np.pi)*.75+.25*np.sin((a%1)*np.pi)); f=fbm(N,90,5,1,.7)
    h=w*.0009+f*.00012; v=.62+.32*w+.05*f+.03*fbm(N,4,5,2); save('fabric',np.repeat(v[...,None],3,-1).astype(np.float32),h,size,.95-0*h,.004,0,.8)
def soil():
    size=1.; a=fbm(N,8,7,1,.62); c=np.maximum(0,fbm(N,45,4,2)-.5); h=a*.006+c*.006; alb=lerp(np.broadcast_to(C('#3a2a1e'),(N,N,3)),C('#7a5f47'),np.clip(.5+.28*a+.25*c,0,1)); alb=lerp(alb,C('#56602e'),ss(.6,1.4,fbm(N,6,5,3))*.6)
    save('soil',alb.astype(np.float32),h,size,.96-0*h,.02)
globals()[which](); print(which)
