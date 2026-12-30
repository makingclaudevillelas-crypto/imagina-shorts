#!/usr/bin/env python3
"""Malhas densas proprias p/ geometria virtualizada. mesh.py <matdir> <outdir> <nome> -> .npz(p,n,uv,c,i)"""
import sys, numpy as np
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
mat,out,which=sys.argv[1:4]
def save(name,p,n,uv,c,i): np.savez(f'{out}/{name}.npz',p=p.astype('<f4'),n=n.astype('<f4'),uv=uv.astype('<f4'),c=c.astype('<f4'),i=i.astype('<u4')); print(name,len(p),'v',len(i)//3,'tri')
def vnorm(p,i):
    t=i.reshape(-1,3); fn=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]]); n=np.zeros_like(p)
    for k in range(3): np.add.at(n,t[:,k],fn)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def grid_idx(w,h):
    a=(np.arange(h-1)[:,None]*w+np.arange(w-1)).ravel(); return np.stack([a,a+w,a+1,a+1,a+w,a+w+1],1).ravel()
def tile(name,size,q):
    H=np.load(f'{mat}/{name}_h.npy'); N=H.shape[0]; u=np.linspace(0,1,q+1); V,U=np.meshgrid(u,u,indexing='ij')
    h=map_coordinates(H,[V.ravel()*N,U.ravel()*N],order=1,mode='grid-wrap'); p=np.stack([U.ravel()*size,h,V.ravel()*size],1)
    n=np.tile([0,1,0],(len(p),1)); uv=np.stack([U.ravel(),1-V.ravel()],1); save(name,p,n,uv,np.ones_like(p),grid_idx(q+1,q+1))
def paver(): tile('paver',2.,500)
def asphalt(): tile('asphalt',2.,360)
# ---------- SDF ----------
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def ell(P,c,r): q=(P-np.float32(c)); r=np.float32(r); k0=np.sqrt(((q/r)**2).sum(-1)); k1=np.sqrt(((q/(r*r))**2).sum(-1)); return k0*(k0-1)/np.maximum(k1,1e-6)
def cap(P,a,b,ra,rb):
    a=np.float32(a);d=np.float32(b)-a; t=np.clip(((P-a)@d)/(d@d),0,1); return np.sqrt(((P-a-t[...,None]*d)**2).sum(-1))-(ra+(rb-ra)*t)
def chain(P,pts,rs,k=.01):
    d=None
    for j in range(len(pts)-1):
        e=cap(P,pts[j],pts[j+1],rs[j],rs[j+1]); d=e if d is None else smin(d,e,k)
    return d
def mc(f,lo,hi,h):
    from skimage.measure import marching_cubes
    ax=[np.arange(l,u,h,dtype=np.float32) for l,u in zip(lo,hi)]; V=np.empty([len(a) for a in ax],np.float32)
    Y,Z=np.meshgrid(ax[1],ax[2],indexing='ij')
    for x0 in range(0,len(ax[0]),16):
        X=ax[0][x0:x0+16]; P=np.empty((len(X),)+Y.shape+(3,),np.float32); P[...,0]=X[:,None,None];P[...,1]=Y;P[...,2]=Z; V[x0:x0+16]=f(P)
    v,t,_,_=marching_cubes(V,0,spacing=(h,)*3); v=(v+np.float32(lo)).astype(np.float32); t=t[:,::-1].ravel()
    n=vnorm(v,t); c=v.mean(0)
    vol=np.einsum('ij,ij->i',v[t[0::3]],np.cross(v[t[1::3]],v[t[2::3]])).sum()
    if vol<0: t=t.reshape(-1,3)[:,::-1].ravel(); n=-n
    return v,t.copy(),n
def poisson(p,r,seed=1):
    g=np.random.default_rng(seed).permutation(len(p)); keep=[]; cell={}
    for i in g:
        q=p[i]; k=tuple((q//r).astype(int)); ok=True
        for dx in (-1,0,1):
            for dy in (-1,0,1):
                for dz in (-1,0,1):
                    for j in cell.get((k[0]+dx,k[1]+dy,k[2]+dz),()):
                        if ((p[j]-q)**2).sum()<r*r: ok=False;break
                    if not ok:break
                if not ok:break
            if not ok:break
        if ok: keep.append(i); cell.setdefault(k,[]).append(i)
    return p[keep]
C=lambda h: (np.array([int(h[i:i+2],16)/255 for i in (1,3,5)]))**2.2
mir=lambda c,s:(c[0]*s,c[1],c[2])
def dragon():
    """Faisca: dragao BEBE de jogo. Cabeca ~45% da altura, focinho curto, palpebras grandes fechadas, corpo de pera, patinhas gordas, asinhas."""
    EY=(.100,.612,.176)
    def body(P):
        d=ell(P,(0,.245,-.015),(.150,.185,.150)); d=smin(d,ell(P,(0,.205,.055),(.138,.150,.125)),.05); d=smin(d,cap(P,(0,.36,-.005),(0,.50,.02),.110,.120),.06)
        d=smin(d,ell(P,(0,.605,.045),(.188,.158,.178)),.05)
        X=np.abs(P[...,0]); Q=np.stack([X,P[...,1],P[...,2]],-1)
        d=smin(d,ell(Q,(.098,.540,.125),(.082,.070,.085)),.05); d=smin(d,ell(P,(0,.545,.225),(.098,.058,.086)),.045); d=smin(d,ell(P,(0,.500,.195),(.082,.034,.078)),.012)
        d=smin(d,ell(Q,(.036,.574,.290),(.026,.021,.022)),.016); d=smax(d,-ell(Q,(.036,.578,.312),(.0095,.0065,.012)),.006)
        d=smin(d,ell(Q,EY,(.058,.054,.044)),.010); d=smin(d,chain(Q,[(.050,.664,.190),(.105,.684,.172),(.155,.655,.120)],[.013,.019,.012],.01),.014)
        d=smin(d,ell(Q,(.140,.120,.035),(.080,.104,.112)),.03); d=smin(d,chain(Q,[(.150,.065,.09),(.165,.045,.185)],[.052,.046]),.025)
        d=smin(d,chain(Q,[(.108,.335,.055),(.138,.235,.130),(.090,.070,.185)],[.050,.043,.038],.02),.022); d=smin(d,ell(Q,(.088,.036,.212),(.044,.034,.050)),.014)
        for t in (-.026,0,.026):
            d=smin(d,ell(Q,(.088+t,.024,.254),(.0145,.018,.021)),.006); d=smin(d,ell(Q,(.166+t*1.05,.030,.232),(.0155,.021,.022)),.006)
        tl=[(0,.125,-.11),(.10,.080,-.19),(.225,.055,-.175),(.33,.047,-.075),(.365,.050,.045),(.345,.062,.145)]; d=smin(d,chain(P,tl,[.096,.078,.058,.043,.031,.016],.03),.04)
        d=smax(d,-np.maximum(np.abs(P[...,1]-(.520+1.9*P[...,0]**2-.10*np.maximum(X-.085,0)))-.0024,.150-P[...,2]),.004)   # boca em sorriso
        sm=np.abs(P[...,1]-(EY[1]-.012-7.*0-.020*(1-((X-EY[0])/.050)**2))); d=smax(d,-np.maximum(np.maximum(sm-.0024,np.abs(X-EY[0])-.047),.165-P[...,2]),.003)   # fenda da palpebra
        return d
    def spikes(P):
        d=9*np.ones(P.shape[:-1],np.float32)
        for a,b,r in [((0,.755,.06),(0,.795,.035),.018),((0,.745,-.02),(0,.800,-.060),.022),((0,.690,-.095),(0,.735,-.150),.023),((0,.600,-.130),(0,.625,-.190),.022),((0,.480,-.105),(0,.500,-.170),.021),((0,.370,-.135),(0,.392,-.200),.022),((0,.270,-.155),(0,.292,-.220),.022),((.01,.185,-.180),(.02,.218,-.240),.021),((.115,.135,-.205),(.125,.180,-.245),.018),((.235,.100,-.180),(.250,.140,-.212),.015),((.325,.080,-.080),(.345,.112,-.098),.012)]: d=np.minimum(d,cap(P,a,b,r,.005))
        return d
    def horn(P):
        X=np.abs(P[...,0]); Q=np.stack([X,P[...,1],P[...,2]],-1); d=chain(Q,[(.082,.735,.030),(.108,.800,-.002),(.122,.855,-.045),(.122,.895,-.095)],[.033,.027,.018,.004],.01); d=d-.0016*np.sin(P[...,1]*330+P[...,2]*-150)
        for t in (-.026,0,.026): d=np.minimum(d,cap(Q,(.088+t,.026,.268),(.088+t*1.1,.012,.288),.0085,.002)); d=np.minimum(d,cap(Q,(.166+t*1.05,.034,.248),(.166+t*1.15,.020,.270),.009,.002))
        return np.minimum(d,cap(P,(0,.600,.268),(0,.632,.292),.014,.003))
    def fan(Q,root,W,tips,last,zf,rb,scal,th):
        X,Y,Z=Q[...,0],Q[...,1],Q[...,2]; root=np.array(root);W=np.array(W);tips=[np.array(t) for t in tips]; d=cap(Q,root,W,rb*1.9,rb*1.25)
        for q in tips: d=smin(d,cap(Q,W,q,rb,rb*.35),.004)
        poly=[root,W,*tips,np.array(last)]; e=None; k=np.zeros(X.shape,bool); n=len(poly)
        for j in range(n):
            a,b=poly[j][:2],poly[(j+1)%n][:2]; ed=b-a; wv=np.stack([X-a[0],Y-a[1]],-1); t=np.clip((wv@ed)/(ed@ed),0,1); dd=np.hypot(wv[...,0]-t*ed[0],wv[...,1]-t*ed[1])
            if 2<=j<n-1: dd=dd-scal*np.sin(np.pi*t)
            e=dd if e is None else np.minimum(e,dd); k^=((a[1]<=Y)!=(b[1]<=Y))&(X<(b[0]-a[0])*(Y-a[1])/(b[1]-a[1]+1e-9)+a[0])
        return smin(d,np.maximum(np.abs(Z-zf(X,Y))-th,np.where(k,-e,np.abs(e))),.004)
    def wing(P):
        Q=np.stack([np.abs(P[...,0]),P[...,1],P[...,2]],-1); z=lambda X,Y:-.105-.30*np.clip(X-.10,0,.13)+.20*np.clip(X-.23,0,.3)+.007*np.sin(X*60+Y*22)
        d=fan(Q,(.095,.375,-.105),(.225,.505,-.145),[(.385,.455,-.115),(.385,.335,-.112),(.300,.235,-.128)],(.125,.235,-.115),z,.0095,.026,.0032); return smin(d,cap(Q,(.225,.505,-.145),(.232,.545,-.120),.010,.002),.004)
    def ear(P):
        Q=np.stack([np.abs(P[...,0]),P[...,1],P[...,2]],-1); z=lambda X,Y:.010-.22*np.clip(X-.17,0,.3)+.004*np.sin(Y*95)
        return fan(Q,(.165,.565,.012),(.180,.628,.008),[(.300,.722,-.022),(.325,.640,-.024),(.290,.560,-.018)],(.200,.545,.006),z,.0075,.020,.0034)
    h=.0026; B=mc(body,(-.28,-.01,-.32),(.44,.80,.34),h); Sp=mc(spikes,(-.04,.06,-.27),(.38,.83,.09),.0024); Hn=mc(horn,(-.22,-.01,-.13),(.22,.92,.32),.0022); Wg=mc(wing,(-.44,.18,-.22),(.44,.57,-.05),.0022); Er=mc(ear,(-.36,.51,-.07),(.36,.75,.05),.0022)
    v,t,n=B; G=lambda c,s: np.exp(-((np.stack([np.abs(v[:,0]),v[:,1],v[:,2]],1)-np.array(c))**2/np.array(s)**2).sum(1)); nz=lambda f,o: .5+.5*np.sin(v[:,0]*f+o)*np.sin(v[:,1]*f*1.13+1.7*o)*np.sin(v[:,2]*f*.93+.6*o+2*np.sin(v[:,1]*f*.4))
    back=np.clip(.55-n[:,2]*.75+n[:,1]*.15,0,1)*(v[:,1]>.10); big=(back>.55)&(v[:,1]<.74)
    p1,p2=poisson(v,.0088),poisson(v,.0150); T0=cKDTree(v); bg=lambda p: big[T0.query(p)[1]]; pts=np.concatenate([p1[~bg(p1)],p2[bg(p2)]]); T=cKDTree(pts); dd,ii=T.query(v,k=2,workers=-1); rl=np.where(big,.0150,.0088)
    edge=(dd[:,1]-dd[:,0])/rl; dome=np.clip(edge*1.7,0,1)**.5; off=v-pts[ii[:,0]]; tilt=np.clip((-off[:,1]*.75-off[:,2]*.45)/rl,-1,1)
    lid=G(EY,(.052,.046,.06)); nose=G((.02,.565,.30),(.06,.03,.04)); belly=np.exp(-(v[:,0]/.092)**4)*(v[:,1]<.47)*(v[:,1]>.075)*np.clip((n[:,2]-.25)*3,0,1)
    soft=np.clip(1-.92*lid-.6*nose,0,1); amp=rl*.24*soft*(1-belly); bands=np.abs(np.cos(v[:,1]*np.pi/.026)); v2=v+n*(amp*(dome-.55+.38*tilt)+belly*.0040*(bands**.45-.6)+.0007*(1-belly)*np.sin(v[:,1]*700)*np.sin(v[:,0]*620)*lid)[:,None]
    # oclusao assada: distancia ao proprio corpo ao longo da normal
    ao=np.ones(len(v)); 
    for q in (.012,.03,.07): ao*=np.clip(.35+.65*body((v+n*q).astype('f4')[None])[0]/q,.25,1)**.6
    rr=np.random.default_rng(3).random(len(pts))[ii[:,0]]; m1=np.clip((nz(17,.4)-.42)*4,0,1); m2=np.clip((nz(43,2.1)-.5)*5,0,1)
    a,b,c,d=C('#c8501a'),C('#e98a34'),C('#7e2410'),C('#f3cf96'); K=a+(b-a)*np.clip(1.15-back*1.5+.25*(v[:,1]-.4),0,1)[:,None]; K=K+(c-K)*(np.clip(back*1.15-.15,0,1)*(.55+.45*m1))[:,None]; K=K+(c*1.15-K)*(.40*m2*(back>.3)*(1-lid))[:,None]
    st=np.clip(np.sin(v[:,0]*52+v[:,2]*20)*3-1,0,1)*(v[:,0]>.12)*(v[:,1]<.17)*np.clip(n[:,1]+.3,0,1)*(np.abs(v[:,2])<.3)*(v[:,2]<.13); K=K+(c-K)*(.6*st)[:,None]
    mz=G((.0,.51,.25),(.11,.045,.13))*np.clip(1.2-(v[:,1]-.50)*9,0,1); K=K+(d-K)*(.55*mz)[:,None]; ck=G((.150,.545,.170),(.035,.028,.05)); K=K+(C('#d8452c')-K)*(.55*ck)[:,None]; K=K+(C('#f09a48')-K)*(.45*lid)[:,None]
    K=K*(.80+.40*rr)[:,None]; K=K*(1-(1-(.42+.58*np.clip(dome*1.1,0,1)))*soft*(1-belly))[:,None]; K=K*(1-belly)[:,None]+(d*(.55+.45*bands**.5)[:,None])*belly[:,None]; K=K*ao[:,None]
    X=np.abs(v[:,0]); sl=np.exp(-((v[:,1]-(EY[1]-.012-.020*(1-((X-EY[0])/.050)**2)))/.0040)**2)*(np.abs(X-EY[0])<.050)*(v[:,2]>.15); mo=np.exp(-((v[:,1]-(.520+1.9*v[:,0]**2-.10*np.maximum(X-.085,0)))/.0040)**2)*(v[:,2]>.148); no=G((.036,.578,.306),(.010,.007,.016))
    K=K*(1-.94*sl)[:,None]*(1-.82*mo)[:,None]*(1-.85*no)[:,None]; L=[(v2,t,vnorm(v2,t),K)]
    v,t,n=Sp; L.append((v,t,n,C('#6e1c10')*(.75+.5*np.random.default_rng(1).random((len(v),1))*.3)))
    v,t,n=Hn; r=.80+.20*np.sin(v[:,1]*330-v[:,2]*150); g=np.clip((v[:,1]-.735)/.14,0,1); cl=v[:,1]<.1; hc=C('#8a6a4a')+(C('#f0e4ca')-C('#8a6a4a'))*np.where(cl,.45,g)[:,None]; L.append((v,t,n,hc*np.where(cl,.9,r)[:,None]))
    for (v,t,n),rt,tp in ((Wg,(.225,.505),.17),(Er,(.180,.628),.13)):
        X=np.abs(v[:,0]); dr=np.hypot(X-rt[0],v[:,1]-rt[1]); an=np.arctan2(v[:,1]-rt[1],X-rt[0]); vein=np.clip(np.abs(np.sin(an*13+3*np.sin(dr*38)))*6,0,1); k=np.clip(dr/tp,0,1); q=C('#9c2c14')+(C('#e8803a')-C('#9c2c14'))*k[:,None]; L.append((v,t,n,q*(.62+.38*vein)[:,None]))
    join('dragon',L)
def join(name,L):
    o=0;P=[];I=[];N_=[];K=[]
    for v,t,n,c in L: P.append(v);I.append(t+o);N_.append(n);K.append(c);o+=len(v)
    p=np.concatenate(P); save(name,p,np.concatenate(N_),np.zeros((len(p),2)),np.clip(np.concatenate(K),0,1),np.concatenate(I))
def sheep():
    wool=lambda P: smin(smin(ell(P,(0,.33,0),(.205,.145,.135)),ell(P,(.15,.39,0),(.085,.085,.08)),.04),ell(P,(-.20,.35,0),(.05,.045,.045)),.03)
    def skin(P):
        d=ell(P,(.235,.415,0),(.075,.055,.050)); d=smin(d,ell(P,(.285,.385,0),(.045,.035,.034)),.03)
        for s in (-1,1): d=smin(d,chain(P,[(.215,.44,.04*s),(.20,.425,.095*s)],[.020,.010]),.012); d=smin(d,ell(P,(.262,.432,.040*s),(.012,.012,.010)),.004)
        for x in (-.12,.11):
            for z in (-.065,.065): d=np.minimum(d,chain(P,[(x,.27,z),(x-.004,.14,z),(x+.004,.02,z)],[.034,.021,.022]))
        return d
    v,t,n=mc(wool,(-.32,.1,-.22),(.32,.56,.22),.0034); L=[]; hgt=0; shade=0
    for r,a,s in ((.042,.017,1),(.017,.006,2)):
        pts=poisson(v,r,s); dd,_=cKDTree(pts).query(v,k=2,workers=-1); q=1-np.clip(dd[:,0]/r/1.02,0,1)**2; hgt=hgt+a*q; shade=shade+q*(.6 if s==1 else .4)
    g=np.random.default_rng(1).random(len(v)); v2=v+n*hgt[:,None]; col=C('#efe6d4')*(.42+.62*shade)[:,None]; L.append((v2,t,vnorm(v2,t),col))
    v,t,n=mc(skin,(-.18,-.01,-.14),(.36,.50,.14),.0032); L.append((v,t,n,np.tile(C('#3a302c'),(len(v),1))*(.8+.3*np.clip(n[:,1:2],0,1)))); join('sheep',L)
# ---------- arvore: tubos com casca esculpida ----------
def tree(name,seed):
    H=np.load(f'{mat}/bark_h.npy'); H=H-H.mean(); N=H.shape[0]; r=np.random.default_rng(seed); P=[];I=[];Nn=[];U=[];Cc=[];o=0; tw=[]
    def tube(pts,rs,nu,nv,flare=0,sub=0):
        nonlocal o
        pts=np.array(pts,float); s=np.linspace(0,1,len(pts)); v=np.linspace(0,1,nv)
        from scipy.interpolate import CubicSpline, PchipInterpolator
        c=CubicSpline(s,pts)(v); R=PchipInterpolator(s,rs)(v); T=np.gradient(c,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True)
        a=np.array([1,0,.01]); F=[]; 
        for k in range(nv): a=a-T[k]*(a@T[k]); a/=np.linalg.norm(a); F.append(a.copy())
        F=np.array(F); B=np.cross(T,F); L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]; th=np.linspace(0,2*np.pi,nu+1); ct,st=np.cos(th),np.sin(th)
        nr=F[:,None]*ct[None,:,None]+B[:,None]*st[None,:,None]; tu=1 if rs[0]>.09 else .5; uu=np.broadcast_to(th/2/np.pi*tu,(nv,nu+1)); vv=np.broadcast_to(L[:,None],(nv,nu+1))
        hh=map_coordinates(H,[(1-vv.ravel()%1)*N,uu.ravel()*N],order=1,mode='grid-wrap').reshape(nv,nu+1)
        # emenda: o tile tu=.5 nao fecha -> dissolve a altura
        if tu<1: w=np.minimum(1,np.minimum(uu,tu-uu)/.05); hh=hh*w
        k=np.clip(R/.13,.15,1.1)[:,None]; RR=R[:,None]*(1+flare*np.exp(-L/.22)[:,None]*(.55+.45*np.cos(5*th+1)))+hh*k*1.25
        p=c[:,None]+nr*RR[...,None]; P.append(p.reshape(-1,3));Nn.append(nr.reshape(-1,3));U.append(np.stack([uu,vv],-1).reshape(-1,2)); Cc.append(np.ones((nv*(nu+1),3))*(1 if rs[0]>.05 else .85)); q=grid_idx(nu+1,nv).reshape(-1,3); q=q[:,::-1] ; I.append(q.ravel()+o); o+=nv*(nu+1); return c
    Ht=2.0+r.random()*.25; lean=(r.random(2)-.5)*.22; tr=[(0,-.05,0),(lean[0]*.4,Ht*.33,lean[1]*.3),(lean[0]*.7,Ht*.7,lean[1]*.8),(lean[0],Ht,lean[1])]
    tube(tr,[.165,.135,.118,.115],170,420,.75); top=np.array(tr[-1])
    nb=6
    for b in range(nb):
        a=b/nb*2*np.pi+r.random()*.7; el=.55+r.random()*.45 if b<nb-1 else 1.35; L=1.35+r.random()*.55; d=np.array([np.cos(a)*np.cos(el),np.sin(el),np.sin(a)*np.cos(el)]); st=top-np.array([0,.16*r.random()+.02,0])
        mid=st+d*L*.5+np.array([0,.10,0]); end=st+d*L+np.array([0,.28,0]); c=tube([st-d*.05,st+d*L*.2,mid,end],[.078,.062,.044,.02],64,130)
        for q in range(7):
            k=int((.35+.65*(q+r.random()*.6)/7)*129); k=min(k,129); a2=r.random()*6.28; e2=.1+r.random()*1.0; d2=np.array([np.cos(a2)*np.cos(e2),np.sin(e2),np.sin(a2)*np.cos(e2)])*.75+d*.45; l2=.5+r.random()*.5; s2=c[k]; e_=s2+d2*l2; m2=s2+d2*l2*.5+np.array([0,.05,0])
            c2=tube([s2,m2,e_],[.021,.014,.006],14,26)
            for z in range(4):
                k2=int((.3+.7*r.random())*25); d3=r.standard_normal(3); d3[1]=abs(d3[1])*.4; d3/=np.linalg.norm(d3); s3=c2[k2]; e3=s3+d3*(.25+.25*r.random()); tube([s3,(s3+e3)/2+np.array([0,.02,0]),e3],[.0075,.005,.002],6,8)
                for w in np.linspace(.15,1,5): tw.append(np.r_[s3+(e3-s3)*w,d3])
            for w in np.linspace(.3,1,9): tw.append(np.r_[c2[int(w*25)],d2/np.linalg.norm(d2)])
    p=np.concatenate(P); save(name,p,np.concatenate(Nn),np.concatenate(U),np.concatenate(Cc),np.concatenate(I)); np.array(tw,'<f4').tofile(f'{out}/{name}_tw.bin'); print('ramos',len(tw))
def tree1(): tree('tree1',4)
def tree2(): tree('tree2',11)
globals()[which]()
