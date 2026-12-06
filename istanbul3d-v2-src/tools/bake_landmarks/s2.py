import pickle, json, numpy as np, base64, math
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
X0,Z0,W,D,PX=-6300,-3900,12800,9700,2
MW,MH=W//PX,D//PX
og=np.load('oldground.npy')
def oldg(x,z):
    i=np.clip((x-X0)/25,0,511.999); j=np.clip((z-Z0)/25,0,387.999); i0=i.astype(int); j0=j.astype(int); fx=i-i0; fz=j-j0
    return og[j0,i0]*(1-fx)*(1-fz)+og[j0,i0+1]*fx*(1-fz)+og[j0+1,i0]*(1-fx)*fz+og[j0+1,i0+1]*fx*fz
whole=pickle.load(open('whole.pkl','rb'))
img=Image.new('L',(MW,MH),0); dr=ImageDraw.Draw(img)
bw=np.array([3975,-2595.]); be=np.array([5100,-2230.]); bd=(be-bw)/np.linalg.norm(be-bw)
for e,pos,col in whole:
    if e['c']!='W': continue
    cx=pos[:,0::3].mean(1); cz=pos[:,2::3].mean(1); ymax=pos[:,1::3].max(1)
    ok=ymax>oldg(cx,cz)+1.5
    if e['name']=='x_landmarks':
        rel=np.stack([cx-bw[0],cz-bw[1]],1); t=rel@bd; perp=np.abs(rel[:,0]*bd[1]-rel[:,1]*bd[0]); ok&=~((perp<45)&(t>-700)&(t<1900))
    P=pos[ok]
    px=(P[:,[0,3,6]]-X0)/PX; pz=(P[:,[2,5,8]]-Z0)/PX
    for a,b in zip(px,pz): dr.polygon([(a[0],b[0]),(a[1],b[1]),(a[2],b[2])],fill=1,outline=1)
labs=json.load(open('labels.json'))
RAD={'Topkapı Sarayı':60,'Dolmabahçe':60,'Selimiye Kışlası':60,'Süleymaniye':60,'Fatih Camii':60,'Sultanahmet Camii':60,'Ayasofya':60,'Haydarpaşa Garı':60,'Çırağan Sarayı':60,'Yedikule':60,'Mısır Çarşısı':50,'Yeni Cami':50,'Nuruosmaniye':45,'Dikilitaş':8,'Alman Çeşmesi':8,'Kız Kulesi':30,'Galata Kulesi':16}
for name,x,z,area in labs:
    if area or any(k in name for k in('Köprü','Kemer','Surlar','Mezarl','Taksim','Kapalı')): continue
    r=RAD.get(name,26)/PX; cx=(x-X0)/PX; cz=(z-Z0)/PX; dr.ellipse([cx-r,cz-r,cx+r,cz+r],fill=1)
R=ndi.binary_dilation(np.array(img)>0,iterations=1)
print('R cells',R.sum(),'m2',R.sum()*PX*PX)
fp=pickle.load(open('fp.pkl','rb'))
F=Image.fromarray(R.astype(np.uint8)); df=ImageDraw.Draw(F); skip=[]
for xs,zs,cx,cz in fp:
    x0=int((xs.min()-X0)/PX)-1; z0=int((zs.min()-Z0)/PX)-1; x1=int((xs.max()-X0)/PX)+2; z1=int((zs.max()-Z0)/PX)+2
    if x0<0 or z0<0 or x1>=MW or z1>=MH: continue
    sub=R[z0:z1,x0:x1]
    if not sub.any(): continue
    m=Image.new('L',(x1-x0,z1-z0),0); ImageDraw.Draw(m).polygon([((x-X0)/PX-x0,(z-Z0)/PX-z0) for x,z in zip(xs,zs)],fill=1,outline=1)
    m=np.array(m)>0
    if m.sum() and (m&sub).sum()/m.sum()>=0.35:
        skip.append([round(float(cx),1),round(float(cz),1)])
        df.polygon([((x-X0)/PX,(z-Z0)/PX) for x,z in zip(xs,zs)],fill=1,outline=1)
F=ndi.binary_dilation(np.array(F)>0,iterations=1)
print('skip buildings',len(skip),'F cells',F.sum())
json.dump(skip,open('/home/claude/visuals_new/istanbul3d-v2-src/tools/lm_skip.json','w'),separators=(',',':'))
np.save('F.npy',F)
Image.fromarray((F*120+R*135).astype(np.uint8)).resize((MW//4,MH//4)).save('mask.png')
