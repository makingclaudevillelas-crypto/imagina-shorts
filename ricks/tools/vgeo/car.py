import struct,json,sys,numpy as np,cv2
src,out,pub=sys.argv[1:4]; b=open(src,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
def acc(i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; T={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    o=v.get('byteOffset',0)+a.get('byteOffset',0); s=v.get('byteStride'); it=np.dtype(T).itemsize*k
    if s and s!=it: return np.stack([np.frombuffer(B,T,k,o+s*q) for q in range(a['count'])])
    r=np.frombuffer(B,T,a['count']*k,o); return r.reshape(-1,k) if k>1 else r
M=j['materials']; print(json.dumps(M)[:1500]); L=[(0,1),(2,0)]; P=[];N=[];U=[];C=[];I=[];o=0
for m,_ in L:
    p=j['meshes'][m]['primitives'][0]; q=acc(p['attributes']['POSITION']).astype(float); nn=acc(p['attributes']['NORMAL']); f=lambda a:np.stack([a[:,1],-a[:,2],-a[:,0]],1)
    P.append(f(q));N.append(f(nn));U.append(acc(p['attributes']['TEXCOORD_0'])*[1,-1]+[0,1]);C.append(np.full((len(q),3),1. if m==0 else .02));I.append(acc(p['indices']).astype('u4')+o);o+=len(q)
P=np.concatenate(P); P[:,1]-=P[:,1].min(); P*=4.1/384
np.savez(out,p=P.astype('<f4'),n=np.concatenate(N).astype('<f4'),uv=np.concatenate(U).astype('<f4'),c=np.concatenate(C).astype('<f4'),i=np.concatenate(I)); print(P.min(0),P.max(0))
def img(t,name):
    im=j['images'][j['textures'][t]['source']]; v=j['bufferViews'][im['bufferView']]; a=cv2.imdecode(np.frombuffer(B,'u1',v['byteLength'],v.get('byteOffset',0)),1); a=cv2.resize(a,(1024,1024),interpolation=cv2.INTER_AREA)
    # lataria (metade direita): pintura lisa sem os adesivos
    a[:,512:]= (14,10,158) if name=='c' else (255,128,128) if name=='n' else a[:,512:]
    if name=='c': a[0:256,256:512]=(14,10,158); a[256:512,0:256]=(190,214,226)
    if name=='o': a[:,512:,1]=70; a[:,512:,0]=0; a[:,512:,2]=np.maximum(a[:,512:,2],200)
    cv2.imwrite(f'{pub}/car_{name}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,93])
m=M[0]; img(m['pbrMetallicRoughness']['baseColorTexture']['index'],'c'); img(m['normalTexture']['index'],'n'); img(m['pbrMetallicRoughness']['metallicRoughnessTexture']['index'],'o')
