#!/usr/bin/env python3
"""DEVORADOR DE LUAS: cabeca de dragao chines (chifres de cervo, cranio de camelo, focinho longo, sobrancelha em chama), mandibula e garra.
devorador.py <outdir> <cranio|mandibula|garra>  -> .npz para nanite.mjs. uv.x = rachadura que brilha, uv.y = osso (1) / escama (0)"""
import sys, os
here=os.path.dirname(os.path.abspath(__file__)); out,which=sys.argv[1:3]; sys.argv=['mesh',out,out,which]
exec(open(here+'/mesh.py').read().split('def dragon')[0])
def sym(P): return np.stack([np.abs(P[...,0]),P[...,1],P[...,2]],-1)
def rep(P,f,m): # SDF so perto da caixa (acelera a marcha)
    return f(P)
# ---------- cranio ----------
LIP=[(.150,.020,-.06),(.150,.048,.10),(.128,.030,.26),(.122,.058,.40),(.108,.060,.52),(.062,.072,.640),(.0,.078,.668)]
def cranio(P):
    Q=sym(P); X,Y,Z=Q[...,0],Q[...,1],Q[...,2]
    d=ell(P,(0,.165,-.13),(.180,.150,.230)); d=smin(d,ell(Q,(.125,.085,-.06),(.095,.095,.135)),.05)
    d=smin(d,chain(P,[(0,.150,.02),(0,.120,.28),(0,.118,.56)],[.128,.096,.088],.04),.06)
    d=smin(d,ell(Q,(.060,.085,.34),(.066,.045,.28)),.03)
    d=smin(d,chain(P,[(0,.285,-.16),(0,.262,.02),(0,.212,.20),(0,.205,.44),(0,.212,.58)],[.030,.030,.020,.018,.024],.02),.05)   # crista do focinho
    d=smin(d,ell(P,(0,.160,.600),(.098,.062,.076)),.035); d=smin(d,ell(Q,(.066,.176,.628),(.046,.040,.048)),.022)                     # bulbo do nariz
    d=smin(d,chain(Q,[(.030,.215,.640),(.072,.232,.622),(.112,.205,.585),(.118,.170,.560)],[.012,.019,.016,.008],.01),.012)           # asa da narina
    d=smax(d,-chain(Q,[(.062,.186,.690),(.072,.192,.640),(.070,.186,.600)],[.020,.021,.010],.01),.012)
    d=smin(d,chain(Q,LIP,[.026,.030,.026,.030,.029,.028,.026],.02),.020)                                                              # labio que arreganha
    # sobrancelha em chama: baixa no meio, sobe para tras
    d=smin(d,chain(Q,[(.034,.245,.175),(.088,.262,.130),(.150,.286,.050),(.205,.318,-.05),(.255,.372,-.16),(.285,.450,-.25)],[.022,.036,.042,.034,.022,.004],.02),.022)
    d=smin(d,chain(Q,[(.150,.292,.03),(.190,.352,-.04),(.205,.418,-.10)],[.026,.018,.003],.01),.014); d=smin(d,chain(Q,[(.095,.272,.10),(.118,.330,.050),(.122,.380,.005)],[.022,.014,.003],.01),.012)
    d=smax(d,-ell(Q,(.142,.196,.098),(.058,.042,.066)),.018)                                                                          # orbita funda
    d=smin(d,chain(Q,[(.080,.172,.165),(.130,.150,.130),(.176,.170,.050),(.196,.205,-.01)],[.010,.015,.016,.008],.01),.012)           # palpebra de baixo
    d=smin(d,chain(Q,[(.170,.110,.03),(.205,.105,-.06),(.215,.07,-.16)],[.030,.042,.040],.02),.03)                                    # macas
    # espinhos da bochecha, curvos para tras
    for a,b,c,r in [((.205,.120,-.10),(.290,.130,-.22),(.345,.175,-.36),.034),((.205,.060,-.14),(.300,.040,-.25),(.375,.050,-.40),.036),((.180,.010,-.16),(.262,-.040,-.24),(.330,-.075,-.37),.030),((.185,.205,-.16),(.250,.240,-.28),(.282,.300,-.42),.030)]:
        d=smin(d,chain(Q,[a,b,c],[r,r*.62,.003],.01),.018)
    d=smax(d,-(Y-(.022+.030*np.clip((Z-.05)/.5,0,1))),.012)                                                                            # ceu da boca
    d=smax(d,-ell(P,(0,.012,.27),(.090,.062,.36)),.016)
    return d
def rugas(v,n):  # focinho franzido de raiva
    X=np.abs(v[:,0]); k=np.exp(-((v[:,2]-.36)/.17)**2)*np.clip((v[:,1]-.10)*9,0,1); return .0065*k*np.sin(v[:,2]*78+X*26+1.2*np.sin(X*30))
def chifre(P):
    Q=sym(P); m=[(.085,.285,-.13),(.118,.400,-.190),(.170,.500,-.320),(.222,.590,-.455),(.240,.730,-.560)]
    d=chain(Q,m,[.040,.031,.027,.020,.003],.01); d=np.minimum(d,ell(Q,(.088,.300,-.135),(.052,.030,.052)))
    for a,b,c,r in [((.118,.400,-.190),(.150,.500,-.135),(.142,.600,-.120),.021),((.170,.500,-.320),(.250,.560,-.300),(.300,.660,-.300),.019),((.222,.590,-.455),(.300,.600,-.560),(.350,.650,-.680),.015),((.150,.460,-.265),(.115,.560,-.330),(.090,.650,-.400),.013)]: d=smin(d,chain(Q,[a,b,c],[r,r*.72,.003],.01),.014)
    a=np.arctan2(Q[...,0]-.15,Q[...,2]+.25); return d+.0022*np.sin(a*16+Y_(Q)*40)+.0016*np.sin(Y_(Q)*150)
Y_=lambda Q:Q[...,1]
def dente(Q,b,t,r): # presa curva
    b=np.array(b,float);t=np.array(t,float); m=(b+t)/2+np.array([0,0,.10])*np.linalg.norm(t-b); return chain(Q,[b,m,t],[r,r*.74,.0015],.004)
def interp(pts,zs): p=np.array(pts); return np.stack([np.interp(zs,p[:,2],p[:,k]) for k in (0,1,2)],1)
def dentesC(P):
    Q=sym(P); d=9*np.ones(P.shape[:-1],np.float32); zs=[.0,.055,.11,.165,.22,.275,.325,.375,.425,.560,.600]; L=[.034,.072,.040,.098,.046,.064,.036,.112,.052,.050,.082]
    for z,l in zip(zs,L): x,y,_=interp(LIP,[z])[0]; d=np.minimum(d,dente(Q,(x-.014,y-.006,z),(x-.006+.10*(l-.05),y-.016-l,z-.022-.25*(l-.04)),.0095+.085*l))
    d=np.minimum(d,dente(Q,(.098,.055,.500),(.118,-.165,.500),.029))                                     # presa grande
    for x,z,l in [(.018,.655,.056),(.050,.638,.075)]: d=np.minimum(d,dente(Q,(x,.066,z-.012),(x,.066-l,z-.02),.0135))
    return d
# ---------- mandibula (mesmo espaco; gira em (0,.03,-.12)) ----------
MAN=[(.158,.000,-.14),(.146,-.050,.02),(.128,-.062,.20),(.110,-.060,.38),(.076,-.050,.530),(.0,-.044,.585)]
def mandib(P):
    Q=sym(P); d=chain(Q,MAN,[.062,.052,.042,.038,.038,.040],.03); d=smin(d,ell(P,(0,-.088,.24),(.112,.030,.31)),.03); d=smin(d,ell(P,(0,-.098,.535),(.060,.046,.060)),.03)
    for a,b,c,r in [((.165,-.045,-.06),(.225,-.095,-.15),(.262,-.120,-.28),.030),((.140,-.090,.08),(.180,-.150,.0),(.196,-.195,-.11),.025),((.110,-.096,.22),(.135,-.155,.15),(.145,-.205,.06),.021),((.075,-.100,.36),(.088,-.160,.30),(.090,-.205,.22),.018)]: d=smin(d,chain(Q,[a,b,c],[r,r*.62,.003],.01),.016)
    return smax(d,-ell(P,(0,-.030,.24),(.086,.040,.33)),.014)
def dentesM(P):
    Q=sym(P); d=9*np.ones(P.shape[:-1],np.float32)
    for z,l in zip([.03,.085,.14,.195,.25,.305,.36,.41,.560],[.030,.058,.034,.078,.040,.052,.032,.066,.050]): x,y,_=interp(MAN[:-1]+[(.03,-.046,.575)],[z])[0]; d=np.minimum(d,dente(Q,(x-.014,y+.030,z),(x-.004,y+.040+l,z-.012),.0095+.08*l))
    d=np.minimum(d,dente(Q,(.086,-.020,.480),(.106,.125,.455),.024)); return np.minimum(d,dente(Q,(.020,-.012,.580),(.020,.032,.582),.011))
def lingua(P):
    from scipy.interpolate import CubicSpline
    u=np.linspace(0,1,15); c=CubicSpline(np.linspace(0,1,5),np.array([(0,-.05,-.10),(0,-.030,.08),(0,-.010,.24),(0,-.006,.37),(0,-.030,.47)]))(u); r=np.interp(u,[0,.5,.8,1],[.046,.044,.034,.016]); Q=P*np.array([1,1.9,1],np.float32); d=None
    for k in range(14): e=cap(Q,c[k]*[1,1.9,1],c[k+1]*[1,1.9,1],r[k],r[k+1]); d=e if d is None else np.minimum(d,e)
    for s_ in (-1,1): d=smin(d,chain(Q,[(0,-.050,.45),(.016*s_,-.075,.50),(.026*s_,-.12,.535)],[.017,.011,.002],.004),.008)
    return d*.55+.0035*np.exp(-(P[...,0]/.006)**2)*(P[...,1]>-.04)
# ---------- garra de aguia com 4 dedos, pele de escama ----------
def garra(P):
    d=chain(P,[(0,1.05,-.55),(0,.72,-.10),(0,.30,-.28),(0,.10,-.10)],[.20,.155,.100,.085],.06); d=smin(d,ell(P,(0,.10,.0),(.115,.060,.125)),.05); d=smin(d,chain(P,[(0,.72,-.12),(0,.80,.10),(0,.92,.20)],[.07,.03,.003],.02),.03)
    for x,L in [(-.17,.30),(-.055,.36),(.065,.36),(.18,.30)]: d=smin(d,chain(P,[(x*.35,.10,.05),(x*.85,.15,.05+L*.5),(x*1.25,.055,.05+L)],[.050,.043,.034],.02),.022); d=smin(d,ell(P,(x*.85,.165,.05+L*.5),(.045,.040,.045)),.02)
    return smin(d,chain(P,[(.02,.10,-.06),(.0,.12,-.20),(.0,.04,-.30)],[.045,.036,.028],.02),.022)
def unhas(P):
    d=9*np.ones(P.shape[:-1],np.float32)
    for x,L in [(-.17,.30),(-.055,.36),(.065,.36),(.18,.30)]: a=np.array((x*1.25,.060,.04+L)); d=np.minimum(d,chain(P,[a,a+(x*.08,.022,.085),a+(x*.14,-.035,.155),a+(x*.16,-.11,.17)],[.036,.030,.018,.002],.01))
    return np.minimum(d,chain(P,[(0,.045,-.29),(0,.03,-.37),(0,-.05,-.40)],[.030,.019,.002],.01))
def nz(v,f,o): return .5+.5*np.sin(v[:,0]*f+o)*np.sin(v[:,1]*f*1.13+1.7*o)*np.sin(v[:,2]*f*.93+.6*o+2*np.sin(v[:,1]*f*.4))
def racha(v,seed,n=150,w=.0045):
    lo,hi=v.min(0),v.max(0); q=v+.022*np.stack([np.sin(v[:,1]*31+v[:,2]*17),np.sin(v[:,2]*29+v[:,0]*13),np.sin(v[:,0]*33+v[:,1]*19)],1)+.007*np.stack([np.sin(v[:,1]*97),np.sin(v[:,2]*103),np.sin(v[:,0]*89)],1)
    d,_=cKDTree(lo+(hi-lo)*np.random.default_rng(seed).random((n,3))).query(q,k=2,workers=-1); e=d[:,1]-d[:,0]; return np.clip(1-e/w,0,1)*np.clip((nz(v,9,seed*.7)-.50)*6,0,1)
def couro(f,M,rs,seed,ossoF=None,sem=None,sc=1.,ow=None):
    """escamas em relevo + cor + rachaduras + oclusao"""
    v,t,n=M; r0=rs(v,n); T=None; pts=[]; cls=np.digitize(r0,np.quantile(np.unique(np.round(r0,4)),[.34,.67]) if len(np.unique(np.round(r0,4)))>2 else [r0.mean()])
    for k in np.unique(cls): m=cls==k; rr=float(np.median(r0[m])); p=poisson(v[m],rr,seed+int(k)); pts.append(p)
    pts=np.concatenate(pts); T=cKDTree(pts); dd,ii=T.query(v,k=2,workers=-1); edge=(dd[:,1]-dd[:,0])/r0; dome=np.clip(edge*1.6,0,1)**.5; off=v-pts[ii[:,0]]; tilt=np.clip((-off[:,2]*.9+off[:,1]*.1)/r0,-1,1)
    osso=ossoF(v) if ossoF is not None else np.zeros(len(v)); s=1-osso; cr=racha(v,seed,w=.0052*sc)*s*(1 if sem is None else sem(v)); fis=np.clip(cr*1.6,0,1)
    dsp=r0*.30*s*(dome-.6+.45*tilt)+.0012*sc*osso*np.sin(v[:,2]*260/sc+5*np.sin(v[:,1]*60/sc)) - .006*sc*fis
    v2=v+n*dsp[:,None]; ao=np.ones(len(v))
    for q in (.014*sc,.035*sc,.08*sc): ao*=np.clip(.30+.70*f((v+n*q).astype('f4')[None])[0]/q,.18,1)**.7
    rr=np.random.default_rng(seed).random(len(pts))[ii[:,0]]; m1=np.clip((nz(v,11/sc,.4)-.40)*3,0,1)[:,None]; A,B,CC,D,O=C('#1b2340'),C('#2f2350'),C('#0d1020'),C('#8a7448'),C('#b39a6c')
    K=A+(B-A)*m1; K=K+(C('#3d5568')-K)*(.45*np.clip(n[:,1:2]-.2,0,1)); K=K*(.70+.60*rr)[:,None]; K=K+(D-K)*(.34*np.clip((edge-.55)*4,0,1)*(rr>.72))[:,None]; K=K*(.34+.66*np.clip(dome*1.1,0,1))[:,None]
    K=K*s[:,None]+O*(.55+.35*nz(v,40/sc,1.)+.25*np.clip(osso*2-1,0,1))[:,None]*osso[:,None]; K=K+(CC*.4-K)*fis[:,None]; K=K*ao[:,None]
    return v2,t,vnorm(v2,t),K,np.stack([cr,osso],1)
def marfim(M,raiz):
    v,t,n=M; k=np.clip(raiz(v),0,1)[:,None]; K=C('#2e1c10')+(C('#b9a47c')-C('#2e1c10'))*k**.9*(.6+.4*nz(v,60,1.))[:,None]; K=K*(.82+.18*np.sin(v[:,1]*420+3*np.sin(v[:,0]*90)))[:,None]; return v,t,n,K,np.stack([np.zeros(len(v)),np.ones(len(v))],1)
def junta(name,L):
    o=0;P=[];I=[];N_=[];K=[];U=[]
    for v,t,n,c,u in L: P.append(v);I.append(t+o);N_.append(n);K.append(c);U.append(u);o+=len(v)
    save(name,np.concatenate(P),np.concatenate(N_),np.concatenate(U),np.clip(np.concatenate(K),0,1),np.concatenate(I))
def go_cranio():
    M=mc(cranio,(-.40,-.12,-.46),(.40,.48,.72),.0040); v,t,n=M; v=v+n*rugas(v,n)[:,None]; M=(v,t,vnorm(v,t))
    tip=lambda v: np.clip((np.abs(v[:,0])-.25)/.07,0,1)*(v[:,2]<-.12)+np.clip((v[:,1]-.345)/.05,0,1)*(v[:,2]<.02)
    eye=lambda v: 1-np.exp(-(((np.abs(v[:,0])-.142)/.06)**2+((v[:,1]-.19)/.05)**2+((v[:,2]-.10)/.07)**2)*.6)
    def rs(v,n): q=np.full(len(v),.026); q[v[:,2]>.16]=.0185; lip=np.min([np.linalg.norm(np.stack([np.abs(v[:,0]),v[:,1],v[:,2]],1)-np.array(p),axis=1) for p in np.concatenate([interp(LIP,np.linspace(-.06,.66,40))])],axis=0); q[(lip<.045)|(v[:,2]>.55)]=.0115; return q
    sem=lambda v: (v[:,1]>.03)*eye(v)
    R=couro(cranio,M,rs,5,lambda v:np.clip(tip(v),0,1),sem); v2,t,n,K,U=R
    bo=np.clip((.045-v[:,1])*60,0,1)*(np.abs(v[:,0])<.125)*(v[:,2]>-.2); K=K*(1-bo)[:,None]+(C('#2c0814')*(.5+.5*np.abs(np.sin(v[:,2]*110)))[:,None])*bo[:,None]; U[:,0]*=1-bo
    orb=1-eye(v); K=K*(1-.75*orb)[:,None]; L=[(v2,t,n,K,U)]
    H=mc(chifre,(-.38,.24,-.70),(.38,.75,-.08),.0036); v,t,n=H; g=np.clip((v[:,1]-.30)/.38,0,1); k=C('#4b3820')+(C('#c9b484')-C('#4b3820'))*(g**.8)[:,None]; gr=.72+.28*np.sin(np.arctan2(np.abs(v[:,0])-.15,v[:,2]+.25)*16+v[:,1]*40); L.append((v,t,n,k*gr[:,None],np.stack([racha(v,9,70,.004)*np.clip(1.2-g*1.6,0,1),np.ones(len(v))],1)))
    T=mc(dentesC,(-.17,-.14,-.03),(.17,.09,.68),.0030); L.append(marfim(T,lambda v:(.058-v[:,1])/.05)); junta('cranio',L)
def go_mandibula():
    M=mc(mandib,(-.30,-.24,-.32),(.30,.07,.66),.0038); v,t,n=M; d0=v.copy()
    tip=lambda v: np.clip((np.abs(v[:,0])-.19)/.05,0,1)*(v[:,2]<-.1)+np.clip((-.150-v[:,1])/.04,0,1)
    def rs(v,n): q=np.full(len(v),.0200); q[(v[:,1]>-.055)|(v[:,2]>.45)]=.0120; q[v[:,1]<-.10]=.026; return q
    v2,t,n,K,U=couro(mandib,M,rs,8,lambda v:np.clip(tip(v),0,1)); inn=np.clip((.090-np.abs(d0[:,0]))*40,0,1)*(d0[:,1]>-.078)*(d0[:,2]<.56)*(M[2][:,1]>.15); K=K*(1-inn)[:,None]+C('#2c0814')*inn[:,None]; U[:,0]*=1-inn; L=[(v2,t,n,K,U)]
    L.append(marfim(mc(dentesM,(-.16,-.07,-.02),(.16,.11,.62),.0030),lambda v:(v[:,1]+.035)/.05))
    v,t,n=mc(lingua,(-.07,-.14,-.17),(.07,.05,.56),.0035); K=C('#4a0c1a')*(.6+.4*np.clip(np.abs(v[:,0])*60,0,1))[:,None]*(.85+.15*np.sin(v[:,2]*500)*np.sin(v[:,0]*500))[:,None]; L.append((v,t,vnorm(v,t),K,np.zeros((len(v),2)))); junta('mandibula',L)
def go_garra():
    M=mc(garra,(-.36,-.06,-.80),(.36,1.28,.50),.0070); R=couro(garra,M,lambda v,n: np.where(v[:,1]<.28,.030,.050),12,lambda v:np.clip((v[:,1]-.84)/.05,0,1)*(v[:,2]>.10),sc=2.); L=[R]
    L.append(marfim(mc(unhas,(-.32,-.10,-.45),(.32,.14,.62),.0055),lambda v:(np.abs(v[:,2]+0)-.30)/.1)); junta('garra',L)
# ---------- chinelo de borracha gasto + pe do Beto (metros; dedos para +z) ----------
def contorno(x,z): # distancia 2D a sola de um pe direito
    w=np.interp(z,[-.135,-.10,-.03,.04,.10,.135],[.026,.036,.034,.043,.045,.030]); cx=np.interp(z,[-.135,-.03,.05,.135],[0,-.004,.002,.008]); q=np.abs(x-cx)-w; e=np.maximum(np.abs(z)-.118,0); return np.where(np.abs(z)>.10, np.hypot(np.maximum(np.abs(x-cx)-(w-.020),0),np.maximum(np.abs(z)-.118,0))-.020, q)
def sola(P,y0,y1,f=0.): d=contorno(P[...,0],P[...,2])+f; return smax(d,np.abs(P[...,1]-(y0+y1)/2)-(y1-y0)/2,.003)
def tira(P):
    Q=P; d=None
    for s in (-1,1):
        k=[(.006,.050,.078),(.020*s+.004,.056,.050),(.040*s+.002,.046,.008),(.046*s,.022,-.030)]; n=40; u=np.linspace(0,1,n); k=np.array(k); from scipy.interpolate import CubicSpline
        c=CubicSpline(np.linspace(0,1,4),k)(u); e=np.full(P.shape[:-1],9.,np.float32)
        for j in range(n-1): e=np.minimum(e,cap(P,c[j],c[j+1],.0052+.0035*u[j],.0052+.0035*u[j+1]))
        d=e if d is None else smin(d,e,.004)
    return smin(d,cap(P,(.006,.012,.080),(.006,.052,.078),.0042,.0050),.004)
def pe(P):
    d=ell(P,(0,.040,-.092),(.029,.030,.036)); d=smin(d,chain(P,[(0,.046,-.085),(-.002,.046,-.02),(.002,.036,.045),(.002,.030,.072)],[.029,.030,.026,.020],.02),.02); d=smin(d,ell(P,(0,.030,.048),(.042,.017,.034)),.016); d=smin(d,chain(P,[(0,.06,-.066),(0,.12,-.072),(0,.22,-.074)],[.030,.024,.025],.02),.025)
    for x,z,r in [(-.022,.110,.0140),(.016,.108,.0098),(.030,.098,.0090),(.041,.086,.0084),(.049,.072,.0078)]: d=np.minimum(d,smin(d,chain(P,[(x*.9,.030,.066 if x<0 else .060),(x,.031,z-.012),(x+.001,.0265,z)],[r*.92,r,r*.95],.006),.005))
    return smax(d,-(P[...,1]-.0195),.006)
def go_chinelo():
    L=[]; z0=np.zeros
    def parte(f,lo,hi,h,cor,tex=None):
        v,t,n=mc(f,lo,hi,h); 
        if tex is not None: v=v+n*tex(v,n)[:,None]; n=vnorm(v,t)
        K=C(cor)*(.80+.25*nz(v,90,1.)+.15*nz(v,300,2.))[:,None]; return v,t,n,K
    ld=lambda v,n: (n[:,1]>.6)*.0011*(np.maximum(np.sin((v[:,0]+v[:,2])*900),np.sin((v[:,0]-v[:,2])*900))>.55)*-1.
    v,t,n,K=parte(lambda P:sola(P,.0105,.0205),(-.07,0,-.16),(.07,.03,.16),.0011,'#dcd6ca',ld); g=np.exp(-((v[:,0]/.030)**2+((v[:,2]+.085)/.035)**2))+np.exp(-((v[:,0]/.036)**2+((v[:,2]-.055)/.035)**2)); K=K*(1-.42*np.clip(g,0,1)*(n[:,1]>.5))[:,None]; L.append((v,t,n,K,np.zeros((len(v),2))))
    v,t,n,K=parte(lambda P:sola(P,.0,.0108,-.0008),(-.07,-.004,-.16),(.07,.02,.16),.0013,'#1c4fd0',lambda v,n:(np.abs(n[:,1])<.5)*-.0008*(np.sin(v[:,1]*2400)>.3)); L.append((v,t,n,K,np.zeros((len(v),2))))
    v,t,n,K=parte(tira,(-.065,.004,-.05),(.065,.07,.095),.0011,'#1f58e2',lambda v,n:.0004*np.sin(v[:,2]*2600)); L.append((v,t,n,K,np.zeros((len(v),2)))); junta('chinelo',L)
def go_pe():
    v,t,n=mc(pe,(-.07,.004,-.14),(.07,.235,.14),.0016); K=np.tile(np.array([.92,.90,.90]),(len(v),1)); ao=np.ones(len(v))
    for q in (.004,.010,.022): ao*=np.clip(.35+.65*pe((v+n*q).astype('f4')[None])[0]/q,.25,1)**.7
    K=K*(.45+.55*ao)[:,None]; bl=np.exp(-((v[:,2]-.10)/.03)**2)*.35; K=K*(1-bl[:,None]*np.array([0,.35,.25])); junta('pe',[(v,t,n,K,np.zeros((len(v),2)))])
globals()['go_'+which]()
